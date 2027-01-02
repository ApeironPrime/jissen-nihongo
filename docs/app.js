/* ==========================================================================
   JISSEN — Day 1 Complete 4-Hour Cockpit (Vocab → Grammar → Listening → Reflex)
   ========================================================================== */

(function () {
  "use strict";

  const APP_VERSION = "20270102v34";
  let DATA = null;
  let currentDayNum = 1;
  let availableDays = [];
  let hasBackendApi = false;

  const DEFAULT_STATE = {
    theme: "light",
    showFurigana: true,
    showSakura: true,
    starterPokemon: "electric",
    activeCa: 1,
    timers: {
      1: 60 * 60,
      2: 90 * 60,
      3: 60 * 60,
      4: 30 * 60,
    },
    vocab: {
      activeTab: "flashcard",
      activeGroup: "g1",
      activeCardId: "v1",
      blindMeaning: false,
      meaningRevealed: false,
      searchQuery: "",
      studiedIds: [],
      quizMode: "meaning",
      meaningMastered: [],
      readingMastered: [],
    },
    grammar: {
      subTab: "all",
      drillMastered: [],
      personalOutputs: { p1: "", p2: "", p3: "", p4: "", p5: "" },
    },
    listening: {
      activeTrackId: "tr1",
      blindAnswered: {},
      detailAnswered: {},
      dictationPassed: {},
      dictationDrafts: {},
      dictationAttempts: {},
      scriptRevealed: {},
      shadowMastered: [],
    },
    reflex: {
      mastered: [],
      retryCount: {},
      drafts: {},
    },
    telemetry: {
      ca1Meaning: {},
      ca1Reading: {},
      ca2Drills: {},
      ca3Blind: {},
      ca3Dict: {},
      ca4Checks: {},
      timingsMs: { ca1Meaning: {}, ca1Reading: {}, ca2Drills: {}, ca4Reflex: {} },
      assists: { ca2Formula: {}, ca3ScriptPeek: {}, ca4Hint: {} },
      activeSecondsByCa: { 1: 0, 2: 0, 3: 0, 4: 0 },
    },
  };

  let lastInteractionAt = Date.now();
  let passiveTimerInterval = null;
  let dynamicKanjiPairs = [];

  const promptShownAt = { ca1m: Date.now(), ca1r: Date.now(), ca2d: Date.now(), ca4r: Date.now() };

  let state = structuredClone(DEFAULT_STATE);
  let saveTimeout = null;
  let timerInterval = null;
  let timerRunning = false;

  // Ephemeral drill queues
  let meaningQueue = [];
  let meaningLastResult = null;
  let meaningNeedsCorrection = false;

  let readingQueue = [];
  let readingLastResult = null;
  let readingNeedsCorrection = false;

  let grammarQueue = [];
  let grammarLastResult = null;
  let grammarNeedsCorrection = false;

  let listeningDictFeedback = null;

  let reflexQueue = [];
  let reflexRevealed = false;
  let reflexCanPass = false;
  let reflexTrapWarnings = [];
  let reflexMissingHint = "";

  // Pokémon Partner & Combo State
  let comboCount = 0;
  let senpaiQuoteIdx = 0;
  let senpaiCurrentLine = null;
  let lastEvoStage = 1;

  const POKEMON_STARTERS = {
    electric: {
      icon: "⚡",
      title: "Hệ Điện · Pikachu",
      stages: [
        { minPct: 0, stage: 1, id: 25, jp: "ピカチュウ", en: "Pikachu", nextHint: "Tiến hóa ở 35%" },
        { minPct: 35, stage: 2, id: 26, jp: "ライチュウ", en: "Raichu", nextHint: "Tiến hóa cuối ở 80%" },
        { minPct: 80, stage: 3, id: 10094, jp: "サトシのピカチュウ", en: "Partner Pikachu", nextHint: "MAX · Cộng sự Huyền Thoại!" },
      ],
    },
    fire: {
      icon: "🔥",
      title: "Hệ Lửa · Charmander",
      stages: [
        { minPct: 0, stage: 1, id: 4, jp: "ヒトカゲ", en: "Charmander", nextHint: "Tiến hóa ở 35%" },
        { minPct: 35, stage: 2, id: 5, jp: "リザード", en: "Charmeleon", nextHint: "Tiến hóa cuối ở 80%" },
        { minPct: 80, stage: 3, id: 6, jp: "リザードン", en: "Charizard", nextHint: "MAX · Vua Bầu Trời!" },
      ],
    },
    water: {
      icon: "💧",
      title: "Hệ Nước · Froakie",
      stages: [
        { minPct: 0, stage: 1, id: 656, jp: "ケロマツ", en: "Froakie", nextHint: "Tiến hóa ở 35%" },
        { minPct: 35, stage: 2, id: 657, jp: "ゲコガシラ", en: "Frogadier", nextHint: "Tiến hóa cuối ở 80%" },
        { minPct: 80, stage: 3, id: 658, jp: "ゲッコウガ", en: "Greninja", nextHint: "MAX · Nhẫn Giả Thủy Tộc!" },
      ],
    },
    grass: {
      icon: "🌿",
      title: "Hệ Cỏ · Bulbasaur",
      stages: [
        { minPct: 0, stage: 1, id: 1, jp: "フシギダネ", en: "Bulbasaur", nextHint: "Tiến hóa ở 35%" },
        { minPct: 35, stage: 2, id: 2, jp: "フシギソウ", en: "Ivysaur", nextHint: "Tiến hóa cuối ở 80%" },
        { minPct: 80, stage: 3, id: 3, jp: "フシギバナ", en: "Venusaur", nextHint: "MAX · Bá Chủ Rừng Xanh!" },
      ],
    },
  };

  const SENPAI_LINES = {
    ca1: [
      {
        jpHtml:
          "ロトム<ruby>図鑑<rt>ずかん</rt></ruby><ruby>起動<rt>きどう</rt></ruby>！<ruby>今日<rt>きょう</rt></ruby>の45<ruby>語<rt>ご</rt></ruby>をすべてゲットだぜ！",
        jpPlain: "ロトムずかんきどう！きょうのよんじゅうごごをすべてゲットだぜ！",
        vi: "Khởi động Rotom Pokédex! Hôm nay cùng thu phục trọn bộ 45 từ vựng nhé!",
      },
    ],
    ca2: [
      {
        jpHtml:
          "わざマシン<ruby>修行<rt>しゅぎょう</rt></ruby>スタート！<ruby>動詞<rt>どうし</rt></ruby>は<ruby>文<rt>ぶん</rt></ruby>の<ruby>最後<rt>さいご</rt></ruby>に<ruby>決<rt>き</rt></ruby>めるのが<ruby>鉄則<rt>てっそく</rt></ruby>だ！",
        jpPlain: "わざマシンしゅぎょうスタート！どうしはぶんのさいごにきめるのがてっそくだ！",
        vi: "Bắt đầu luyện Chiêu Thức (TM)! Thiết luật bất di bất dịch: động từ chốt cuối câu!",
      },
    ],
    ca3: [
      {
        jpHtml:
          "ポケギア<ruby>受信中<rt>じゅしんちゅう</rt></ruby>！キーワード<ruby>頼<rt>だ</rt></ruby>みをやめて、<ruby>会話<rt>かいわ</rt></ruby>まるごと<ruby>聴<rt>き</rt></ruby>き<ruby>取<rt>と</rt></ruby>ろう！",
        jpPlain: "ポケギアじゅしんちゅう！キーワードだのみをやめて、かいわまるごとききとろう！",
        vi: "PokéGear đang thu sóng! Bỏ thói quen bắt keyword mò mẫm, nghe trọn cả câu nào!",
      },
    ],
    ca4: [
      {
        jpHtml:
          "<ruby>四天王<rt>してんのう</rt></ruby>バトル！3<ruby>秒<rt>びょう</rt></ruby><ruby>以内<rt>いない</rt></ruby>の<ruby>電光石火<rt>でんこうせっか</rt></ruby>でIT<ruby>面接<rt>めんせつ</rt></ruby>も<ruby>突破<rt>とっぱ</rt></ruby>しよう！",
        jpPlain: "してんのうバトル！さんびょういないのでんこうせっかで、あいてぃーめんせつもとっぱしよう！",
        vi: "Thử thách Tứ Thiên Vương! Bật câu dưới 3 giây nhanh như Tốc Độ Ánh Sáng (Denkou Sekka)!",
      },
    ],
    correct: [
      {
        jpHtml: "こうかは ばつぐんだ！<ruby>見事<rt>みごと</rt></ruby>な<ruby>一撃<rt>いちげき</rt></ruby>！",
        jpPlain: "こうかは ばつぐんだ！みごとのいちげき！",
        vi: "Super Effective! Một đòn quá chuẩn xác!",
      },
      {
        jpHtml: "やったぜ！<ruby>単語<rt>たんご</rt></ruby>をゲットした！",
        jpPlain: "やったぜ！たんごをゲットした！",
        vi: "Gotcha! Đã thu phục thành công!",
      },
      {
        jpHtml: "ナイスファイト！経験値（EXP）がぐんぐん<ruby>上<rt>あ</rt></ruby>がっているぞ！",
        jpPlain: "ナイスファイト！けいけんちがぐんぐんあがっているぞ！",
        vi: "Quá hay! Thanh EXP đang tăng vọt từng giây!",
      },
    ],
    combo: [
      {
        jpHtml: "きゅうしょに あたった！<ruby>連続<rt>れんぞく</rt></ruby>コンボで<ruby>相手<rt>あいて</rt></ruby>を<ruby>圧倒<rt>あっとう</rt></ruby>だ！",
        jpPlain: "きゅうしょに あたった！れんぞくコンボであいてを圧倒だ！",
        vi: "Critical Hit! Chuỗi COMBO đang áp đảo hoàn toàn!",
      },
      {
        jpHtml:
          "すごいスピードだ！まず6<ruby>月<rt>がつ</rt></ruby>までにN3を<ruby>完璧<rt>かんぺき</rt></ruby>に<ruby>極<rt>きわ</rt></ruby>めて、7<ruby>月<rt>がつ</rt></ruby>1<ruby>日<rt>ついたち</rt></ruby>からN2<ruby>突入<rt>とつにゅう</rt></ruby>だ！",
        jpPlain: "すごいスピードだ！まずろくがつまでにエヌさんをかんぺきにきわめて、しちがつついたちからエヌにとつにゅうだ！",
        vi: "Tốc độ rất tốt! Quyết khóa chặt N3 siêu cứng + pass phỏng vấn trong tháng 6 để 01/07 bật thẳng lên N2 Real!",
      },
    ],
    wrong: [
      {
        jpHtml:
          "モンスターボールから<ruby>出<rt>で</rt></ruby>てしまった！もう<ruby>一度<rt>いちど</rt></ruby>ねらおう！",
        jpPlain: "モンスターボールからでてしまった！もういちどねらおう！",
        vi: "Trượt khỏi PokéBall mất rồi! Canh chuẩn lại một nhịp rồi ném lại nhé!",
      },
      {
        jpHtml:
          "こうかは いまひとつ…でも<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>、<ruby>次<rt>つぎ</rt></ruby>で<ruby>必<rt>かなら</rt></ruby>ず<ruby>決<rt>き</rt></ruby>めるぞ！",
        jpPlain: "こうかは いまひとつ、でもだいじょうぶ、つぎでかならずきめるぞ！",
        vi: "Hiệu quả chưa cao lắm... Không sao, lượt sau chắc chắn hạ gục gọn!",
      },
    ],
    evolved: [
      {
        jpHtml:
          "おや…！？ <ruby>相棒<rt>あいぼう</rt></ruby>のようすが…！おめでとう、<ruby>進化<rt>しんか</rt></ruby>したぞ！！",
        jpPlain: "おや？あいぼうのようすが！おめでとう、しんかしたぞ！",
        vi: "Ồ...?! Cộng sự vừa TIẾN HÓA lên dạng mạnh hơn rồi kìa!!",
      },
    ],
    complete: [
      {
        jpHtml:
          "ポケモンリーグ<ruby>制覇<rt>せいは</rt></ruby>！<ruby>今日<rt>きょう</rt></ruby>のキミは<ruby>正真正銘<rt>しょうしんしょうめい</rt></ruby>のチャンピオンだ！",
        jpPlain: "ポケモンリーグせいは！きょうのキミはしょうしんしょうめいのチャンピオンだ！",
        vi: "Chinh phục Pokémon League 100%! Hôm nay bạn chính thức bước vào Đại Sảnh Danh Vọng!",
      },
    ],
    poke: [
      {
        jpHtml:
          "まずはN3を<ruby>圧倒的<rt>あっとうてき</rt></ruby>に<ruby>固<rt>かた</rt></ruby>めよう！6<ruby>月<rt>がつ</rt></ruby>に<ruby>仕上<rt>しあ</rt></ruby>がれば7<ruby>月<rt>がつ</rt></ruby>からN2<ruby>突入<rt>とつにゅう</rt></ruby>だ！",
        jpPlain: "まずはエヌさんをあっとうてきにかためよう！ろくがつにしあがればしちがつからエヌにとつにゅうだ！",
        vi: "Trước hết đúc nền N3 siêu siêu cứng! Xong sớm ở tháng 6 là tháng 7 mở khóa N2 luôn!",
      },
      {
        jpHtml:
          "12<ruby>月<rt>がつ</rt></ruby>のJLPT N2で130〜145<ruby>点<rt>てん</rt></ruby>をつかみ<ruby>取<rt>と</rt></ruby>ろう！",
        jpPlain: "じゅうにがつのジェイエルピーティーエヌにで、ひゃくさんじゅうからひゃくよんじゅうごてんをつかみとろう！",
        vi: "Mục tiêu khóa cứng: 01/07 bật sang N2 Real, chinh phục 130–145/180 kỳ JLPT N2 tháng 12/2027!",
      },
      {
        jpHtml:
          "「100まんボルト」<ruby>級<rt>きゅう</rt></ruby>の<ruby>集中力<rt>しゅうちゅうりょく</rt></ruby>で、東京のIT企業をゲットだぜ！",
        jpPlain: "ひゃくまんボルトきゅうのしゅうちゅうりょくで、とうきょうのあいてぃーきぎょうをゲットだぜ！",
        vi: "Tập trung cỡ chiêu Thunderbolt 100 vạn Vôn, thu phục luôn công ty IT ở Tokyo!",
      },
    ],
  };

  const audioPlayers = new Map();
  let activeAudioEl = null;
  const recordingBlobs = {};
  let mediaRecorder = null;
  let recordingTrackId = null;
  let recordingChunks = [];

  /* ------------------------------------------------------------------------
     State Persistence
     ------------------------------------------------------------------------ */
  function normalizeTheme(theme) {
    if (theme === "sumi" || theme === "dark") return "dark";
    return "light";
  }

  function deepMerge(target, source) {
    if (!source || typeof source !== "object") return target;
    for (const key of Object.keys(source)) {
      if (
        source[key] &&
        typeof source[key] === "object" &&
        !Array.isArray(source[key]) &&
        target[key] &&
        typeof target[key] === "object" &&
        !Array.isArray(target[key])
      ) {
        deepMerge(target[key], source[key]);
      } else {
        target[key] = source[key];
      }
    }
    return target;
  }

  function loadDayScript(dayNum, fileName) {
    if (window.JISSEN_DAYS && window.JISSEN_DAYS[dayNum]) {
      return Promise.resolve(window.JISSEN_DAYS[dayNum]);
    }
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = `./days/${encodeURIComponent(fileName)}?v=${APP_VERSION}&t=${Date.now()}`;
      script.onload = () => {
        if (window.JISSEN_DAYS && window.JISSEN_DAYS[dayNum]) {
          resolve(window.JISSEN_DAYS[dayNum]);
        } else {
          reject(new Error(`Day ${dayNum} did not register in window.JISSEN_DAYS`));
        }
      };
      script.onerror = () => reject(new Error(`Failed to load ./days/${fileName}`));
      document.head.appendChild(script);
    });
  }

  function readLocalPrefs() {
    try {
      const raw = localStorage.getItem("jissen_global_prefs");
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          theme: normalizeTheme(parsed.theme),
          showFurigana: typeof parsed.showFurigana === "boolean" ? parsed.showFurigana : true,
          showSakura: typeof parsed.showSakura === "boolean" ? parsed.showSakura : true,
          starterPokemon:
            typeof parsed.starterPokemon === "string" && parsed.starterPokemon
              ? parsed.starterPokemon
              : "electric",
          lastActiveDay: Number(parsed.lastActiveDay) || 1,
        };
      }
    } catch (_) {}
    return {
      theme: "light",
      showFurigana: true,
      showSakura: true,
      starterPokemon: "electric",
      lastActiveDay: 1,
    };
  }

  function hydrateSummariesFromLocal(days) {
    return days.map((d) => {
      let summary = d.summary || { done: 0, total: 0, pct: 0 };
      try {
        const raw = localStorage.getItem(`jissen_state_day_${d.day}`);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && parsed._summary) summary = parsed._summary;
        }
      } catch (_) {}
      return { ...d, summary };
    });
  }

  async function loadDaysManifest() {
    const isLocalHost =
      window.location.hostname === "127.0.0.1" ||
      window.location.hostname === "localhost";

    if (isLocalHost) {
      try {
        const res = await fetch("./api/days", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          hasBackendApi = true;
          availableDays = Array.isArray(data.days) ? data.days : [];
          return data;
        }
      } catch (_) {}
    }

    hasBackendApi = false;
    try {
      const res = await fetch("./days/manifest.json", { cache: "no-store" });
      if (res.ok) {
        const m = await res.json();
        if (m && m.appVersion && m.appVersion !== APP_VERSION) {
          try {
            if (sessionStorage.getItem("jissen_reloaded_ver") !== m.appVersion) {
              sessionStorage.setItem("jissen_reloaded_ver", m.appVersion);
              const u = new URL(window.location.href);
              u.searchParams.set("v", m.appVersion);
              window.location.replace(u.toString());
              return { days: [], prefs: readLocalPrefs() };
            }
          } catch (_) {}
        }
        const rawDays = Array.isArray(m.days) ? m.days : [];
        availableDays = hydrateSummariesFromLocal(rawDays);
        return { days: availableDays, prefs: readLocalPrefs() };
      }
    } catch (_) {}

    availableDays = hydrateSummariesFromLocal([
      {
        day: 1,
        file: "day_001.js",
        title: "45 Từ vựng lõi · Khung câu N5–N4 · Irodori Bài 1–2",
        summary: { done: 0, total: 138, pct: 0 },
      },
    ]);
    return { days: availableDays, prefs: readLocalPrefs() };
  }

  async function loadState(dayNum, prefs) {
    state = structuredClone(DEFAULT_STATE);
    if (prefs) {
      if (prefs.theme) state.theme = normalizeTheme(prefs.theme);
      if (typeof prefs.showFurigana === "boolean") state.showFurigana = prefs.showFurigana;
      if (typeof prefs.showSakura === "boolean") state.showSakura = prefs.showSakura;
      if (prefs.starterPokemon) state.starterPokemon = prefs.starterPokemon;
    }
    if (hasBackendApi) {
      try {
        const res = await fetch(`./api/state?day=${dayNum}`, { cache: "no-store" });
        if (res.ok) {
          const remote = await res.json();
          if (remote && Object.keys(remote).length > 0 && remote.vocab) {
            state = deepMerge(structuredClone(DEFAULT_STATE), remote);
            state.theme = normalizeTheme(state.theme);
            return;
          }
        }
      } catch (_) {}
    }
    try {
      const local = localStorage.getItem(`jissen_state_day_${dayNum}`);
      if (local) {
        state = deepMerge(structuredClone(DEFAULT_STATE), JSON.parse(local));
        state.theme = normalizeTheme(state.theme);
      }
    } catch (_) {}
  }

  function setSaveStatus(text) {
    const el = document.getElementById("save-status");
    if (el) el.textContent = text;
  }

  function persistState() {
    if (!DATA) return;
    setSaveStatus("Đang lưu...");
    const comp = computeCompletion();
    state._summary = { done: comp.done, total: comp.total, pct: comp.pct };
    const cached = availableDays.find((d) => d.day === currentDayNum);
    if (cached) cached.summary = state._summary;

    try {
      localStorage.setItem(`jissen_state_day_${currentDayNum}`, JSON.stringify(state));
      localStorage.setItem(
        "jissen_global_prefs",
        JSON.stringify({
          theme: state.theme,
          showFurigana: state.showFurigana,
          showSakura: state.showSakura,
          starterPokemon: state.starterPokemon,
          lastActiveDay: currentDayNum,
        })
      );
    } catch (_) {}

    if (!hasBackendApi) {
      setSaveStatus("Đã lưu");
      return;
    }

    clearTimeout(saveTimeout);
    saveTimeout = setTimeout(async () => {
      try {
        const res = await fetch(`./api/state?day=${currentDayNum}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(state),
        });
        setSaveStatus(res.ok ? "Đã lưu" : "Lưu cục bộ");
      } catch (_) {
        setSaveStatus("Lưu cục bộ");
      }
    }, 250);
  }

  /* ------------------------------------------------------------------------
     Japanese Normalization & Validation Helpers
     ------------------------------------------------------------------------ */
  function normalizeJp(str) {
    return (str || "")
      .trim()
      .toLowerCase()
      .replace(/[\s\u3000。、．，,.!?！？「」『』()（）・…〜～\-]/g, "")
      .replace(/[Ａ-Ｚａ-ｚ０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0));
  }

  // Canonicalize common Kanji/orthography variants + Kanji numerals + Katakana to Hiragana/digits
  // for grading Ca 1 meaning, Ca 2 drills, Ca 3 dictation, and Ca 4 reflex (NEVER used for pure-Hiragana readingQuiz).
  const FIXED_NUMERAL_WORDS = [
    ["一緒", "いっしょ"], ["一度", "いちど"], ["一番", "いちばん"], ["一昨日", "おととい"], ["一般", "いっぱん"],
    ["一つ目", "1つめ"], ["二つ目", "2つめ"], ["三つ目", "3つめ"],
    ["1つ目", "1つめ"], ["2つ目", "2つめ"], ["3つ目", "3つめ"],
    ["ひとつめ", "1つめ"], ["ふたつめ", "2つめ"], ["みっつめ", "3つめ"],
    ["一つ", "1つ"], ["二つ", "2つ"], ["三つ", "3つ"],
    ["ひとつ", "1つ"], ["ふたつ", "2つ"], ["みっつ", "3つ"],
    ["一人", "1にん"], ["二人", "2にん"], ["三人", "3にん"], ["四人", "4にん"],
    ["ひとり", "1にん"], ["ふたり", "2にん"], ["さんにん", "3にん"], ["よにん", "4にん"],
    ["一日中", "いちにちじゅう"], ["一日", "1にち"], ["ついたち", "1にち"],
    ["四日", "4にち"], ["よっか", "4にち"], ["八日", "8にち"], ["ようか", "8にち"],
    ["十日", "10にち"], ["とおか", "10にち"], ["十四日", "14にち"], ["じゅうよっか", "14にち"],
    ["二十日", "20にち"], ["はつか", "20にち"], ["二十四日", "24にち"], ["にじゅうよっか", "24にち"],
    ["二十歳", "20さい"], ["はたち", "20さい"], ["半年", "はんとし"],
    ["にせんよねん", "2004ねん"], ["にせんろくねん", "2006ねん"],
    ["じゅうにがつ", "12がつ"], ["じゅういちがつ", "11がつ"], ["じゅうがつ", "10がつ"],
    ["くがつ", "9がつ"], ["はちがつ", "8がつ"], ["しちがつ", "7がつ"], ["ろくがつ", "6がつ"],
    ["ごがつ", "5がつ"], ["しがつ", "4がつ"], ["さんがつ", "3がつ"], ["にがつ", "2がつ"], ["いちがつ", "1がつ"],
    ["じゅうしちじ", "17じ"], ["じゅうにじ", "12じ"], ["じゅういちじ", "11じ"], ["じゅうじ", "10じ"],
    ["いちじ", "1じ"], ["にじ", "2じ"], ["さんじ", "3じ"], ["よじ", "4じ"], ["ごじ", "5じ"],
    ["ろくじ", "6じ"], ["しちじ", "7じ"], ["ななじ", "7じ"], ["はちじ", "8じ"], ["くじ", "9じ"],
    ["さんじゅっぷん", "30ふん"], ["さんじっぷん", "30ふん"], ["にじゅっぷん", "20ふん"],
    ["じゅうごふん", "15ふん"], ["じゅっぷん", "10ふん"], ["じっぷん", "10ふん"],
    ["ごふん", "5ふん"], ["いっぷん", "1ふん"],
    ["じゅっかい", "10かい"], ["きゅうかい", "9かい"], ["はっかい", "8かい"], ["ななかい", "7かい"],
    ["ろっかい", "6かい"], ["ごかい", "5かい"], ["よんかい", "4かい"], ["さんかい", "3かい"],
    ["にかい", "2かい"], ["いっかい", "1かい"],
    ["はっぴゃくえん", "800えん"], ["ごひゃくえん", "500えん"],
    ["いちねん", "1ねん"], ["にねん", "2ねん"],
  ];

  const KANJI_DIGIT_MAP = {
    "〇": 0, "零": 0, "一": 1, "二": 2, "三": 3, "四": 4,
    "五": 5, "六": 6, "七": 7, "八": 8, "九": 9,
  };
  const KANJI_MULT_MAP = { "十": 10, "百": 100, "千": 1000 };

  function kanjiNumeralsToDigits(str) {
    return str.replace(/[〇零一二三四五六七八九十百千]+/g, (seq) => {
      if (/^[〇零一二三四五六七八九]+$/.test(seq)) {
        return seq.split("").map((ch) => String(KANJI_DIGIT_MAP[ch])).join("");
      }
      let total = 0;
      let cur = 0;
      for (const ch of seq) {
        if (ch in KANJI_DIGIT_MAP) {
          cur = KANJI_DIGIT_MAP[ch];
        } else if (ch in KANJI_MULT_MAP) {
          const mult = KANJI_MULT_MAP[ch];
          total += (cur === 0 ? 1 : cur) * mult;
          cur = 0;
        }
      }
      total += cur;
      return String(total);
    });
  }

  const KANJI_KANA_EQUIV = [
    ["優しい", "やさしい"], ["優し", "やさし"],
    ["綺麗", "きれい"], ["賑やか", "にぎやか"],
    ["下さい", "ください"], ["頂く", "いただく"], ["頂け", "いただけ"],
    ["貰う", "もらう"], ["貰え", "もらえ"],
    ["事", "こと"], ["所", "ところ"],
    ["色々", "いろいろ"], ["沢山", "たくさん"], ["是非", "ぜひ"],
    ["可愛い", "かわいい"], ["可愛", "かわい"],
    ["素晴らし", "すばらし"], ["面白", "おもしろ"], ["美味し", "おいし"],
    ["寝坊", "ねぼう"], ["間違え", "まちがえ"],
    ["出来", "でき"], ["分か", "わか"], ["判", "わか"],
    ["友達", "ともだち"], ["友だち", "ともだち"],
    ["子供", "こども"], ["子ども", "こども"],
    ["今日", "きょう"], ["明日", "あした"], ["昨日", "きのう"], ["今度", "こんど"],
    ["時間", "じかん"], ["場所", "ばしょ"], ["電車", "でんしゃ"],
    ["受付", "うけつけ"], ["改札", "かいさつ"], ["集合", "しゅうごう"],
    ["案内", "あんない"], ["待ち合わせ", "まちあわせ"], ["打ち合わせ", "うちあわせ"],
    ["遅れ", "おくれ"], ["迷っ", "まよっ"], ["迷う", "まよう"],
    ["止ま", "とま"], ["着き", "つき"], ["着く", "つく"],
    ["急い", "いそい"], ["急ぐ", "いそぐ"], ["早い", "はやい"], ["早く", "はやく"],
    ["事故", "じこ"], ["渋滞", "じゅうたい"],
    ["試合", "しあい"], ["食事", "しょくじ"], ["買い物", "かいもの"],
    ["動物園", "どうぶつえん"], ["博物館", "はくぶつかん"], ["展覧会", "てんらんかい"],
    ["映画", "えいが"], ["野球", "やきゅう"],
    ["感動", "かんどう"], ["難し", "むずかし"], ["楽し", "たのし"],
    ["登り", "のぼり"], ["登っ", "のぼっ"], ["登る", "のぼる"],
    ["住み", "すみ"], ["住む", "すむ"],
    ["その後", "そのあと"], ["の後で", "のあとで"], ["の後", "のあと"], ["後で", "あとで"],
    ["た後で", "たあとで"], ["だ後で", "だあとで"], ["た後", "たあと"], ["だ後", "だあと"],
    ["の前に", "のまえに"], ["る前に", "るまえに"], ["る前", "るまえ"], ["前に", "まえに"], ["の前", "のまえ"],
    ["ない時", "ないとき"], ["い時", "いとき"], ["る時", "るとき"], ["た時", "たとき"], ["だ時", "だとき"], ["な時", "なとき"], ["の時", "のとき"],
    ["過ぎる", "すぎる"], ["過ぎて", "すぎて"], ["過ぎた", "すぎた"], ["過ぎない", "すぎない"], ["過ぎ", "すぎ"],
    ["良い", "いい"],
    ["行く", "いく"], ["行き", "いき"], ["行っ", "いっ"], ["行か", "いか"], ["行け", "いけ"], ["行こ", "いこ"],
    ["来る", "くる"], ["来ます", "きます"], ["来まし", "きまし"], ["来て", "きて"], ["来た", "きた"], ["来ない", "こない"], ["来ましょ", "きましょ"],
    ["見に行く", "みにいく"], ["見る", "みる"], ["見せて", "みせて"], ["見せ", "みせ"], ["見ま", "みま"], ["見て", "みて"], ["見た", "みた"],
    ["食べる", "たべる"], ["食べ", "たべ"],
    ["飲む", "のむ"], ["飲ん", "のん"], ["飲み", "のみ"],
    ["読む", "よむ"], ["読ん", "よん"], ["読み", "よみ"],
    ["書く", "かく"], ["書い", "かい"], ["書き", "かき"],
    ["聞く", "きく"], ["聞い", "きい"], ["聞き", "きき"],
    ["話す", "はなす"], ["話し", "はなし"],
    ["教える", "おしえる"], ["教え", "おしえ"],
    ["覚える", "おぼえる"], ["覚え", "おぼえ"],
    ["使う", "つかう"], ["使っ", "つかっ"], ["使い", "つかい"],
    // NOTE: Never map 買った -> かった so IME mistake 難し買ったです stays caught!
    ["買う", "かう"], ["買い", "かい"], ["買います", "かいます"], ["買いました", "かいました"], ["買って", "かって"],
    ["持つ", "もつ"], ["持っ", "もっ"], ["持ち", "もち"],
    ["待つ", "まつ"], ["待っ", "まっ"], ["待ち", "まち"],
    ["貸す", "かす"], ["貸し", "かし"],
    ["払う", "はらう"], ["払っ", "はらっ"], ["払い", "はらい"],
    ["通う", "かよう"], ["通っ", "かよっ"],
    ["知る", "しる"], ["知っ", "しっ"], ["知り", "しり"],
    ["言う", "いう"], ["言っ", "いっ"], ["言い", "いい"],
    ["思う", "おもう"], ["思っ", "おもっ"],
    ["出る", "でる"], ["出ま", "でま"], ["出た", "でた"], ["出て", "でて"],
    ["入る", "はいる"], ["入っ", "はいっ"], ["入り", "はいり"],
    ["帰る", "かえる"], ["帰っ", "かえっ"], ["帰り", "かえり"],
    ["起きる", "おきる"], ["起き", "おき"],
    ["働く", "はたらく"], ["働い", "はたらい"], ["働き", "はたらき"],
    ["探す", "さがす"], ["探し", "さがし"],
    ["頼む", "たのむ"], ["頼ん", "たのん"],
    ["手伝う", "てつだう"], ["手伝っ", "てつだっ"], ["手伝い", "てつだい"],
    ["始まる", "はじまる"], ["始まっ", "はじまっ"], ["始まり", "はじまり"],
    ["始める", "はじめる"], ["始め", "はじめ"],
    ["調べる", "しらべる"], ["調べ", "しらべ"],
    ["学ぶ", "まなぶ"], ["学ん", "まなん"], ["学び", "まなび"],
    ["空いて", "あいて"], ["空い", "あい"],
    ["似て", "にて"], ["違う", "ちがう"], ["違っ", "ちがっ"], ["違い", "ちがい"],
    ["読み方", "よみかた"], ["書き方", "かきかた"], ["使い方", "つかいかた"], ["行き方", "いきかた"], ["やり方", "やりかた"], ["し方", "しかた"],
    ["勉強", "べんきょう"], ["練習", "れんしゅう"], ["説明", "せつめい"], ["確認", "かくにん"], ["相談", "そうだん"],
    ["参加", "さんか"], ["連絡", "れんらく"], ["報告", "ほうこく"], ["質問", "しつもん"], ["開発", "かいはつ"],
    ["設計", "せっけい"], ["実装", "じっそう"], ["修正", "しゅうせい"], ["用意", "ようい"], ["教室", "きょうしつ"],
    ["公民館", "こうみんかん"], ["書類", "しょるい"], ["教科書", "きょうかしょ"], ["自信", "じしん"], ["興味", "きょうみ"],
    ["必要", "ひつよう"], ["無料", "むりょう"], ["道具", "どうぐ"], ["意味", "いみ"], ["母語", "ぼご"],
    ["技術", "ぎじゅつ"], ["資料", "しりょう"], ["経験", "けいけん"], ["文法", "ぶんぽう"], ["発音", "はつおん"],
    ["文字", "もじ"], ["会話", "かいわ"], ["得意", "とくい"], ["苦手", "にがて"], ["簡単", "かんたん"],
    ["大変", "たいへん"], ["高校", "こうこう"], ["大学", "だいがく"], ["学校", "がっこう"], ["会社", "かいしゃ"],
    ["仕事", "しごと"], ["先生", "せんせい"], ["毎週", "まいしゅう"], ["毎月", "まいつき"], ["午前", "ごぜん"],
    ["午後", "ごご"], ["全部", "ぜんぶ"], ["親切", "しんせつ"], ["最初", "さいしょ"],
    ["自分", "じぶん"], ["日本語", "にほんご"], ["英語", "えいご"], ["モンゴル語", "もんごるご"], ["ベトナム語", "べとなむご"],
    ["漢字", "かんじ"], ["書道", "しょどう"], ["合気道", "あいきどう"], ["料理", "りょうり"], ["体験", "たいけん"],
    ["富士山", "ふじさん"], ["日本", "にほん"], ["東京", "とうきょう"], ["障害", "しょうがい"], ["納期", "のうき"],
    ["門", "もん"], ["朝", "あさ"], ["夜", "よる"], ["週", "しゅう"], ["人", "ひと"], ["私", "わたし"],
    ["大丈夫", "だいじょうぶ"], ["お腹", "おなか"], ["お茶", "おちゃ"], ["お酒", "おさけ"], ["お皿", "おさら"],
    ["お湯", "おゆ"], ["お金", "おかね"], ["お寺", "おてら"], ["お弁当", "おべんとう"], ["お刺身", "おさしみ"],
    ["お好み焼き", "おこのみやき"], ["お元気", "おげんき"], ["お久しぶり", "おひさしぶり"], ["お願い", "おねがい"], ["お待たせ", "おまたせ"],
    ["作る", "つくる"], ["作っ", "つくっ"], ["作り", "つくり"],
    ["入れる", "いれる"], ["入れま", "いれま"], ["入れて", "いれて"], ["入れた", "いれた"],
    ["甘い", "あまい"], ["甘く", "あまく"], ["甘そう", "あまそう"],
    ["辛い", "からい"], ["辛く", "からく"], ["辛そう", "からそう"],
    ["苦い", "にがい"], ["苦く", "にがく"], ["苦そう", "にがそう"],
    ["薄い", "うすい"], ["薄く", "うすく"], ["薄そう", "うすそう"],
    ["濃い", "こい"], ["濃く", "こく"],
    ["卵焼き", "たまごやき"], ["焼き鳥", "やきとり"], ["茶碗蒸し", "ちゃわんむし"],
    ["鶏肉", "とりにく"], ["牛肉", "ぎゅうにく"], ["豚肉", "ぶたにく"],
    ["果物", "くだもの"], ["野菜", "やさい"], ["飲み物", "のみもの"], ["食べ物", "たべもの"],
    ["材料", "ざいりょう"], ["準備", "じゅんび"], ["両方", "りょうほう"],
    ["今日中", "きょうじゅう"], ["一年中", "いちねんじゅう"],
    ["来週", "らいしゅう"], ["今週", "こんしゅう"], ["先週", "せんしゅう"],
    ["去年", "きょねん"], ["来年", "らいねん"], ["今年", "ことし"], ["毎日", "まいにち"],
    ["昼休み", "ひるやすみ"], ["商品", "しょうひん"], ["方法", "ほうほう"], ["手順", "てじゅん"],
    ["原因", "げんいん"], ["種類", "しゅるい"], ["無理", "むり"], ["全然", "ぜんぜん"],
    ["本当に", "ほんとうに"], ["本当", "ほんとう"],
    ["月曜日", "げつようび"], ["火曜日", "かようび"], ["水曜日", "すいようび"], ["木曜日", "もくようび"],
    ["金曜日", "きんようび"], ["土曜日", "どようび"], ["日曜日", "にちようび"],
    ["卵", "たまご"], ["肉", "にく"], ["塩", "しお"], ["味", "あじ"], ["国", "くに"], ["駅", "えき"],
    ["町", "まち"], ["橋", "はし"], ["角", "かど"], ["本", "ほん"], ["家", "いえ"], ["車", "くるま"],
    ["雨", "あめ"], ["風", "かぜ"], ["雪", "ゆき"], ["春", "はる"], ["夏", "なつ"], ["秋", "あき"],
    ["冬", "ふゆ"], ["花", "はな"], ["桜", "さくら"], ["海", "うみ"], ["山", "やま"], ["緑", "みどり"],
    ["会議室", "かいぎしつ"], ["管理室", "かんりしつ"], ["再起動", "さいきどう"], ["電気", "でんき"], ["数字", "すうじ"],
    ["食中毒", "しょくちゅうどく"], ["保険証", "ほけんしょう"], ["問診票", "もんしんひょう"], ["診察券", "しんさつけん"],
    ["処方箋", "しょほうせん"], ["処方せん", "しょほうせん"], ["解熱剤", "げねつざい"], ["二日酔い", "ふつかよい"],
    ["花粉症", "かふんしょう"], ["吐き気", "はきけ"], ["痛み止め", "いたみどめ"], ["鼻水", "はなみず"],
    ["食欲", "しょくよく"], ["食後", "しょくご"], ["病気", "びょうき"], ["病院", "びょういん"],
    ["医者", "いしゃ"], ["薬局", "やっきょく"], ["住所", "じゅうしょ"], ["記入", "きにゅう"],
    ["検査", "けんさ"], ["健康", "けんこう"], ["運動", "うんどう"], ["予防", "よぼう"],
    ["運転", "うんてん"], ["具合", "ぐあい"], ["調子", "ちょうし"], ["症状", "しょうじょう"],
    ["我慢", "がまん"], ["最近", "さいきん"], ["お風呂", "おふろ"], ["お薬", "おくすり"],
    ["お大事に", "おだいじに"], ["風邪", "かぜ"],
    ["温かい", "あたたかい"], ["温かく", "あたたかく"], ["温める", "あたためる"], ["温め", "あたため"],
    ["痛い", "いたい"], ["痛く", "いたく"], ["眠い", "ねむい"], ["眠く", "ねむく"], ["眠れ", "ねむれ"],
    ["寝る", "ねる"], ["寝て", "ねて"], ["寝ま", "ねま"], ["寝な", "ねな"],
    ["転ぶ", "ころぶ"], ["転ん", "ころん"],
    ["下げる", "さげる"], ["下げ", "さげ"], ["下がる", "さがる"], ["下がり", "さがり"],
    ["抑える", "おさえる"], ["抑え", "おさえ"], ["守る", "まもる"], ["守り", "まもり"],
    ["歩く", "あるく"], ["歩い", "あるい"], ["走る", "はしる"], ["走っ", "はしっ"],
    ["洗う", "あらう"], ["洗っ", "あらっ"], ["洗い", "あらい"],
    ["増える", "ふえる"], ["増え", "ふえ"], ["試す", "ためす"], ["試し", "ためし"],
    ["頭", "あたま"], ["顔", "かお"], ["体", "からだ"], ["目", "め"], ["耳", "みみ"],
    ["口", "くち"], ["鼻", "はな"], ["歯", "は"], ["首", "くび"], ["肩", "かた"],
    ["手", "て"], ["足", "あし"], ["胃", "い"], ["薬", "くすり"], ["熱", "ねつ"], ["道", "みち"],
    ["連絡先", "れんらくさき"], ["早退", "そうたい"], ["休憩", "きゅうけい"], ["上司", "じょうし"], ["社長", "しゃちょう"],
    ["主任", "しゅにん"], ["役所", "やくしょ"], ["用事", "ようじ"], ["理由", "りゆう"], ["都合", "つごう"],
    ["食品", "しょくひん"], ["財布", "さいふ"], ["倉庫", "そうこ"], ["業者", "ぎょうしゃ"], ["電話", "でんわ"],
    ["申し訳", "もうしわけ"],
    ["動く", "うごく"], ["動か", "うごか"], ["動き", "うごき"], ["動い", "うごい"],
    ["押す", "おす"], ["押し", "おし"],
    ["終わる", "おわる"], ["終わり", "おわり"], ["終わっ", "おわっ"], ["終わら", "おわら"],
    ["開ける", "あける"], ["開け", "あけ"],
    ["並べる", "ならべる"], ["並べ", "ならべ"],
    ["戻す", "もどす"], ["戻し", "もどし"], ["戻る", "もどる"], ["戻り", "もどり"], ["戻っ", "もどっ"],
    ["混んで", "こんで"], ["混む", "こむ"],
    ["忘れる", "わすれる"], ["忘れ", "わすれ"],
    ["伝える", "つたえる"], ["伝え", "つたえ"],
    ["取る", "とる"], ["取っ", "とっ"], ["取り", "とり"],
    ["出す", "だす"], ["出し", "だし"], ["出さ", "ださ"],
    ["吸う", "すう"], ["吸っ", "すっ"],
    ["遅く", "おそく"], ["遅い", "おそい"],
    ["悪い", "わるい"], ["悪く", "わるく"],
    ["後ろ", "うしろ"], ["入口", "いりぐち"], ["机", "つくえ"], ["音", "おと"], ["熱", "ねつ"],
    ["棚", "たな"], ["扉", "とびら"], ["外", "そと"], ["横", "よこ"],
    ["真面目", "まじめ"], ["厳しい", "きびしい"], ["厳し", "きびし"],
    ["怖い", "こわい"], ["怖く", "こわく"], ["怖そう", "こわそう"],
    ["嬉しい", "うれしい"], ["嬉し", "うれし"],
    ["頑張る", "がんばる"], ["頑張り", "がんばり"], ["頑張って", "がんばって"],
    ["眼鏡", "めがね"], ["靴", "くつ"], ["髭", "ひげ"],
    ["被る", "かぶる"], ["被って", "かぶって"],
    ["履く", "はく"], ["履いて", "はいて"],
    ["掛ける", "かける"], ["掛けて", "かけて"],
    ["生やす", "はやす"], ["生やし", "はやし"],
    ["見た目", "みため"], ["大勢", "おおぜい"],
    ["自己紹介", "じこしょうかい"], ["紹介", "しょうかい"], ["出身", "しゅっしん"],
    ["職場", "しょくば"], ["担当", "たんとう"], ["手続き", "てつづき"], ["一生懸命", "いっしょうけんめい"],
    ["首都", "しゅと"], ["観光地", "かんこうち"], ["観光客", "かんこうきゃく"], ["高原", "こうげん"],
    ["恋人", "こいびと"], ["心配", "しんぱい"], ["歌手", "かしゅ"], ["俳優", "はいゆう"],
    ["引退", "いんたい"], ["上手", "じょうず"], ["演技", "えんぎ"], ["世界中", "せかいじゅう"], ["映画祭", "えいがさい"],
    ["黄色い", "きいろい"], ["黒い", "くろい"], ["白い", "しろい"], ["青い", "あおい"], ["赤い", "あかい"],
    ["高い", "たかい"], ["低い", "ひくい"], ["明るい", "あかるい"],
    ["座る", "すわる"], ["座って", "すわって"], ["立つ", "たつ"], ["立って", "たって"],
    ["着る", "きる"], ["泣く", "なく"], ["泣いて", "ないて"],
    ["驚く", "おどろく"], ["驚いて", "おどろいて"],
    ["呼ぶ", "よぶ"], ["呼んで", "よんで"],
    ["申す", "もうす"], ["申し", "もうし"],
    ["川", "かわ"], ["島", "しま"], ["森", "もり"],
    ["東", "ひがし"], ["西", "にし"], ["南", "みなみ"], ["北", "きた"],
    ["髪", "かみ"], ["背", "せ"], ["服", "ふく"], ["孫", "まご"], ["娘", "むすめ"], ["歌", "うた"],
  ];

  // Exclude numerals, counters, and homophones/multi-reading single kanji where auto-mapping could mask real IME errors
  const DYNAMIC_KANJI_BLOCKLIST = new Set([
    "〇", "零", "一", "二", "三", "四", "五", "六", "七", "八", "九", "十", "百", "千",
    "買", "買った", "速", "速い", "速く", "内容", "稼働", "詠", "詠んだ",
    "間", "人", "日", "月", "年", "時", "分", "回", "円", "歳",
    "何", "来", "入", "行", "言", "生", "少", "遅", "道", "店",
    "上", "下", "中", "前", "後", "方", "好", "大", "小", "出", "合", "開", "足",
  ]);

  function rebuildDynamicKanjiMap() {
    const map = new Map();
    for (const [k, v] of KANJI_KANA_EQUIV) map.set(k, v);

    const tryAddPair = (kRaw, rRaw) => {
      const k = String(kRaw || "").trim();
      const r = katakanaToHiragana(String(rRaw || "").trim());
      if (
        k.length >= 1 &&
        r.length >= 1 &&
        hasKanji(k) &&
        !hasKanji(r) &&
        !/[\/／〜～()（）・\s]/.test(k) &&
        !/^[a-zA-Z0-9]+$/.test(k) &&
        !DYNAMIC_KANJI_BLOCKLIST.has(k) &&
        !map.has(k)
      ) {
        map.set(k, r);
      }
    };

    if (DATA && DATA.vocabSession && Array.isArray(DATA.vocabSession.vocabDeck)) {
      for (const w of DATA.vocabSession.vocabDeck) {
        tryAddPair(w.kanji, w.reading);
      }
    }
    if (DATA && DATA.listeningSession && Array.isArray(DATA.listeningSession.tracks)) {
      for (const tr of DATA.listeningSession.tracks) {
        if (!Array.isArray(tr.preVocab)) continue;
        for (const pv of tr.preVocab) {
          const jpStr = String(pv.jp || "");
          const rdStr = String(pv.reading || "");
          if (jpStr.includes("/") && rdStr.includes("/")) {
            const jpParts = jpStr.split("/");
            const rdParts = rdStr.split("/");
            if (jpParts.length === rdParts.length) {
              for (let i = 0; i < jpParts.length; i++) {
                tryAddPair(jpParts[i], rdParts[i]);
              }
            }
          } else {
            tryAddPair(jpStr, rdStr);
          }
        }
      }
    }

    const seenTexts = new Set();
    const walk = (node) => {
      if (!node) return;
      if (typeof node === "string") {
        if (node.includes("<ruby>") && !seenTexts.has(node)) {
          seenTexts.add(node);
          const re = /([おご]?)<ruby>([^<]+)<rt>([^<]+)<\/rt><\/ruby>([ぁ-ん]{0,3})/g;
          let m;
          while ((m = re.exec(node)) !== null) {
            const prefix = m[1];
            const base = m[2].trim();
            const rt = m[3].trim();
            const suffix = m[4];
            if (base.length >= 2) {
              tryAddPair(base, rt);
              if (prefix) tryAddPair(prefix + base, prefix + rt);
            } else if (base.length === 1) {
              if (prefix) tryAddPair(prefix + base, prefix + rt);
              if (suffix.length >= 1 && base !== "買" && base !== "速" && base !== "詠") {
                tryAddPair(base + suffix, rt + suffix);
              }
            }
          }
        }
        return;
      }
      if (Array.isArray(node)) {
        node.forEach(walk);
      } else if (typeof node === "object") {
        Object.values(node).forEach(walk);
      }
    };
    walk(DATA);
    dynamicKanjiPairs = Array.from(map.entries()).sort((a, b) => b[0].length - a[0].length);
  }

  function katakanaToHiragana(str) {
    return str.replace(/[\u30a1-\u30f6]/g, (ch) =>
      String.fromCharCode(ch.charCodeAt(0) - 0x60)
    );
  }

  function normalizeJpEquiv(str) {
    let s = normalizeJp(str);
    // 1. Replace fixed numeral words before converting kanji numerals
    for (const [from, to] of FIXED_NUMERAL_WORDS) {
      if (s.includes(from)) s = s.split(from).join(to);
    }
    // 2. Convert kanji numerals (e.g. 八 -> 8, 三十 -> 30, 八百 -> 800, 二〇〇六 -> 2006)
    s = kanjiNumeralsToDigits(s);
    // 3. Convert numeric counters attached directly to digits (leaving standalone kanji intact)
    s = s
      .replace(/(\d+)時間/g, "$1じかん")
      .replace(/(\d+)年間/g, "$1ねんかん")
      .replace(/(\d+)週間/g, "$1しゅうかん")
      .replace(/(\d+)年/g, "$1ねん")
      .replace(/(\d+)月/g, "$1がつ")
      .replace(/(\d+)日/g, "$1にち")
      .replace(/(\d+)時/g, "$1じ")
      .replace(/(\d+)半/g, "$1はん")
      .replace(/(\d+)分/g, "$1ふん")
      .replace(/(\d+)ぷん/g, "$1ふん")
      .replace(/(\d+)回/g, "$1かい")
      .replace(/(\d+)円/g, "$1えん")
      .replace(/(\d+)歳/g, "$1さい")
      .replace(/(\d+)人/g, "$1にん")
      .replace(/(\d+)間/g, "$1かん")
      .replace(/(\d+)度/g, "$1ど");
    // 4. Pre-canonicalize common grammar-kanji suffixes so compound pairs like 見すぎ match 見過ぎて
    s = s
      .replace(/([ただ])後で/g, "$1あとで")
      .replace(/([ただ])後/g, "$1あと")
      .replace(/る前に/g, "るまえに")
      .replace(/る前/g, "るまえ")
      .replace(/(ない|[いるただなの])時/g, "$1とき")
      .replace(/過ぎ/g, "すぎ")
      .replace(/良い/g, "いい");
    // 5. Canonicalize longest-first Kanji <-> Kana pairs (static + dynamic from current day's ruby)
    const pairs = dynamicKanjiPairs.length ? dynamicKanjiPairs : KANJI_KANA_EQUIV;
    for (const [from, to] of pairs) {
      if (s.includes(from)) s = s.split(from).join(to);
    }
    // 6. Fold Katakana to Hiragana while preserving long vowel mark ー
    s = katakanaToHiragana(s);
    return s;
  }

  function detectGlobalJapaneseTraps(raw) {
    const t = String(raw || "").trim();
    if (!t) return [];
    const warnings = [];
    const halfDigits = t.replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0));

    // 1. Invalid month (>12 or 0)
    const monthRe = /(\d+)\s*月/g;
    let mm;
    while ((mm = monthRe.exec(halfDigits)) !== null) {
      const mVal = Number(mm[1]);
      if (mVal === 0 || mVal > 12) {
        warnings.push(`Không tồn tại tháng ${mVal} (${mVal}月)! Tiếng Nhật viết theo thứ tự Năm (年) → Tháng (月) → Ngày (日), vd: 2006年10月14日.`);
        break;
      }
    }
    // 2. Invalid day (>31 or 0)
    const dayRe = /(\d+)\s*日(?!間)/g;
    let dm;
    while ((dm = dayRe.exec(halfDigits)) !== null) {
      const dVal = Number(dm[1]);
      if (dVal === 0 || dVal > 31) {
        warnings.push(`Ngày trong tháng chỉ từ 1日 đến 31日!`);
        break;
      }
    }
    // 3. Extra に between month and day
    if (/\d+\s*月\s*に\s*\d+\s*日/.test(halfDigits) || /[一二三四五六七八九十]+\s*月\s*に\s*[一二三四五六七八九十]+\s*日/.test(halfDigits)) {
      warnings.push("Cụm Tháng + Ngày là một danh từ liền mạch — KHÔNG chèn trợ từ「に」vào giữa (viết đúng: 10月14日)!");
    }
    // 4. Forgot to drop い before かった
    if (/いかったです|いかったですが|いかった。|いかった$|いかった[^\w\u3040-\u309f]/.test(halfDigits)) {
      warnings.push("Sai chia quá khứ tính từ い! BẮT BUỘC bỏ「い」trước khi thêm「かった」(vd: 難しかった / かわいかった, cấm viết いかった)!");
    }
    // 5. IME typo 買った for adjective past -かった (exclude verb 買う with preceding particle)
    const kattaMatches = halfDigits.match(/[^\s。、]買った(?:です|ですが)/g) || [];
    for (const seg of kattaMatches) {
      const lead = seg[0];
      if (!"をがでにもと".includes(lead)) {
        warnings.push("Lỗi bộ gõ Kanji! Đuôi quá khứ tính từ「〜かった」phải viết bằng Hiragana, KHÔNG đổi sang chữ Hán「買った」(đã mua)!");
        break;
      }
    }
    // 6. Extra ので between nouns
    if (/(人|私|会社|大学|高校)ので[ァ-ヶー一-龯]/.test(halfDigits)) {
      warnings.push("Danh từ bổ nghĩa danh từ chỉ dùng「の」(vd: 4人のチーム / 3人のインターン), không dùng「ので」!");
    }
    // 7. Using を with intransitive 始まる
    if (/を始まり|を始まっ|を始まる/.test(halfDigits)) {
      warnings.push("「始まる」là TỰ ĐỘNG TỪ nên phải đi với「が」(イベントが始まります). Muốn dùng「を」phải đổi sang tha động từ「始める」!");
    }
    // 8. Double き in 来きます
    if (/来き(ます|ました|ません|ましょう)/.test(halfDigits)) {
      warnings.push("Dư chữ「き」! Chữ「来」trong「来ます」đã mang âm き rồi → viết đúng là「来ます」(và nếu bạn đi tới chỗ người nghe đang đợi thì dùng「行きます」)!");
    }
    // 9. IME typo に -> 二 before verb (from Day 05 ar14: プロジェクト二参加)
    if (/[^\d０-９一三四五六七八九十百千]二(参加|行|来|登|着|入|住|乗|会)/.test(halfDigits)) {
      warnings.push("Lỗi bộ gõ IME! Trợ từ「に」bị đổi nhầm thành chữ số Hán「二」(số 2)!");
    }
    // 10. Extra の before で for means/language (from Day 05 ar12: 言葉ので)
    if (/(ことば|言葉|日本語|英語|ベトナム語|アプリ|アニメ|本)ので/.test(halfDigits)) {
      warnings.push("Chỉ phương tiện/ngôn ngữ chỉ dùng trợ từ「で」(簡単なことばで / アプリで), KHÔNG chèn「の」trước で!");
    }
    // 11. Present tense 生まれます for past birth year (from Day 05 ar1)
    if (/\d+\s*年[\s\S]{0,16}生まれます/.test(halfDigits)) {
      warnings.push("Sai thì! Bạn đã sinh ra trong quá khứ → phải dùng「〜に生まれました」hoặc「〜生まれです」, KHÔNG dùng「生まれます」!");
    }
    // 12. Object particle の instead of を before nominalized transitive verb (from Day 06 ar3)
    if (/(漢字|日本語|英語|ベトナム語|本|資料|書類|仕様書|コード|料理|野菜|果物|飲み物)の(読む|書く|話す|聞く|見る|食べる|飲む|作る|使う|調べる)の(は|が|も)/.test(halfDigits)) {
      warnings.push("Sai trợ từ tân ngữ! Trước động từ danh từ hóa「V-るのは / V-るのが」vẫn phải giữ trợ từ「を」(vd: 漢字を読むのは), KHÔNG dùng「の」(chỉ danh từ thật như 漢字の読み方 mới dùng の)!");
    }
    // 13. Dropped い before です on い-adjectives (from Day 06 tr10/tr12)
    if (/(おいし|美味し|むずかし|難し|たのし|楽し|やさし|優し|あたらし|新し|いそがし|忙し|すばらし|素晴らし|すずし|涼し)です/.test(halfDigits)) {
      warnings.push("Rơi chữ「い」cuối tính từ! Chỉ khi ghép「そうです」mới bỏ い (おいしそう), còn đứng trước「です」BẮT BUỘC giữ đủ「おいしいです / 難しいです」!");
    }
    // 14. Split compound 苦手 into 苦い手 (from Day 06 ar18)
    if (/苦い手/.test(halfDigits)) {
      warnings.push("「苦手」(にがて = kém/không hợp) là một tính từ な liền khối — TUYỆT ĐỐI không chèn「い」thành「苦い手」!");
    }
    // 15. Missing に after 今日中 before action verb (from Day 06 tr7)
    if (/今日中(食べ|たべ|準備|じゅんび|確認|かくにん|報告|ほうこく|連絡|れんらく|出|だ|送|おく|終わ|おわ|しま|やり)/.test(halfDigits)) {
      warnings.push("Thiếu trợ từ「に」chỉ hạn chót! Phải nói「今日中に + V」(hoàn thành V nội trong hôm nay)!");
    }
    // 16. Confusion between 置く and 遅く & missing long vowel in 申し訳 (from Day 07 vd20)
    if (/置くなっ/.test(halfDigits)) {
      warnings.push("Nhầm từ!「置く」(おく = đặt/để), còn đến muộn phải là「遅くなって」(おそくなって)!");
    }
    if (/もし訳|もしわけ/.test(halfDigits)) {
      warnings.push("Thiếu trường âm「う」! Xin lỗi trang trọng là「申し訳ありません」(もうしわけありません), không phải もしわけ!");
    }
    // 17. Spurious す after te-form before すみません (from Day 07 tr9)
    if (/(休んで|遅れて|遅くなって|帰って)す[、,\s]*すみません/.test(halfDigits)) {
      warnings.push("Dư chữ「す」sau thể て! Nối trực tiếp「休んですみませんでした / 遅れてすみません」!");
    }
    // 18. Katakana typo パスコン & missing て in V-てみる (from Day 07 ar7/ar8)
    if (/パスコン|ぱすこん/.test(halfDigits)) {
      warnings.push("Gõ nhầm Katakana! Máy tính cá nhân là「パソコン」(パ・ソ・コ・ン), không phải パスコン!");
    }
    if (/(再起動し|試し|使い|食べ|飲み|見|聞き|行き)みて/.test(halfDigits)) {
      warnings.push("Thiếu「て」trong mẫu thử làm「V-て + みます / みてください」(vd: 再起動してみてください / 試してみます)!");
    }
    // 19. 大切する instead of 大切にする (from Day 09 mq17/vd30)
    if (/大切(する|します|して|した|しない|しよう)/.test(halfDigits)) {
      warnings.push("「大切」là tính từ đuôi な, KHÔNG phải động từ する! Muốn nói 'trân trọng' phải dùng「大切にする」, còn 'quan trọng' là「大切だ / 大切です」!");
    }
    // 20. するだ instead of plain verb without だ (from Day 09 vd30)
    if (/するだ(と|から|し|そう)/.test(halfDigits)) {
      warnings.push("Sau động từ thể thường KHÔNG được chèn「だ」(cấm viết するだ)! Chỉ danh từ và tính từ な mới đi với「だ」!");
    }
    // 21. 人に合う instead of 人に会う (IME homophone from Day 09 ar6)
    if (/(友だち|友達|人|先生|上司|家族|両親|母|父|兄|姉|弟|妹|恋人)に(合う|合わない|合いました|合って)/.test(halfDigits)) {
      warnings.push("Nhầm chữ Hán đồng âm IME! Gặp gỡ người khác phải dùng「会う / 会わない」(HỘI), còn「合う」(HỢP) là vừa vặn / phù hợp!");
    }
    return warnings;
  }

  function stripRubyHtml(str) {
    return (str || "")
      .replace(/<ruby>([^<]+)<rt>[^<]*<\/rt><\/ruby>/g, "$1")
      .replace(/<[^>]+>/g, "");
  }

  const CONFUSABLE_KANJI_PAIRS = [
    ["行っ", "言っ"],
    ["行き", "言い"],
    ["漢字", "感じ"],
    ["種類", "書類"],
    ["資料", "種類"],
    ["商品", "食品"],
    ["早い", "速い"],
    ["早く", "速く"],
    ["遅く", "置く"],
    ["上司", "掃除"],
    ["数字", "掃除"],
    ["会わ", "合わ"],
    ["お待ち", "お持ち"],
    ["呼んで", "読んで"],
    ["着て", "来て"],
  ];

  function hasConfusableKanjiConflict(rawInput, targets) {
    const inp = String(rawInput || "");
    const list = (targets || []).filter(Boolean);
    for (const [kA, kB] of CONFUSABLE_KANJI_PAIRS) {
      const hasA = list.some((t) => t.includes(kA));
      const hasB = list.some((t) => t.includes(kB));
      if (hasA && !hasB && inp.includes(kB)) return true;
      if (hasB && !hasA && inp.includes(kA)) return true;
    }
    return false;
  }

  function matchesAcceptedList(rawInput, targets) {
    const list = (targets || []).filter(Boolean);
    if (!list.length || hasConfusableKanjiConflict(rawInput, list)) return false;
    return list.some((a) => isJpMatch(rawInput, a));
  }

  function getDictationTargets(tr) {
    const disp = stripRubyHtml((tr && tr.dictationDisplay) || "");
    const stripped = disp.replace(/^(?:あ、|あっ、|ああ、|えーと、|えっと、|あのう、|あの、|うーん、)\s*/, "");
    return [disp, stripped !== disp ? stripped : "", ...((tr && tr.dictationAccepted) || [])].filter(Boolean);
  }

  function isJpMatch(inputStr, acceptedStr) {
    return (
      normalizeJp(inputStr) === normalizeJp(acceptedStr) ||
      normalizeJpEquiv(inputStr) === normalizeJpEquiv(acceptedStr)
    );
  }

  function includesJpMatch(inputStr, tokenStr) {
    return (
      normalizeJp(inputStr).includes(normalizeJp(tokenStr)) ||
      normalizeJpEquiv(inputStr).includes(normalizeJpEquiv(tokenStr))
    );
  }

  function isPureHiragana(raw) {
    return /^[ぁ-ゖー]+$/.test(normalizeJp(raw));
  }

  function hasKanji(str) {
    return /[\u4e00-\u9faf\u3400-\u4dbf]/.test(str || "");
  }

  function hasJapaneseChars(str) {
    return /[\u3040-\u30ff\u4e00-\u9faf]/.test(str || "");
  }

  function isPersonalSentenceValid(str, po) {
    const t = (str || "").trim();
    const minLen = (po && po.minLength) || 8;
    if (t.length < minLen || !hasJapaneseChars(t)) return false;
    if (currentDayNum >= 4 && detectGlobalJapaneseTraps(t).length > 0) return false;
    if (po && Array.isArray(po.traps)) {
      for (const trapPattern of po.traps) {
        if (trapPattern && t.includes(trapPattern)) return false;
      }
    }
    if (po && Array.isArray(po.requiredGroups) && po.requiredGroups.length > 0) {
      const okAll = po.requiredGroups.every((grp) =>
        grp.some((tok) => includesJpMatch(t, tok))
      );
      if (!okAll) return false;
    }
    return true;
  }

  function ensureTelemetryBucket(section, bucket) {
    if (!state.telemetry || typeof state.telemetry !== "object") state.telemetry = {};
    if (!bucket) {
      if (!state.telemetry[section] || typeof state.telemetry[section] !== "object") {
        state.telemetry[section] = {};
      }
      return state.telemetry[section];
    }
    if (!state.telemetry[section] || typeof state.telemetry[section] !== "object") {
      state.telemetry[section] = {};
    }
    if (!state.telemetry[section][bucket] || typeof state.telemetry[section][bucket] !== "object") {
      state.telemetry[section][bucket] = {};
    }
    return state.telemetry[section][bucket];
  }

  function recordResponseTime(bucket, itemId, startTs) {
    if (!itemId || !startTs) return;
    const elapsed = Math.min(300000, Math.max(100, Date.now() - startTs));
    const store = ensureTelemetryBucket("timingsMs", bucket);
    const cur = store[itemId] || { tries: 0, totalMs: 0, lastMs: 0 };
    cur.tries += 1;
    cur.totalMs += elapsed;
    cur.lastMs = elapsed;
    store[itemId] = cur;
  }

  function recordAssistUse(bucket, itemId) {
    if (!itemId) return;
    const store = ensureTelemetryBucket("assists", bucket);
    store[itemId] = (store[itemId] || 0) + 1;
  }

  function avgTimingMs(bucketObj) {
    if (!bucketObj || typeof bucketObj !== "object") return 0;
    let totalMs = 0;
    let tries = 0;
    for (const v of Object.values(bucketObj)) {
      if (v && v.tries > 0) {
        totalMs += v.totalMs || 0;
        tries += v.tries;
      }
    }
    return tries ? Math.round(totalMs / tries) : 0;
  }

  function sumAssistCounts(bucketObj) {
    if (!bucketObj || typeof bucketObj !== "object") return 0;
    return Object.values(bucketObj).reduce((acc, n) => acc + (Number(n) || 0), 0);
  }

  function logWrongAttempt(bucket, itemId, rawInput, reason = "") {
    if (!itemId) return;
    if (!state.telemetry || typeof state.telemetry !== "object") {
      state.telemetry = {};
    }
    if (!state.telemetry[bucket] || typeof state.telemetry[bucket] !== "object") {
      state.telemetry[bucket] = {};
    }
    const entry = state.telemetry[bucket][itemId] || { fails: 0, samples: [] };
    entry.fails = (entry.fails || 0) + 1;
    const cleaned = String(rawInput || "").trim().replace(/\s+/g, " ").slice(0, 110);
    const tag = reason ? `${cleaned} [${reason}]` : cleaned;
    if (tag && !entry.samples.includes(tag) && entry.samples.length < 3) {
      entry.samples.push(tag);
    }
    state.telemetry[bucket][itemId] = entry;
  }

  function explainPersonalSentenceIssue(str, po) {
    const t = (str || "").trim();
    if (!t) return "";
    const minLen = (po && po.minLength) || 8;
    if (!hasJapaneseChars(t)) return "Cần gõ bằng tiếng Nhật.";
    if (currentDayNum >= 4) {
      const globalTraps = detectGlobalJapaneseTraps(t);
      if (globalTraps.length > 0) return globalTraps[0];
    }
    if (po && Array.isArray(po.traps)) {
      for (const trapPattern of po.traps) {
        if (trapPattern && t.includes(trapPattern)) {
          return `Dính lỗi cần tránh:「${trapPattern}」— hãy sửa lại.`;
        }
      }
    }
    if (po && Array.isArray(po.requiredGroups) && po.requiredGroups.length > 0) {
      const missing = po.requiredGroups.find(
        (grp) => !grp.some((tok) => includesJpMatch(t, tok))
      );
      if (missing) {
        return `Chưa dùng mẫu bắt buộc của câu này (cần có: ${missing.slice(0, 2).join(" hoặc ")}).`;
      }
    }
    if (t.length < minLen) {
      return `Câu còn quá ngắn (${t.length}/${minLen} ký tự) — hãy viết trọn câu đủ ý.`;
    }
    return "";
  }

  let speakSeq = 0;
  let speakTimer = null;

  // Disambiguate kanji/number readings commonly mispronounced by browser Japanese TTS
  // without altering the displayed UI text.
  function normalizeJapaneseForTts(text) {
    return String(text || "")
      // Keep topic particle は pronounced as わ before kanji/digits we convert to kana
      .replace(/は(?=来(?:て|た|たら|たり|ます|ました|ません))/g, "わ")
      .replace(/は(?=(?:4人|4月|7月|9月))/g, "わ")
      .replace(/([にへ])は通っ(て|た|たら|たり)/g, "$1わかよっ$2")
      .replace(/(^|[^出])来(て|た|たら|たり|ます|ました|ません)/g, "$1き$2")
      .replace(/([にへ]も?)通っ(て|た|たら|たり)/g, "$1かよっ$2")
      .replace(/([^\d０-９]|^)4人/g, "$1よにん")
      .replace(/([^\d０-９]|^)4月/g, "$1しがつ")
      .replace(/([^\d０-９]|^)7月/g, "$1しちがつ")
      .replace(/([^\d０-９]|^)9月/g, "$1くがつ")
      .replace(/1つ目/g, "ひとつめ")
      .replace(/2つ目/g, "ふたつめ")
      .replace(/3つ目/g, "みっつめ")
      .replace(/20分/g, "にじゅっぷん")
      .replace(/10日/g, "とおか")
      .replace(/14日/g, "じゅうよっか")
      .replace(/20日/g, "はつか")
      .replace(/24日/g, "にじゅうよっか")
      .replace(/20歳/g, "はたち")
      .replace(/4時半/g, "よじはん")
      .replace(/30分/g, "さんじゅっぷん")
      .replace(/17時/g, "じゅうしちじ")
      .replace(/2004年/g, "にせんよねん");
  }

  function speakJapanese(text, rate = 0.92) {
    if (!("speechSynthesis" in window)) return;
    const cleanText = normalizeJapaneseForTts(String(text || "").trim());
    if (!cleanText) return;
    speakSeq += 1;
    const mySeq = speakSeq;
    clearTimeout(speakTimer);
    window.speechSynthesis.cancel();
    speakTimer = setTimeout(() => {
      if (mySeq !== speakSeq) return;
      const utter = new SpeechSynthesisUtterance(cleanText);
      utter.lang = "ja-JP";
      utter.rate = rate;
      const voices = window.speechSynthesis.getVoices();
      const jpVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("ja"));
      if (jpVoice) utter.voice = jpVoice;
      window.speechSynthesis.speak(utter);
    }, 35);
  }

  function escapeHtml(str) {
    return (str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderMixedJpText(str) {
    return escapeHtml(String(str || "")).replace(
      /([\u3000-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uff00-\uffef]+)/g,
      '<span class="jp">$1</span>'
    );
  }

  function formatHanVietDetailHtml(detailStr) {
    const raw = String(detailStr || "").trim();
    if (!raw) return "";
    const parts = raw.split(/\s*·\s*/).filter(Boolean);
    return parts
      .map((seg) => {
        const m = seg.match(
          /^([\u3400-\u4dbf\u4e00-\u9fff]+)\s+([A-ZÀ-ỸĐ]+(?:\s+[A-ZÀ-ỸĐ]+)*)(?:\s*(\([^)]+\)))?(.*)$/
        );
        if (m) {
          const kanji = escapeHtml(m[1]);
          const sound = escapeHtml(m[2]);
          const gloss = m[3] ? `<span class="hv-gloss">${renderMixedJpText(m[3])}</span>` : "";
          const tail = m[4] && m[4].trim() ? `<span class="hv-gloss">${renderMixedJpText(m[4].trim())}</span>` : "";
          return `<span class="hv-chip"><span class="hv-kanji jp">${kanji}</span><strong class="hv-sound">${sound}</strong>${gloss}${tail}</span>`;
        }
        return `<span class="hv-chip">${renderMixedJpText(seg)}</span>`;
      })
      .join("");
  }

  function stripRubyToPlain(html) {
    return String(html || "")
      .replace(/<rt[^>]*>[\s\S]*?<\/rt>/gi, "")
      .replace(/<rp[^>]*>[\s\S]*?<\/rp>/gi, "")
      .replace(/<[^>]+>/g, "")
      .trim();
  }

  /* ------------------------------------------------------------------------
     Top Bar Controls
     ------------------------------------------------------------------------ */
  function applyTheme() {
    state.theme = normalizeTheme(state.theme);
    document.documentElement.setAttribute("data-theme", state.theme);
    const icon = document.getElementById("theme-icon");
    if (!icon) return;
    if (state.theme === "dark") {
      icon.innerHTML =
        '<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>';
    } else {
      icon.innerHTML = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>';
    }
  }

  function applyFurigana() {
    document.body.classList.toggle("hide-furigana", !state.showFurigana);
    const btn = document.getElementById("furigana-toggle-btn");
    const label = document.getElementById("furigana-label");
    if (btn && label) {
      btn.classList.toggle("is-off", !state.showFurigana);
      label.textContent = state.showFurigana ? "Furigana" : "Ẩn Furi";
    }
  }

  function initSakuraLayer() {
    const layer = document.getElementById("sakura-layer");
    if (!layer || layer.children.length > 0) return;
    const specs = [
      { left: 6, size: 11, dur: 14, delay: -2 },
      { left: 15, size: 14, dur: 18, delay: -9 },
      { left: 24, size: 10, dur: 13, delay: -5 },
      { left: 33, size: 13, dur: 16, delay: -12 },
      { left: 44, size: 9, dur: 12, delay: -3 },
      { left: 53, size: 15, dur: 19, delay: -8 },
      { left: 62, size: 11, dur: 15, delay: -14 },
      { left: 71, size: 13, dur: 17, delay: -6 },
      { left: 80, size: 10, dur: 13, delay: -10 },
      { left: 88, size: 14, dur: 16, delay: -4 },
      { left: 95, size: 11, dur: 14, delay: -11 },
      { left: 39, size: 12, dur: 18, delay: -7 },
    ];
    layer.innerHTML = specs
      .map(
        (s) =>
          `<span class="sakura-petal" style="left:${s.left}%;width:${s.size}px;height:${s.size}px;animation-duration:${s.dur}s;animation-delay:${s.delay}s"></span>`
      )
      .join("");
  }

  function applySakura() {
    const on = state.showSakura !== false;
    document.body.classList.toggle("hide-sakura", !on);
    const btn = document.getElementById("sakura-toggle-btn");
    if (btn) btn.classList.toggle("is-sakura-on", on);
  }

  function computeAnimeRank(pct) {
    if (pct >= 100) return { code: "CHAMPION", titleJp: "殿堂入り" };
    if (pct >= 80) return { code: "MASTER", titleJp: "四天王クラス" };
    if (pct >= 60) return { code: "ULTRA", titleJp: "エリートトレーナー" };
    if (pct >= 35) return { code: "THUNDER", titleJp: "ジムチャレンジャー" };
    if (pct >= 15) return { code: "BOULDER", titleJp: "タケシ突破" };
    return { code: "ROOKIE", titleJp: "新人トレーナー" };
  }

  function getPartnerPokemon(pct) {
    const key = POKEMON_STARTERS[state.starterPokemon] ? state.starterPokemon : "electric";
    const line = POKEMON_STARTERS[key];
    let stageInfo = line.stages[0];
    for (const s of line.stages) {
      if (pct >= s.minPct) stageInfo = s;
    }
    return { key, ...stageInfo };
  }

  function setSenpaiKind(kind) {
    const pool = SENPAI_LINES[kind] || SENPAI_LINES.ca1;
    senpaiQuoteIdx = (senpaiQuoteIdx + 1) % pool.length;
    senpaiCurrentLine = pool[senpaiQuoteIdx];
  }

  function recordAttemptResult(isOk) {
    if (isOk) {
      comboCount += 1;
      const comp = DATA ? computeCompletion() : { pct: 0 };
      const curPoke = getPartnerPokemon(comp.pct);
      if (curPoke.stage > lastEvoStage) {
        lastEvoStage = curPoke.stage;
        setSenpaiKind("evolved");
      } else if (comp.pct >= 100) {
        setSenpaiKind("complete");
      } else if (comboCount >= 3) {
        setSenpaiKind("combo");
      } else {
        setSenpaiKind("correct");
      }
    } else {
      comboCount = 0;
      setSenpaiKind("wrong");
    }
  }

  function renderSenpaiWidgetHtml(compact = false) {
    const comp = DATA ? computeCompletion() : { pct: 0, done: 0, total: 138 };
    const rank = computeAnimeRank(comp.pct);
    const poke = getPartnerPokemon(comp.pct);
    const lv = Math.max(5, Math.min(100, 5 + Math.round(comp.pct * 0.95)));
    if (!senpaiCurrentLine) {
      setSenpaiKind(`ca${state.activeCa || 1}`);
    }
    const line = senpaiCurrentLine || SENPAI_LINES.ca1[0];
    const starterBtns = Object.entries(POKEMON_STARTERS)
      .map(
        ([k, info]) =>
          `<button class="starter-btn ${k === poke.key ? "is-active" : ""} js-pick-starter" data-starter="${k}" type="button" title="${info.title}">${info.icon}</button>`
      )
      .join("");

    return `
      <div class="senpai-card ${compact ? "is-compact" : ""}" id="senpai-card">
        <div class="senpai-row">
          <div class="senpai-avatar-wrap" data-elem="${poke.key}">
            <img
              class="senpai-avatar js-senpai-poke"
              src="./assets/pokemon/${poke.id}.webp"
              alt="${escapeHtml(poke.en)}"
              title="Lv.${lv} ${escapeHtml(poke.jp)} — Bấm để cổ vũ!"
            />
          </div>
          <div class="senpai-body">
            <div class="senpai-top">
              <div class="senpai-badges">
                <span class="senpai-name jp">Lv.${lv} ${escapeHtml(poke.jp)}</span>
                <span class="senpai-rank jp">${rank.code} · ${rank.titleJp}</span>
                <span class="combo-pill ${comboCount >= 2 ? "is-hot" : ""}" id="senpai-combo-pill">COMBO ×${comboCount}</span>
              </div>
              <div class="senpai-actions">
                <div class="starter-switcher" title="Chọn Pokémon đồng hành">${starterBtns}</div>
                <button class="senpai-speak-btn js-senpai-speak" type="button" title="Nghe câu thoại Pokémon">🔊</button>
              </div>
            </div>
            <div class="senpai-jp jp">${line.jpHtml}</div>
            <div class="senpai-vi">${escapeHtml(line.vi)}</div>
          </div>
        </div>
        <div class="senpai-exp-meta">
          <span>EXP ${comp.done}/${comp.total} (${comp.pct}%)</span>
          <span>${escapeHtml(poke.nextHint)}</span>
        </div>
        <div class="senpai-exp-track">
          <div class="senpai-exp-fill" style="width:${comp.pct}%"></div>
        </div>
      </div>
    `;
  }

  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function renderTimer() {
    const readout = document.getElementById("timer-readout");
    const pill = document.getElementById("timer-pill");
    const toggleBtn = document.getElementById("timer-toggle-btn");
    const sec = state.timers[state.activeCa] ?? 0;
    if (readout) readout.textContent = formatMMSS(sec);
    if (pill) pill.classList.toggle("is-running", timerRunning);
    if (toggleBtn) {
      toggleBtn.innerHTML = timerRunning
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg>';
    }
  }

  function stopTimer() {
    timerRunning = false;
    clearInterval(timerInterval);
    timerInterval = null;
    renderTimer();
  }

  function toggleTimer() {
    if (timerRunning) {
      stopTimer();
      return;
    }
    timerRunning = true;
    renderTimer();
    timerInterval = setInterval(() => {
      const ca = state.activeCa;
      if ((state.timers[ca] ?? 0) > 0) {
        state.timers[ca] -= 1;
        renderTimer();
        if (state.timers[ca] % 10 === 0) persistState();
      } else {
        stopTimer();
        persistState();
      }
    }, 1000);
  }

  function resetCurrentTimer() {
    stopTimer();
    state.timers[state.activeCa] = DATA.meta.caDurationsMinutes[state.activeCa] * 60;
    renderTimer();
    persistState();
  }

  function computeCompletion() {
    const c1Total =
      DATA.vocabSession.meaningRecallQuiz.length + DATA.vocabSession.readingQuiz.length;
    const c1Done =
      state.vocab.meaningMastered.length + state.vocab.readingMastered.length;

    const c2Total =
      DATA.grammarSession.verbDrills.length + DATA.grammarSession.personalOutputs.length;
    const c2PoDone = DATA.grammarSession.personalOutputs.filter((po) =>
      isPersonalSentenceValid(state.grammar.personalOutputs[po.id], po)
    ).length;
    const c2Done = state.grammar.drillMastered.length + c2PoDone;

    const c3Total = DATA.listeningSession.tracks.length;
    const c3Done = state.listening.shadowMastered.length;

    const c4Total = DATA.reflexSession.drills.length;
    const c4Done = state.reflex.mastered.length;

    const total = c1Total + c2Total + c3Total + c4Total;
    const done = c1Done + c2Done + c3Done + c4Done;
    const pct = total ? Math.round((done / total) * 100) : 0;

    return {
      pct,
      done,
      total,
      byCa: {
        1: c1Done >= c1Total,
        2: c2Done >= c2Total,
        3: c3Done >= c3Total,
        4: c4Done >= c4Total,
      },
      counts: {
        1: `${c1Done}/${c1Total}`,
        2: `${c2Done}/${c2Total}`,
        3: `${c3Done}/${c3Total}`,
        4: `${c4Done}/${c4Total}`,
      },
    };
  }

  function updateHeaderProgress() {
    const comp = computeCompletion();
    const fill = document.getElementById("overall-progress-fill");
    const pctEl = document.getElementById("overall-progress-pct");
    if (fill) fill.style.width = `${comp.pct}%`;
    if (pctEl) pctEl.textContent = `${comp.pct}%`;

    document.querySelectorAll(".ca-tab").forEach((tab) => {
      const ca = Number(tab.dataset.ca);
      tab.classList.toggle("is-active", ca === state.activeCa);
      const dot = tab.querySelector("[data-ca-check]");
      if (dot) dot.classList.toggle("is-done", !!comp.byCa[ca]);
    });
  }

  /* ------------------------------------------------------------------------
     Audio Bar
     ------------------------------------------------------------------------ */
  function cleanupAudioPlayers() {
    audioPlayers.forEach((p) => {
      try {
        p.audio.pause();
      } catch (_) {}
    });
    audioPlayers.clear();
    activeAudioEl = null;
  }

  function createAudioBarHtml(playerId, fileName, label) {
    const src = `./audio/${encodeURIComponent(fileName)}`;
    return `
      <div class="audio-bar" data-player-id="${playerId}" data-src="${src}">
        <button class="audio-play-btn" type="button" data-audio-action="toggle" title="Phát / Tạm dừng">
          <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg>
        </button>
        <button class="audio-pill-btn" type="button" data-audio-action="rewind" title="Lùi 3 giây">-3s</button>
        <div class="audio-scrub-wrap">
          <input class="audio-range" type="range" min="0" max="100" step="0.5" value="0" aria-label="${escapeHtml(label || fileName)}" />
        </div>
        <span class="audio-time mono">00:00 / 00:00</span>
        <button class="audio-pill-btn" type="button" data-audio-action="speed" title="Đổi tốc độ 1.0x / 0.8x">1.0x</button>
        <button class="audio-pill-btn" type="button" data-audio-action="loop" title="Lặp lại liên tục">Loop</button>
      </div>
    `;
  }

  function bindAudioBars(container) {
    container.querySelectorAll(".audio-bar").forEach((bar) => {
      const id = bar.dataset.playerId;
      const src = bar.dataset.src;
      const audio = new Audio(src);
      audio.preload = "metadata";

      const playBtn = bar.querySelector('[data-audio-action="toggle"]');
      const rewindBtn = bar.querySelector('[data-audio-action="rewind"]');
      const speedBtn = bar.querySelector('[data-audio-action="speed"]');
      const loopBtn = bar.querySelector('[data-audio-action="loop"]');
      const range = bar.querySelector(".audio-range");
      const timeEl = bar.querySelector(".audio-time");

      const updatePlayIcon = () => {
        playBtn.innerHTML = audio.paused
          ? '<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg>'
          : '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>';
      };

      const updateTime = () => {
        const cur = audio.currentTime || 0;
        const dur = Number.isFinite(audio.duration) ? audio.duration : 0;
        timeEl.textContent = `${formatMMSS(cur)} / ${formatMMSS(dur)}`;
        if (dur > 0) range.value = String((cur / dur) * 100);
      };

      audio.addEventListener("loadedmetadata", updateTime);
      audio.addEventListener("timeupdate", updateTime);
      audio.addEventListener("play", updatePlayIcon);
      audio.addEventListener("pause", updatePlayIcon);
      audio.addEventListener("ended", updatePlayIcon);

      playBtn.addEventListener("click", () => {
        if (activeAudioEl && activeAudioEl !== audio && !activeAudioEl.paused) {
          activeAudioEl.pause();
        }
        activeAudioEl = audio;
        if (audio.paused) audio.play().catch(() => {});
        else audio.pause();
      });

      rewindBtn.addEventListener("click", () => {
        audio.currentTime = Math.max(0, (audio.currentTime || 0) - 3);
        updateTime();
      });

      speedBtn.addEventListener("click", () => {
        const next = audio.playbackRate === 1 ? 0.8 : 1;
        audio.playbackRate = next;
        speedBtn.textContent = next === 1 ? "1.0x" : "0.8x";
        speedBtn.classList.toggle("is-active", next !== 1);
      });

      loopBtn.addEventListener("click", () => {
        audio.loop = !audio.loop;
        loopBtn.classList.toggle("is-active", audio.loop);
      });

      range.addEventListener("input", () => {
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
          audio.currentTime = (Number(range.value) / 100) * audio.duration;
        }
      });

      audioPlayers.set(id, { audio, bar });
    });
  }

  /* ------------------------------------------------------------------------
     Queues
     ------------------------------------------------------------------------ */
  function rebuildQueues() {
    const mm = new Set(state.vocab.meaningMastered);
    meaningQueue = DATA.vocabSession.meaningRecallQuiz
      .map((d) => d.id)
      .filter((id) => !mm.has(id));

    const rm = new Set(state.vocab.readingMastered);
    readingQueue = DATA.vocabSession.readingQuiz
      .map((d) => d.id)
      .filter((id) => !rm.has(id));

    const gm = new Set(state.grammar.drillMastered);
    grammarQueue = DATA.grammarSession.verbDrills
      .map((d) => d.id)
      .filter((id) => !gm.has(id));

    const rx = new Set(state.reflex.mastered);
    reflexQueue = DATA.reflexSession.drills
      .map((d) => d.id)
      .filter((id) => !rx.has(id));
  }

  /* ------------------------------------------------------------------------
     CA 1 — 60p · Vocabulary Cockpit (45 Words + 5 Stations + 25 Meaning + 36 Reading)
     ------------------------------------------------------------------------ */
  function renderCa1Vocab(root) {
    const v = DATA.vocabSession;
    const studiedSet = new Set(state.vocab.studiedIds);
    const activeTab = state.vocab.activeTab || "flashcard";
    const activeGroup = state.vocab.activeGroup || "g1";
    const groupCards = v.vocabDeck.filter((c) => c.group === activeGroup);

    let cardIdx = groupCards.findIndex((c) => c.id === state.vocab.activeCardId);
    if (cardIdx < 0) cardIdx = 0;
    const card = groupCards[cardIdx] || v.vocabDeck[0];
    state.vocab.activeCardId = card.id;
    const isCardStudied = studiedSet.has(card.id);
    const hideMeaning = state.vocab.blindMeaning && !state.vocab.meaningRevealed;

    const quizMode = state.vocab.quizMode || "meaning";
    const meaningDone = state.vocab.meaningMastered.length;
    const meaningTotal = v.meaningRecallQuiz.length;
    const readingDone = state.vocab.readingMastered.length;
    const readingTotal = v.readingQuiz.length;

    const currentMeaning = meaningQueue.length
      ? v.meaningRecallQuiz.find((q) => q.id === meaningQueue[0])
      : null;
    const currentReading = readingQueue.length
      ? v.readingQuiz.find((q) => q.id === readingQueue[0])
      : null;

    const searchQ = (state.vocab.searchQuery || "").trim().toLowerCase();
    const filteredDeck = searchQ
      ? v.vocabDeck.filter(
          (w) =>
            w.vi.toLowerCase().includes(searchQ) ||
            w.kanji.toLowerCase().includes(searchQ) ||
            w.reading.toLowerCase().includes(searchQ) ||
            (w.hanViet && w.hanViet.toLowerCase().includes(searchQ)) ||
            (w.hanVietDetail && w.hanVietDetail.toLowerCase().includes(searchQ)) ||
            w.note.toLowerCase().includes(searchQ)
        )
      : v.vocabDeck;

    root.innerHTML = `
      <div class="split-shell split-ca2">
        <div class="pane-main" data-watermark="図鑑">
          <div class="pane-header">
            <div>
              <div class="ep-badge">DEX #${String(currentDayNum).padStart(2, "0")} // ポケモン図鑑 · POKÉDEX LAB</div>
              <p class="eyebrow">${v.eyebrow}</p>
              <h1 class="pane-title">${v.title}</h1>
              <p class="pane-subtitle">${v.subtitle}</p>
            </div>
            <span class="tag tag-solid mono">${studiedSet.size}/${v.vocabDeck.length} từ đã xem</span>
          </div>

          <div class="subtab-bar">
            <button class="subtab-btn ${activeTab === "flashcard" ? "is-active" : ""} js-vocab-tab" data-vtab="flashcard" type="button">Học Flashcard (${v.vocabDeck.length} từ)</button>
            <button class="subtab-btn ${activeTab === "table" ? "is-active" : ""} js-vocab-tab" data-vtab="table" type="button">Bảng Tra ${v.vocabDeck.length} Từ</button>
            <button class="subtab-btn ${activeTab === "counters" ? "is-active" : ""} js-vocab-tab" data-vtab="counters" type="button">${v.counterStations.length} Trạm Âm Thanh (MP3)</button>
          </div>

          ${
            activeTab === "flashcard"
              ? `
            <div class="group-pills">
              ${v.vocabGroups
                .map((grp) => {
                  const cardsInG = v.vocabDeck.filter((c) => c.group === grp.id);
                  const doneInG = cardsInG.filter((c) => studiedSet.has(c.id)).length;
                  return `<button class="subtab-btn ${grp.id === activeGroup ? "is-active" : ""} js-vocab-group" data-gid="${grp.id}" type="button">${grp.label} (${doneInG}/${cardsInG.length})</button>`;
                })
                .join("")}
            </div>

            <div class="flashcard-stage">
              <div class="fc-top">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                  <span class="tag tag-solid mono">DEX ${String((v.vocabDeck.findIndex((c) => c.id === card.id) + 1) || (cardIdx + 1)).padStart(3, "0")} / ${String(v.vocabDeck.length).padStart(3, "0")}</span>
                  <span class="tag mono">Nhóm ${cardIdx + 1}/${groupCards.length}</span>
                  <span class="tag">${escapeHtml(card.pos)}</span>
                  ${isCardStudied ? '<span class="tag tag-ok">Đã thuộc ✓</span>' : ""}
                </div>
                <button class="btn btn-sm ${state.vocab.blindMeaning ? "btn-primary" : ""} js-toggle-blind-fc" type="button">
                  ${state.vocab.blindMeaning ? "Lật thẻ: Đang bật" : "Chế độ Lật thẻ"}
                </button>
              </div>

              ${(() => {
                const kLen = (card.kanji || card.reading || "").length;
                const sizeCls = kLen <= 2 ? "is-xl" : kLen <= 4 ? "is-lg" : kLen <= 6 ? "is-md" : "is-sm";
                const gDone = groupCards.filter((c) => studiedSet.has(c.id)).length;
                const gPct = Math.round((gDone / Math.max(1, groupCards.length)) * 100);
                const wmText = (card.kanji || card.reading || "語").slice(0, 2);
                return `
              <div class="fc-hero">
                <div class="fc-watermark jp" aria-hidden="true">${escapeHtml(wmText)}</div>
                <div class="fc-specimen-tile ${sizeCls}">
                  <span class="fc-corner tl" aria-hidden="true"></span>
                  <span class="fc-corner tr" aria-hidden="true"></span>
                  <span class="fc-corner bl" aria-hidden="true"></span>
                  <span class="fc-corner br" aria-hidden="true"></span>
                  <div class="fc-word jp">${card.wordHtml}</div>
                </div>

                <div class="fc-hero-info">
                  <div class="fc-meta-row">
                    <span class="fc-reading-pill jp">${escapeHtml(card.reading)}</span>
                    ${!hideMeaning && card.hanViet ? `<span class="fc-hv-pill">HV: ${escapeHtml(card.hanViet)}</span>` : ""}
                    <button class="btn btn-sm fc-listen-btn js-speak" data-text="${escapeHtml(card.reading)}" type="button">🔊 Nghe từ</button>
                  </div>

                  ${
                    hideMeaning
                      ? `
                    <div class="script-locked" style="margin:6px 0 0;padding:16px">
                      <p style="margin:0 0 10px;font-size:14px">Hãy thử nhớ nghĩa tiếng Việt &amp; âm Hán Việt trước khi mở.</p>
                      <button class="btn btn-sm btn-primary js-reveal-fc-meaning" type="button">Hiện nghĩa &amp; Ví dụ</button>
                    </div>
                  `
                      : `
                    <div class="fc-meaning-vi">${escapeHtml(card.vi)}</div>
                    ${card.hanVietDetail ? `<div class="fc-hv-detail"><span class="fc-hv-label">CHIẾT TỰ:</span>${formatHanVietDetailHtml(card.hanVietDetail)}</div>` : ""}
                    <div class="fc-note">${escapeHtml(card.note)}</div>
                  `
                  }

                  <div class="fc-group-progress">
                    <div class="fc-group-progress-head">
                      <span>Tiến độ nhóm này</span>
                      <span class="mono">${gDone}/${groupCards.length} (${gPct}%)</span>
                    </div>
                    <div class="fc-group-progress-bar">
                      <div class="fc-group-progress-fill" style="width:${gPct}%"></div>
                    </div>
                  </div>
                </div>
              </div>
                `;
              })()}

              ${
                hideMeaning
                  ? ""
                  : `
                <div class="fc-example-box">
                  <div class="fc-ex-head">
                    <span class="tag">Ví dụ thực chiến</span>
                    <button class="btn btn-sm js-speak" data-text="${escapeHtml(card.exPlain)}" type="button">🔊 Nghe câu ví dụ</button>
                  </div>
                  <div class="fc-ex-jp jp">${card.exHtml}</div>
                  <div class="fc-ex-vi">${escapeHtml(card.exVi)}</div>
                </div>
              `
              }

              <div class="fc-actions">
                <div style="display:flex;gap:6px">
                  <button class="btn btn-sm js-step-fc" data-dir="-1" type="button" ${cardIdx === 0 ? "disabled" : ""}>← Từ trước</button>
                  <button class="btn btn-sm js-step-fc" data-dir="1" type="button" ${cardIdx === groupCards.length - 1 ? "disabled" : ""}>Tiếp →</button>
                </div>
                <button class="btn btn-sm ${isCardStudied ? "btn-ok" : "btn-primary"} js-mark-fc-studied" type="button">
                  ${isCardStudied ? "Đã thuộc từ này ✓ (Bấm để bỏ)" : "Đánh dấu Đã thuộc & Sang từ tiếp ✓"}
                </button>
              </div>
            </div>

            <div class="section-head">
              <h2 class="section-title">Danh sách ${groupCards.length} từ trong nhóm (Bấm để nhảy nhanh)</h2>
            </div>
            <div class="mini-vocab-grid">
              ${groupCards
                .map((c) => {
                  const done = studiedSet.has(c.id);
                  const active = c.id === card.id;
                  return `
                    <button class="mini-vocab-btn ${active ? "is-active" : ""} ${done ? "is-studied" : ""} js-pick-fc" data-cid="${c.id}" type="button">
                      <div class="mini-vocab-top jp">
                        <span>${escapeHtml(c.kanji)}</span>
                        <span style="font-size:11px;font-weight:500">${done ? "✓" : escapeHtml(c.reading)}</span>
                      </div>
                      <div class="mini-vocab-vi">${escapeHtml(c.vi)}</div>
                    </button>
                  `;
                })
                .join("")}
            </div>
          `
              : activeTab === "table"
                ? `
            <div style="margin-bottom:12px">
              <input id="vocab-search-input" class="text-input" type="text" value="${escapeHtml(state.vocab.searchQuery || "")}" placeholder="Tìm nhanh tiếng Việt, Hán Việt, Hiragana hoặc Kanji (45 từ)..." autocomplete="off" />
            </div>
            <table class="data-table">
              <thead>
                <tr><th>Từ vựng &amp; Hán Việt</th><th>Hiragana</th><th>Loại từ</th><th>Nghĩa &amp; Lưu ý</th><th>Ví dụ</th><th></th></tr>
              </thead>
              <tbody>
                ${filteredDeck
                  .map(
                    (w) => `
                  <tr>
                    <td class="jp" style="font-weight:700;white-space:nowrap">${w.wordHtml}${w.hanViet ? `<div class="table-hv">${escapeHtml(w.hanViet)}</div>` : ""}</td>
                    <td class="jp" style="white-space:nowrap">${escapeHtml(w.reading)}</td>
                    <td style="font-size:12px;color:var(--text-muted);white-space:nowrap">${escapeHtml(w.pos)}</td>
                    <td><strong>${escapeHtml(w.vi)}</strong>${w.hanVietDetail ? `<div class="fc-hv-detail">${formatHanVietDetailHtml(w.hanVietDetail)}</div>` : ""}<div style="font-size:12px;color:var(--text-muted)">${escapeHtml(w.note)}</div></td>
                    <td class="jp" style="font-size:12.5px">${w.exHtml}<div style="font-family:var(--font-ui);font-size:11.5px;color:var(--text-muted)">${escapeHtml(w.exVi)}</div></td>
                    <td><button class="btn btn-sm btn-ghost js-speak" data-text="${escapeHtml(w.reading)}" type="button">Nghe</button></td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          `
                : `
            <div class="section-head">
              <h2 class="section-title">${escapeHtml(v.stationsTitle || `${v.counterStations.length} Trạm Âm Thanh & Từ Vựng Băng Gốc Irodori`)}</h2>
              <span class="tag tag-danger">Ô viền đỏ = bẫy đọc sai</span>
            </div>
            <div class="stations-grid">
              ${v.counterStations
                .map(
                  (st) => `
                <div class="station-card">
                  <strong style="font-size:13.5px">${st.title}</strong>
                  <p class="drill-hint" style="margin:3px 0 6px;font-size:12.5px">${st.desc}</p>
                  ${st.audioFile ? createAudioBarHtml(`ca1-${st.id}-1`, st.audioFile, st.title) : ""}
                  ${st.secondaryAudioFile ? createAudioBarHtml(`ca1-${st.id}-2`, st.secondaryAudioFile, `${st.title} phần 2`) : ""}
                  <div class="chip-grid">
                    ${st.items
                      .map(
                        (it) => `
                      <button class="sound-chip ${it.trap ? "is-trap" : ""} js-speak" data-text="${escapeHtml(it.reading.split("/")[0].trim())}" type="button">
                        <span class="jp" style="font-weight:700">${it.jp}</span>
                        <span class="jp" style="font-weight:600">${it.reading}</span>
                        <span class="sound-chip-sub">${it.vi}</span>
                      </button>
                    `
                      )
                      .join("")}
                  </div>
                </div>
              `
                )
                .join("")}
            </div>
          `
          }
        </div>

        <aside class="pane-side">
          ${renderSenpaiWidgetHtml(false)}
          <div class="panel">
            <div class="quiz-mode-tabs">
              <button class="quiz-mode-btn ${quizMode === "meaning" ? "is-active" : ""} js-quiz-mode" data-mode="meaning" type="button">
                Bước 1 · Nhớ Từ (${meaningDone}/${meaningTotal})
              </button>
              <button class="quiz-mode-btn ${quizMode === "reading" ? "is-active" : ""} js-quiz-mode" data-mode="reading" type="button">
                Bước 2 · Đọc Âm (${readingDone}/${readingTotal})
              </button>
            </div>

            ${
              quizMode === "meaning"
                ? `
              <div class="section-head">
                <h2 class="section-title">Kiểm Tra Nhớ Từ (Việt → Nhật)</h2>
                <span class="tag ${meaningDone === meaningTotal ? "tag-ok" : "tag-solid"} mono">${meaningDone}/${meaningTotal}</span>
              </div>
              ${
                currentMeaning
                  ? `
                <div style="display:flex;justify-content:space-between;align-items:center">
                  <span class="tag mono">Còn ${meaningQueue.length} từ</span>
                  <span class="tag">${escapeHtml(currentMeaning.posHint)}</span>
                </div>
                <div class="drill-prompt">${escapeHtml(currentMeaning.viPrompt)}</div>
                <p class="drill-hint">Ngữ cảnh: ${renderMixedJpText(currentMeaning.contextClue)}</p>
                <div class="input-row">
                  <input id="ca1-meaning-input" class="text-input ${meaningNeedsCorrection ? "is-correction-input" : ""}" type="text" placeholder="${meaningNeedsCorrection ? "Gõ lại đáp án đúng bên dưới rồi nhấn Enter..." : "Gõ Hiragana hoặc Kanji..."}" autocomplete="off" />
                  <button id="ca1-meaning-submit" class="btn btn-primary" type="button">${meaningNeedsCorrection ? "Gõ đúng để tiếp →" : "Kiểm tra"}</button>
                </div>
                ${
                  meaningLastResult
                    ? `
                  <div class="feedback-box ${meaningLastResult.ok ? "is-ok" : "is-err"}">
                    <strong>${meaningLastResult.ok ? `✓ Câu trước (${escapeHtml(meaningLastResult.promptLabel || "")}): Chuẩn xác!` : "✗ Chưa đúng — Đang khóa tại từ này (sẽ lặp lại ở cuối hàng đợi)"}</strong>
                    ${
                      !meaningLastResult.ok && meaningLastResult.userInput
                        ? `<div class="diag-row"><strong>Bạn gõ:</strong> <span class="jp diag-bad">${escapeHtml(meaningLastResult.userInput)}</span></div>`
                        : ""
                    }
                    ${
                      !meaningLastResult.ok && meaningLastResult.whyWrong
                        ? `<div class="diag-reason">${escapeHtml(meaningLastResult.whyWrong)}</div>`
                        : ""
                    }
                    <div class="feedback-ans jp">${meaningLastResult.display}${meaningLastResult.hanViet ? ` <span class="fc-hv-pill" style="margin-left:4px">${escapeHtml(meaningLastResult.hanViet)}</span>` : ""}</div>
                    ${
                      meaningNeedsCorrection
                        ? `<div style="margin-top:8px"><button id="ca1-meaning-requeue-btn" class="btn btn-sm" type="button">Đã hiểu · Đẩy xuống cuối →</button></div>`
                        : ""
                    }
                  </div>
                `
                    : ""
                }
              `
                  : `
                <div class="feedback-box is-ok" style="margin-top:0">
                  <strong>Hoàn thành ${meaningTotal}/${meaningTotal} từ vựng chủ động!</strong>
                  <p style="margin:6px 0 10px">Hãy chuyển sang Tab "Bước 2 · Đọc Âm" ngay phía trên để kiểm tra 36 thẻ Kanji → Hiragana.</p>
                  <button id="ca1-meaning-reset" class="btn btn-sm" type="button">Ôn lại từ đầu</button>
                </div>
              `
              }
            `
                : `
              <div class="section-head">
                <h2 class="section-title">Kiểm Tra Gõ Hiragana Thuần</h2>
                <span class="tag ${readingDone === readingTotal ? "tag-ok" : "tag-solid"} mono">${readingDone}/${readingTotal}</span>
              </div>
              ${
                currentReading
                  ? `
                <div style="display:flex;justify-content:space-between;align-items:center">
                  <span class="tag mono">Còn ${readingQueue.length} thẻ</span>
                  <span class="tag">Cấm đổi sang Kanji</span>
                </div>
                <div class="drill-prompt jp" style="font-size:30px;margin-top:10px">${escapeHtml(currentReading.prompt)}</div>
                <p class="drill-hint" style="margin-bottom:${currentReading.hanViet ? "4px" : "12px"}">Nghĩa: ${escapeHtml(currentReading.hint)}</p>
                ${currentReading.hanViet ? `<p class="drill-hint" style="margin-top:0">Hán Việt: <strong style="color:var(--warn)">${escapeHtml(currentReading.hanViet)}</strong></p>` : ""}
                <div class="input-row">
                  <input id="ca1-reading-input" class="text-input ${readingNeedsCorrection ? "is-correction-input" : ""}" type="text" placeholder="${readingNeedsCorrection ? "Gõ lại đúng Hiragana rồi nhấn Enter..." : "Gõ Hiragana thuần (vd: よにん)..."}" autocomplete="off" />
                  <button id="ca1-reading-submit" class="btn btn-primary" type="button">${readingNeedsCorrection ? "Gõ đúng để tiếp →" : "Kiểm tra"}</button>
                </div>
                ${
                  readingLastResult
                    ? `
                  <div class="feedback-box ${readingLastResult.status}">
                    <strong>${readingLastResult.title}</strong>
                    ${
                      readingLastResult.status === "is-err" && readingLastResult.userInput
                        ? `<div class="diag-row"><strong>Bạn gõ:</strong> <span class="jp diag-bad">${escapeHtml(readingLastResult.userInput)}</span></div>`
                        : ""
                    }
                    ${
                      readingLastResult.answer
                        ? `<div class="feedback-ans jp">${readingLastResult.prompt} → ${readingLastResult.answer}</div>`
                        : ""
                    }
                    <div>${escapeHtml(readingLastResult.explain)}</div>
                    ${
                      readingNeedsCorrection
                        ? `<div style="margin-top:8px"><button id="ca1-reading-requeue-btn" class="btn btn-sm" type="button">Đã hiểu · Đẩy xuống cuối →</button></div>`
                        : ""
                    }
                  </div>
                `
                    : ""
                }
              `
                  : `
                <div class="feedback-box is-ok" style="margin-top:0">
                  <strong>Đã xóa mù ${readingTotal}/${readingTotal} âm đọc Ngày ${String(currentDayNum).padStart(2, "0")}!</strong>
                  <p style="margin:6px 0 10px">Bạn đã đọc chuẩn toàn bộ thẻ đọc âm của ngày hôm nay.</p>
                  <button id="ca1-reading-reset" class="btn btn-sm" type="button">Kiểm tra lại từ đầu</button>
                </div>
              `
              }
            `
            }
          </div>

          <div class="panel">
            <div class="section-head">
              <h2 class="section-title">
                ${quizMode === "meaning" ? `Trạng Thái ${meaningTotal} Từ Nhớ Nghĩa` : `Trạng Thái ${readingTotal} Thẻ Đọc Âm`}
              </h2>
            </div>
            <div class="status-grid">
              ${
                quizMode === "meaning"
                  ? v.meaningRecallQuiz
                      .map((q) => {
                        const done = state.vocab.meaningMastered.includes(q.id);
                        const cur = currentMeaning && currentMeaning.id === q.id;
                        return `<span class="status-pill ${done ? "is-done" : ""} ${cur ? "is-current" : ""}">${done ? "✓ " : ""}${escapeHtml(q.viPrompt)}</span>`;
                      })
                      .join("")
                  : v.readingQuiz
                      .map((q) => {
                        const done = state.vocab.readingMastered.includes(q.id);
                        const cur = currentReading && currentReading.id === q.id;
                        return `<span class="status-pill jp ${done ? "is-done" : ""} ${cur ? "is-current" : ""}">${done ? "✓ " : ""}${escapeHtml(q.prompt)}</span>`;
                      })
                      .join("")
              }
            </div>
          </div>

          <div class="pane-footer-nav">
            <span class="mono" style="font-size:11.5px;color:var(--text-faint)">Ca 1 / 4 · Từ vựng</span>
            <button class="btn btn-primary js-goto-ca" data-ca="2" type="button">Sang Ca 2 · Ngữ pháp (90p) →</button>
          </div>
        </aside>
      </div>
    `;

    bindAudioBars(root);

    root.querySelectorAll(".js-vocab-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.vocab.activeTab = btn.dataset.vtab;
        persistState();
        renderCurrentCa();
      });
    });

    root.querySelectorAll(".js-vocab-group").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.vocab.activeGroup = btn.dataset.gid;
        const firstInG = v.vocabDeck.find((c) => c.group === btn.dataset.gid);
        if (firstInG) state.vocab.activeCardId = firstInG.id;
        state.vocab.meaningRevealed = false;
        persistState();
        renderCurrentCa();
      });
    });

    root.querySelectorAll(".js-pick-fc").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.vocab.activeCardId = btn.dataset.cid;
        state.vocab.meaningRevealed = false;
        persistState();
        renderCurrentCa();
        const picked = v.vocabDeck.find((c) => c.id === btn.dataset.cid);
        if (picked) speakJapanese(picked.reading);
      });
    });

    root.querySelectorAll(".js-step-fc").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextIdx = cardIdx + Number(btn.dataset.dir);
        if (nextIdx >= 0 && nextIdx < groupCards.length) {
          const nextCard = groupCards[nextIdx];
          state.vocab.activeCardId = nextCard.id;
          state.vocab.meaningRevealed = false;
          persistState();
          renderCurrentCa();
          speakJapanese(nextCard.reading);
        }
      });
    });

    root.querySelector(".js-toggle-blind-fc")?.addEventListener("click", () => {
      state.vocab.blindMeaning = !state.vocab.blindMeaning;
      state.vocab.meaningRevealed = false;
      persistState();
      renderCurrentCa();
    });

    root.querySelector(".js-reveal-fc-meaning")?.addEventListener("click", () => {
      state.vocab.meaningRevealed = true;
      renderCurrentCa();
    });

    root.querySelector(".js-mark-fc-studied")?.addEventListener("click", () => {
      const currentId = state.vocab.activeCardId || card.id;
      const idx = state.vocab.studiedIds.indexOf(currentId);
      let nextToSpeak = null;
      if (idx >= 0) {
        state.vocab.studiedIds.splice(idx, 1);
      } else {
        state.vocab.studiedIds.push(currentId);
        recordAttemptResult(true);
        const studiedNow = new Set(state.vocab.studiedIds);
        const curPos = groupCards.findIndex((c) => c.id === currentId);
        const startPos = curPos >= 0 ? curPos : cardIdx;
        nextToSpeak =
          groupCards.slice(startPos + 1).find((c) => c.id !== currentId && !studiedNow.has(c.id)) ||
          groupCards.slice(0, startPos).find((c) => c.id !== currentId && !studiedNow.has(c.id)) ||
          v.vocabDeck.find((c) => c.id !== currentId && !studiedNow.has(c.id)) ||
          null;
        if (nextToSpeak) {
          state.vocab.activeGroup = nextToSpeak.group;
          state.vocab.activeCardId = nextToSpeak.id;
          state.vocab.meaningRevealed = false;
        }
      }
      persistState();
      renderCurrentCa();
      if (nextToSpeak) {
        const renderedReading =
          root.querySelector(".fc-reading-pill")?.textContent.trim() || nextToSpeak.reading;
        speakJapanese(renderedReading);
      }
    });

    const searchInput = document.getElementById("vocab-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.vocab.searchQuery = e.target.value;
        const pos = e.target.selectionStart;
        renderCurrentCa();
        const fresh = document.getElementById("vocab-search-input");
        if (fresh) {
          fresh.focus();
          fresh.setSelectionRange(pos, pos);
        }
      });
    }

    root.querySelectorAll(".js-quiz-mode").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.vocab.quizMode = btn.dataset.mode;
        meaningNeedsCorrection = false;
        readingNeedsCorrection = false;
        persistState();
        requestFocus(btn.dataset.mode === "reading" ? "#ca1-reading-input" : "#ca1-meaning-input");
        renderCurrentCa();
      });
    });

    // Meaning Recall Quiz Handlers
    const mInput = document.getElementById("ca1-meaning-input");
    const mSubmit = document.getElementById("ca1-meaning-submit");
    const handleMeaning = () => {
      if (!currentMeaning || !mInput) return;
      const raw = mInput.value.trim();
      if (!normalizeJp(raw)) return;
      const ok = matchesAcceptedList(raw, currentMeaning.accepted);

      if (meaningNeedsCorrection) {
        if (ok) {
          const id = meaningQueue.shift();
          if (id) meaningQueue.push(id);
          meaningNeedsCorrection = false;
          meaningLastResult = null;
          speakJapanese(currentMeaning.reading);
        } else if (meaningLastResult) {
          meaningLastResult.userInput = raw;
          meaningLastResult.whyWrong =
            "Hãy nhìn đáp án đúng ngay bên dưới và gõ lại chính xác 1 lần trước khi sang từ mới.";
        }
        requestFocus("#ca1-meaning-input");
        renderCurrentCa();
        return;
      }

      recordResponseTime("ca1Meaning", currentMeaning.id, promptShownAt.ca1m);
      if (ok) {
        meaningLastResult = {
          ok: true,
          promptLabel: currentMeaning.viPrompt,
          display: currentMeaning.display,
          hanViet: currentMeaning.hanViet || "",
        };
        meaningQueue.shift();
        if (!state.vocab.meaningMastered.includes(currentMeaning.id)) {
          state.vocab.meaningMastered.push(currentMeaning.id);
        }
        speakJapanese(currentMeaning.reading);
      } else {
        logWrongAttempt("ca1Meaning", currentMeaning.id, raw);
        meaningNeedsCorrection = true;
        meaningLastResult = {
          ok: false,
          promptLabel: currentMeaning.viPrompt,
          userInput: raw,
          whyWrong: "Hãy gõ lại đáp án đúng 1 lần vào ô trên để khóa trí nhớ cơ tay (hoặc bấm 'Đẩy xuống cuối →').",
          display: currentMeaning.display,
          hanViet: currentMeaning.hanViet || "",
        };
        speakJapanese(currentMeaning.reading);
      }
      recordAttemptResult(ok);
      persistState();
      updateHeaderProgress();
      requestFocus("#ca1-meaning-input");
      renderCurrentCa();
    };
    mSubmit?.addEventListener("click", handleMeaning);
    document.getElementById("ca1-meaning-requeue-btn")?.addEventListener("click", () => {
      if (!currentMeaning) return;
      const id = meaningQueue.shift();
      if (id) meaningQueue.push(id);
      meaningNeedsCorrection = false;
      meaningLastResult = null;
      requestFocus("#ca1-meaning-input");
      renderCurrentCa();
    });
    if (mInput) {
      mInput.addEventListener("keydown", (e) => {
        if (e.isComposing || e.keyCode === 229) return;
        if (e.key === "Enter") {
          e.preventDefault();
          handleMeaning();
        }
      });
      if (meaningLastResult) mInput.focus();
    }
    document.getElementById("ca1-meaning-reset")?.addEventListener("click", () => {
      state.vocab.meaningMastered = [];
      meaningLastResult = null;
      meaningNeedsCorrection = false;
      rebuildQueues();
      persistState();
      updateHeaderProgress();
      requestFocus("#ca1-meaning-input");
      renderCurrentCa();
    });

    // Reading Quiz Handlers
    const rInput = document.getElementById("ca1-reading-input");
    const rSubmit = document.getElementById("ca1-reading-submit");
    const handleReading = () => {
      if (!currentReading || !rInput) return;
      const raw = rInput.value.trim();
      if (!raw) return;
      if (hasKanji(raw)) {
        readingLastResult = {
          status: "is-warn",
          title: "Bạn đang nhập chữ Kanji!",
          answer: "",
          explain: "Hãy gõ bằng Hiragana thuần (không bấm Space đổi Kanji) để kiểm tra chính xác trường âm và xúc âm!",
        };
        requestFocus("#ca1-reading-input");
        renderCurrentCa();
        return;
      }
      const norm = normalizeJp(raw);
      const valid = [currentReading.answer, ...(currentReading.alts || [])].map(normalizeJp);
      const ok = valid.includes(norm);

      if (readingNeedsCorrection) {
        if (ok) {
          const id = readingQueue.shift();
          if (id) readingQueue.push(id);
          readingNeedsCorrection = false;
          readingLastResult = null;
          speakJapanese(currentReading.answer);
        } else if (readingLastResult) {
          readingLastResult.userInput = raw;
          readingLastResult.explain =
            "Hãy nhìn âm Hiragana đúng ngay bên dưới và gõ lại chính xác 1 lần trước khi sang thẻ mới.";
        }
        requestFocus("#ca1-reading-input");
        renderCurrentCa();
        return;
      }

      recordResponseTime("ca1Reading", currentReading.id, promptShownAt.ca1r);
      if (ok) {
        readingLastResult = {
          status: "is-ok",
          title: `✓ Câu trước (${currentReading.prompt}): Chính xác!`,
          prompt: currentReading.prompt,
          answer: currentReading.answer,
          explain: currentReading.explain,
        };
        readingQueue.shift();
        if (!state.vocab.readingMastered.includes(currentReading.id)) {
          state.vocab.readingMastered.push(currentReading.id);
        }
        speakJapanese(currentReading.answer);
      } else {
        logWrongAttempt("ca1Reading", currentReading.id, raw);
        readingNeedsCorrection = true;
        readingLastResult = {
          status: "is-err",
          title: "✗ Chưa đúng âm đọc — Đang khóa tại thẻ này (sẽ lặp lại ở cuối hàng đợi)",
          userInput: raw,
          prompt: currentReading.prompt,
          answer: currentReading.answer,
          explain: `${currentReading.explain} Hãy gõ lại đúng 1 lần để mở khóa (hoặc bấm 'Đẩy xuống cuối →').`,
        };
        speakJapanese(currentReading.answer);
      }
      recordAttemptResult(ok);
      persistState();
      updateHeaderProgress();
      requestFocus("#ca1-reading-input");
      renderCurrentCa();
    };
    rSubmit?.addEventListener("click", handleReading);
    document.getElementById("ca1-reading-requeue-btn")?.addEventListener("click", () => {
      if (!currentReading) return;
      const id = readingQueue.shift();
      if (id) readingQueue.push(id);
      readingNeedsCorrection = false;
      readingLastResult = null;
      requestFocus("#ca1-reading-input");
      renderCurrentCa();
    });
    if (rInput) {
      rInput.addEventListener("keydown", (e) => {
        if (e.isComposing || e.keyCode === 229) return;
        if (e.key === "Enter") {
          e.preventDefault();
          handleReading();
        }
      });
      if (readingLastResult) rInput.focus();
    }
    document.getElementById("ca1-reading-reset")?.addEventListener("click", () => {
      state.vocab.readingMastered = [];
      readingLastResult = null;
      readingNeedsCorrection = false;
      rebuildQueues();
      persistState();
      updateHeaderProgress();
      requestFocus("#ca1-reading-input");
      renderCurrentCa();
    });
    promptShownAt.ca1m = Date.now();
    promptShownAt.ca1r = Date.now();
  }

  /* ------------------------------------------------------------------------
     CA 2 — 90p · Grammar & Conjugation
     ------------------------------------------------------------------------ */
  function diagnoseGrammarMistake(userRaw, drill) {
    if (/hiragana thuần/i.test((drill && drill.target) || "") && !isPureHiragana(userRaw)) {
      return "Bài này kiểm tra âm đọc. Hãy gõ bằng Hiragana, không đổi sang Kanji hoặc Katakana.";
    }
    const u = normalizeJp(userRaw);
    const ansList = (drill.accepted || []).map((a) => normalizeJp(a));
    const expectsChange = ansList.some((a) => a.includes("なります") || a.includes("なりました"));
    const expectsChangePast = ansList.some((a) => a.includes("なりました"));
    const expectsChangePres = ansList.some((a) => a.includes("なります"));
    const expectsStaticPast = ansList.some((a) => a.endsWith("でした") || a.endsWith("でしたが") || a.endsWith("かったです") || a.endsWith("ました"));

    // 1. Irregular いい
    if (ansList.some((a) => a.includes("よく")) && (u.includes("いくなり") || u.includes("いいに") || u.includes("いいく"))) {
      return "Ngoại lệ của「いい」: phải đổi gốc thành「よ」rồi mới thêm「く」→「よくなります」(tuyệt đối KHÔNG dùng いく / いいく / いいに).";
    }
    // 2. Used static past (でした / かったです) instead of change-of-state (〜く/になります / なりました)
    if (expectsChange && (u.includes("でした") || u.includes("かったです"))) {
      const targetForm = expectsChangePast
        ? "「〜くなりました」hoặc「〜なりました」(đã trở nên)"
        : "「〜くなります」hoặc「〜なります」(trở nên — hiện tại)";
      return `Sai mẫu! Bạn đang dùng quá khứ TRẠNG THÁI TĨNH (でした / かったです = 'đã từng...'). Đề đang hỏi BIẾN ĐỔI → phải dùng ${targetForm}!`;
    }
    // 3. Used change-of-state (〜なりました / 〜なります) instead of static past (でした / かったです)
    if (expectsStaticPast && !expectsChange && (u.includes("なります") || u.includes("なりました"))) {
      return "Sai mẫu! Bạn đang dùng「〜なります / なりました」(TRỞ NÊN...). Đề chỉ hỏi TRẠNG THÁI TĨNH trong quá khứ ('đã nóng / đã nắng / đã vất vả') → dùng「〜かったです」(tính từ い) hoặc「〜でした」(tính từ な / Danh từ).";
    }
    // 4. Present vs Past mismatch on 〜なる
    if (expectsChangePast && u.includes("なります")) {
      return "Lệch thì! Đề hỏi 'ĐÃ trở nên' (quá khứ) nhưng bạn gõ hiện tại「なります」→ đổi đuôi thành「なりました」.";
    }
    if (expectsChangePres && u.includes("なりました")) {
      return "Lệch thì! Đề hỏi hiện tại/tương lai ('trở nên / sẽ trở nên') nhưng bạn gõ quá khứ「なりました」→ đổi đuôi thành「なります」.";
    }
    // 5. Forgot to drop い before く / かった
    if (/(あつい|さむい|すずしい|あたたかい|つよい|みじかい|すごい)(くなる|くなり|かった|に)/.test(u)) {
      return "Sai chia tính từ い! BẮT BUỘC bỏ chữ「い」cuối cùng trước khi thêm「く」hoặc「かった」(vd: 寒い → 寒くなります / 寒かったです).";
    }
    // 6. Used に instead of く on い-Adj (or く instead of に on な-Adj / N)
    if (ansList.some((a) => a.includes("くなります") || a.includes("くなりました")) && u.includes("にな")) {
      return "Sai loại từ! Đây là TÍNH TỪ い nên phải bỏ い thêm「く + なる」, KHÔNG dùng「に + なる」(に chỉ dùng cho な-Adj & Danh từ).";
    }
    if (ansList.some((a) => a.includes("になります") || a.includes("になりました")) && u.includes("くな")) {
      return "Sai loại từ! Đây là TÍNH TỪ な hoặc DANH TỪ nên phải dùng「に + なる」, KHÔNG dùng「く + なる」(く chỉ dùng cho い-Adj).";
    }
    // 6b. Confused もう V-ましたか affirmative with experience あります (must run before generic Rule 7 past-tense check)
    const expectsExp = ansList.some((a) => a.includes("ことがあり") || a.includes("ことあり") || a.includes("ことはあり") || a.includes("ことない"));
    if (!expectsExp && ansList.some((a) => a.includes("もういきました") || a.includes("もう行きました")) && u.includes("あります")) {
      return "Nhầm sang mẫu trải nghiệm! Câu hỏi「もう行きましたか？」hỏi trực tiếp động từ 行く (không có こと), nên đáp khẳng định phải lặp lại động từ「はい、（もう）行きました」, KHÔNG dùng「はい、あります」!";
    }
    // 7. Static past: forgot past tense
    if (expectsStaticPast && (u.endsWith("です") || u.endsWith("ますが") || u.endsWith("ます") || u.endsWith("ですが"))) {
      return "Lệch thì! Đề hỏi QUÁ KHỨ (có dấu hiệu 'đã' / 'hôm qua' / 'どうでしたか？') nhưng bạn đang gõ HIỆN TẠI (です / ます) → đổi sang かったです / でした / ました.";
    }
    // 8. Particle traps from Day 01
    if (ansList.includes("で") && u === "の") {
      return "Lỗi Ngày 01!「の」là sở hữu ('của'), còn nơi diễn ra hành động học/làm phải dùng「で」.";
    }
    if (ansList.includes("について") && u === "の") {
      return "Lỗi Ngày 01! Đứng trước động từ「質問する / 報告する」phải dùng「について」(về), KHÔNG dùng「の」.";
    }
    if ((ansList.includes("せんぱい") || ansList.includes("先輩")) && u.includes("は")) {
      return "Lỗi Ngày 01! Khi gọi trực tiếp người nghe để báo cáo, TUYỆT ĐỐI không gắn「は」— chỉ dùng「先輩、」.";
    }
    if (ansList.includes("しんにゅうしゃいんのけんしゅう") && u.includes("けんしゅうのしんにゅう")) {
      return "Ngược trật tự AのB! Trong tiếng Nhật, danh từ CHÍNH (đào tạo = 研修) phải đứng SAU「の」→「新入社員の研修」.";
    }
    if (ansList.includes("して") && u.includes("から")) {
      return "Lỗi Ngày 01! Việc học tiếng Nhật ĐANG kéo dài chưa kết thúc → BỎ「から」, chỉ dùng「勉強して、1年になります」.";
    }
    if (ansList.includes("はれるでしょう") && u.includes("はれます")) {
      return "Sai dạng trước「でしょう」! Phải dùng thể từ điển (thể thường)「晴れる + でしょう」, KHÔNG dùng thể ます.";
    }
    // 9. Day 03 contrast, capability, and street-direction diagnostics
    if (ansList.some((a) => a.includes("くて")) && /(あつい|さむい|おおい|すくない|とおい|ひろい|ふるい|やすい)で/.test(u)) {
      return "Sai nối tính từ い! BẮT BUỘC bỏ「い」rồi thêm「くて」(không dùng で cho tính từ い).";
    }
    if (ansList.some((a) => a.endsWith("で")) && /(にぎやか|しずか|べんり|ふべん|ゆうめい|とかい|いなか)くて/.test(u)) {
      return "Sai loại từ! Tính từ な và Danh từ nối thuận bằng「で」, KHÔNG dùng「くて」.";
    }
    if (ansList.some((a) => a.includes("よくて")) && (u.includes("いいくて") || u.includes("いいで"))) {
      return "Ngoại lệ của「いい」: khi nối thuận phải đổi thành「よくて」(CẤM いいくて / いいで).";
    }
    if (ansList.some((a) => a.includes("けど")) && /(い|しい|よい|ない)だけど/.test(u)) {
      return "Sai nối「けど」! Sau tính từ い gắn thẳng「いけど」, TUYỆT ĐỐI không chèn「だ」.";
    }
    if (ansList.some((a) => a.includes("だけど")) && /(不便|ふべん|静か|しずか|便利|べんり|都会|とかい|田舎|いなか|有名|ゆうめい)けど/.test(u)) {
      return "Sai nối「けど」! Sau tính từ な và Danh từ bắt buộc phải có「だ」→「〜だけど」.";
    }
    if (u.includes("ますことができます")) {
      return "Sai dạng trước「ことができます」! Phải dùng động từ thể từ điển (V-る) + ことができます, không dùng thể ます.";
    }
    if (ansList.includes("を") && (u === "に" || u === "で") && (drill.prompt || "").match(/曲が|渡/)) {
      return "Sai trợ từ chỉ đường! Điểm mốc rẽ/băng qua (角・信号・橋・道) đi với「を」(vd: 角を右に曲がる / 橋を渡る).";
    }
    // 10. Day 04 appointment, experience (V-たことがある), and verb conjugation diagnostics
    if (expectsExp && (u.endsWith("ました") || u.endsWith("ませんでした"))) {
      return "Sai bản chất ngữ pháp!「〜ました / ませんでした」chỉ là quá khứ đơn (hôm qua/lúc nãy đã làm). Để nói 'TRONG ĐỜI ĐÃ/CHƯA TỪNG', bắt buộc danh từ hóa bằng「V-た + こと + が + あります / ありません」!";
    }
    if (expectsExp && !u.includes("こと") && !u.includes("事") && (u.includes("あります") || u.includes("ありません") || u.includes("ないです"))) {
      return "「はい、あります / いいえ、ありません」chỉ dùng khi ĐÁP NGẮN cho câu hỏi có sẵn. Ở đề Tự kể này, bạn phải tự chia động từ sang thể た +「ことがあります / ことがありません」!";
    }
    if (ansList.some((a) => a.includes("まだ")) && (u.includes("ませんでした") || u.includes("ていません"))) {
      return "Câu hỏi「もう V-ましたか？」khi trả lời CHƯA làm phải dùng「いいえ、まだです」(không dùng ませんでした).";
    }
    if (ansList.some((a) => a.includes("ことがあり") || a.includes("ことあり")) && (u.includes("ることがあり") || u.includes("ますことがあり") || u.includes("いくことがあり") || u.includes("いきますことがあり"))) {
      return "Mẫu trải nghiệm trong đời phải chia động từ sang THỂ た + ことがあります (vd: 行ったことがあります), không dùng V-る hay V-ます.";
    }
    if (ansList.some((a) => a.startsWith("のまえ") || a.startsWith("のあと") || a.startsWith("の前") || a.startsWith("の後")) && !u.includes("の") && (u.includes("まえ") || u.includes("前") || u.includes("あと") || u.includes("後"))) {
      return "Thiếu trợ từ「の」! Đứng sau DANH TỪ (打ち合わせ・食事・買い物) bắt buộc phải có「の」→「N + の前に / N + のあとで」(chỉ sau động từ V-る/V-た mới không có の).";
    }
    if (u.includes("行いた") || u.includes("いいた")) {
      return "Ngoại lệ Nhóm 1: 行く chia thể て/た là「行って / 行った」(KHÔNG phải 行いて / 行いた)!";
    }
    if (ansList.includes("きた") && u.includes("くた")) {
      return "Bất quy tắc Nhóm 3: 来る (くる) chia thể て/た biến âm thành「きて / きた」, không đọc くた!";
    }
    if (ansList.some((a) => a.endsWith("いだ") || a.endsWith("んだ")) && (u.endsWith("いた") || u.endsWith("った") || u.endsWith("んた"))) {
      return "Thiếu biến âm đục (ten-ten)! Động từ đuôi ぐ → いだ (泳いだ), đuôi む・ぶ・ぬ → んだ (遊んだ)!";
    }
    if (u.includes("ますに行き")) {
      return "Mẫu đi để làm V: bỏ「ます」+ に行きませんか (vd: 食べに行きませんか).";
    }
    // 10b. Day 05/06 V-てみたい vs V-たみたい & Adj-そう appearance diagnostics
    if (ansList.some((a) => a.includes("てみたい")) && u.includes("たみたい")) {
      return "Nhầm「て」với「た」! Muốn THỬ làm gì phải dùng thể て「V-て + みたい」(参加してみたい); còn「V-た + みたい」nghĩa là 'hình như đã làm rồi'!";
    }
    if (
      ansList.some((a) => a.includes("そうです") || a.includes("そうな")) &&
      (/(おいしい|からい|あまい|にがい|むずかしい|やさしい|うすい|こい)そう/.test(u) ||
        /(かんたん|たいへん|げんき)なそう/.test(u) ||
        u.includes("いそうです") ||
        u.includes("いいそうです"))
    ) {
      return "Mẫu nhận xét vẻ bề ngoài「〜そうです / 〜そうなN」: Tính từ い phải BỎ い (おいしそう・辛そうな), Tính từ な phải BỎ な (簡単そう), riêng いい đổi thành「よさそう」! (Giữ nguyên い thành おいしいそうです sẽ đổi nghĩa thành 'Nghe đồn là ngon').";
    }
    // 10c. Day 06/07 te-form adjective っくて, しょうです, Group 1 う→わない, ますそう
    if (/(苦|にが|甘|あま|辛|から|薄|うす|濃|こ|悪|わる|早|はや|遅|おそ)っくて/.test(u)) {
      return "Tính từ い bỏ「い」rồi gắn thẳng「くて」(vd: 苦くて / 甘くて), KHÔNG thêm xúc âm「っ」!";
    }
    if (ansList.some((a) => a.includes("そうです") || a.includes("そう")) && u.includes("しょうです")) {
      return "Sai âm! Mẫu vẻ ngoài/dự đoán là「そうです」(そ), không phải「しょうです」.";
    }
    if (/(買|か|使|つか|言|い|思|おも|払|はら|手伝|てつだ|吸|す)あな/.test(u)) {
      return "Động từ Nhóm 1 tận cùng bằng「う」khi sang thể ない phải đổi「う → わ」(買わない・使わない・言わない), KHÔNG đổi sang「あ」!";
    }
    if (u.includes("ますそう")) {
      return "Dự đoán với động từ phải BỎ「ます」rồi mới gắn「そうです」(vd: 終わりそうです / かかりそうです)!";
    }
    // 11. Te-form / Ta-form rule hints
    if ((drill.kind || "").includes("THỂ た")) {
      return "Kiểm tra quy tắc chia thể た ở Bảng 4: (う/つ/る → った) · (む/ぶ/ぬ → んだ) · (く → いた, riêng 行く → 行った) · (ぐ → いだ) · (す → した) · (Nhóm 2 bỏ る + た).";
    }
    if ((drill.kind || "").includes("THỂ て")) {
      return "Kiểm tra lại quy tắc chia thể て Nhóm 1 ở Bảng 5: (う/つ/る → って) · (む/ぶ/ぬ → んで) · (く → いて).";
    }
    return "Chưa khớp đáp án chuẩn — so từng ký tự giữa câu bạn gõ và đáp án đúng bên dưới, rồi xem phần 'Cách chia'.";
  }

  function renderCa2Grammar(root) {
    const g = DATA.grammarSession;
    const sub = state.grammar.subTab || "all";
    const masteredCount = state.grammar.drillMastered.length;
    const totalDrills = g.verbDrills.length;
    const currentDrill = grammarQueue.length
      ? g.verbDrills.find((d) => d.id === grammarQueue[0])
      : null;
    const poDone = g.personalOutputs.filter((po) =>
      isPersonalSentenceValid(state.grammar.personalOutputs[po.id], po)
    ).length;

    const showSpine = sub === "all" || sub === "spine";
    const showParticles = sub === "all" || sub === "particles";
    const showVerbs = sub === "all" || sub === "verbs";

    root.innerHTML = `
      <div class="split-shell split-ca1">
        <div class="pane-main" data-watermark="技練">
          <div class="pane-header">
            <div>
              <div class="ep-badge">GYM #${String(currentDayNum).padStart(2, "0")} // わざマシン · TM DOJO</div>
              <p class="eyebrow">${g.eyebrow}</p>
              <h1 class="pane-title">${g.title}</h1>
              <p class="pane-subtitle">${g.subtitle}</p>
            </div>
            <span class="tag tag-solid">${masteredCount + poDone}/${totalDrills + g.personalOutputs.length} mục</span>
          </div>

          <div class="subtab-bar">
            <button class="subtab-btn ${sub === "all" ? "is-active" : ""} js-ca2-sub" data-sub="all" type="button">Tất cả</button>
            <button class="subtab-btn ${sub === "spine" ? "is-active" : ""} js-ca2-sub" data-sub="spine" type="button">Khung câu &amp; Lỗi test</button>
            <button class="subtab-btn ${sub === "particles" ? "is-active" : ""} js-ca2-sub" data-sub="particles" type="button">Trợ từ &amp; Cấu trúc</button>
            <button class="subtab-btn ${sub === "verbs" ? "is-active" : ""} js-ca2-sub" data-sub="verbs" type="button">Công thức &amp; Mẫu lõi</button>
          </div>

          ${
            showSpine
              ? `
            <section class="section-block">
              <div class="section-head">
                <h2 class="section-title">${escapeHtml(g.spineTitle || "1. Khung Xương Câu Vàng (5 Vị Trí Cố Định)")}</h2>
                <span class="tag">Động từ luôn chốt cuối câu</span>
              </div>
              <div class="spine-grid">
                ${(g.spineNodes || [])
                  .map(
                    (n, idx) => `
                  <div class="spine-cell ${n.anchor ? "is-anchor" : ""}">
                    <span class="spine-idx mono">0${idx + 1}</span>
                    <div class="spine-label">
                      <span>${n.label}</span>
                      <span class="spine-particle jp">${n.particle}</span>
                    </div>
                    <div class="spine-ex jp">${n.example}</div>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </section>

            <section class="section-block">
              <div class="section-head">
                <h2 class="section-title">${escapeHtml(g.autopsiesTitle || g.autopsyTitle || `2. Giải Phẫu ${g.autopsies.length} Lỗi Thực Tế Từ Bài Test`)}</h2>
                <span class="tag tag-danger">Sửa tận gốc</span>
              </div>
              <div class="autopsy-table">
                ${g.autopsies
                  .map(
                    (a) => `
                  <div class="autopsy-entry">
                    <div class="autopsy-cols">
                      <div class="autopsy-col-bad">
                        <span class="autopsy-kicker">Câu test vừa làm</span>
                        <div class="autopsy-jp jp">${escapeHtml(a.bad)}</div>
                      </div>
                      <div class="autopsy-col-good">
                        <div class="autopsy-kicker">
                          <span>Câu chuẩn dùng thật</span>
                          <button class="btn btn-sm btn-ghost js-speak" data-text="${escapeHtml(a.goodPlain)}" type="button">Nghe</button>
                        </div>
                        <div class="autopsy-jp jp">${a.good}</div>
                      </div>
                    </div>
                    <p class="autopsy-why">${a.explain}</p>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </section>
          `
              : ""
          }

          ${
            showParticles
              ? `
            <section class="section-block">
              <div class="section-head">
                <h2 class="section-title">${escapeHtml(g.particlesTitle || `3. ${g.particles.length} Trợ Từ Xương Sống (N5–N4)`)}</h2>
              </div>
              <table class="data-table">
                <thead>
                  <tr><th>Trợ từ</th><th>Chức năng</th><th>Ví dụ chuẩn</th></tr>
                </thead>
                <tbody>
                  ${g.particles
                    .map(
                      (pt) => `
                    <tr>
                      <td class="jp" style="font-weight:700;white-space:nowrap">${pt.p}</td>
                      <td>${pt.role}</td>
                      <td class="jp">${pt.ex}</td>
                    </tr>
                  `
                    )
                    .join("")}
                </tbody>
              </table>
            </section>

            <section class="section-block">
              <div class="section-head">
                <h2 class="section-title">${escapeHtml(g.adjTableTitle || "4. Chia Tính Từ い / な & Danh Từ (Hiện tại · Phủ định · Quá khứ)")}</h2>
              </div>
              ${
                Array.isArray(g.contrastGuide) && g.contrastGuide.length
                  ? `
                <div class="contrast-grid">
                  ${g.contrastGuide
                    .map(
                      (cg, idx) => `
                    <div class="contrast-card ${idx === 1 ? "is-change" : "is-static"}">
                      <div class="contrast-badge">${escapeHtml(cg.badge)}</div>
                      <div class="contrast-formula">${renderMixedJpText(cg.formula)}</div>
                      <p class="contrast-when">${escapeHtml(cg.when)}</p>
                      <ul class="contrast-examples">
                        ${cg.examples.map((ex) => `<li>${renderMixedJpText(ex)}</li>`).join("")}
                      </ul>
                    </div>
                  `
                    )
                    .join("")}
                </div>
              `
                  : ""
              }
              <table class="data-table">
                <thead>
                  <tr><th>Loại</th><th>Hiện tại</th><th>Quá khứ</th><th>Quy tắc</th></tr>
                </thead>
                <tbody>
                  ${g.adjTable
                    .map(
                      (ad) => `
                    <tr>
                      <td style="font-weight:600">${ad.type}</td>
                      <td class="jp">${ad.present}</td>
                      <td class="jp">${ad.past}</td>
                      <td>${ad.note}</td>
                    </tr>
                  `
                    )
                    .join("")}
                </tbody>
              </table>
            </section>
          `
              : ""
          }

          ${
            showVerbs
              ? `
            <section class="section-block">
              <div class="section-head">
                <h2 class="section-title">${escapeHtml(g.verbGroupsTitle || "5. Chia 3 Nhóm Động Từ Sang Thể て & 5 Mẫu Lõi")}</h2>
              </div>
              <table class="data-table">
                <thead>
                  <tr><th>Nhóm</th><th>Quy tắc nhận diện</th><th>Ví dụ đọc to</th></tr>
                </thead>
                <tbody>
                  ${g.verbGroups
                    .map(
                      (vg) => `
                    <tr>
                      <td style="font-weight:600;white-space:nowrap">${vg.group}</td>
                      <td>${vg.rule}</td>
                      <td class="jp">${vg.examples.join(" · ")}</td>
                    </tr>
                  `
                    )
                    .join("")}
                </tbody>
              </table>

              <div class="pattern-strip">
                ${g.corePatterns
                  .map(
                    (p) => `
                  <div class="pattern-cell">
                    <div class="pattern-formula jp">${p.formula}</div>
                    <div class="pattern-meaning">${p.meaning}</div>
                    <div class="pattern-ex jp">
                      ${p.ex}
                      <div style="margin-top:6px">
                        <button class="btn btn-sm js-speak" data-text="${escapeHtml(p.exPlain)}" type="button">Nghe mẫu</button>
                      </div>
                    </div>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </section>
          `
              : ""
          }
        </div>

        <aside class="pane-side">
          ${renderSenpaiWidgetHtml(false)}
          <div class="panel">
            <div class="section-head">
              <h2 class="section-title">Luyện Phản Xạ ${totalDrills} Câu (Không Trắc Nghiệm)</h2>
              <span class="tag ${masteredCount === totalDrills ? "tag-ok" : "tag-solid"} mono">${masteredCount}/${totalDrills}</span>
            </div>

            ${
              currentDrill
                ? `
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap">
                <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap">
                  ${currentDrill.kind ? `<span class="tag ${String(currentDrill.kind).includes("BIẾN ĐỔI") ? "tag-warn" : String(currentDrill.kind).includes("QUÁ KHỨ") ? "tag-solid" : ""}">${escapeHtml(currentDrill.kind)}</span>` : `<span class="tag">${escapeHtml(currentDrill.stage)}</span>`}
                  <span class="tag mono">Còn ${grammarQueue.length} câu</span>
                </div>
                <div style="display:flex;gap:4px">
                  ${currentDrill.formula ? `<button class="btn btn-sm btn-ghost" id="ca2-drill-hint-btn" type="button">Công thức</button>` : ""}
                  <button class="btn btn-sm btn-ghost js-speak" data-text="${escapeHtml(currentDrill.reading)}" type="button">Nghe gợi ý</button>
                </div>
              </div>
              <div class="drill-prompt">${renderMixedJpText(currentDrill.prompt)}</div>
              <p class="drill-hint">${escapeHtml(currentDrill.target)}</p>
              ${currentDrill.formula ? `<p class="drill-formula-box" id="ca2-drill-formula" hidden><strong>Công thức:</strong> ${renderMixedJpText(currentDrill.formula)}</p>` : ""}
              <div class="input-row">
                <input id="ca2-drill-input" class="text-input ${grammarNeedsCorrection ? "is-correction-input" : ""}" type="text" placeholder="${grammarNeedsCorrection ? "Gõ lại đáp án đúng bên dưới rồi nhấn Enter để qua câu..." : "Gõ tiếng Nhật rồi nhấn Enter..."}" autocomplete="off" />
                <button id="ca2-drill-submit" class="btn btn-primary" type="button">${grammarNeedsCorrection ? "Gõ đúng để tiếp →" : "Kiểm tra"}</button>
              </div>
              ${
                grammarLastResult
                  ? `
                <div class="feedback-box ${grammarLastResult.ok ? "is-ok" : "is-err"}">
                  <strong>${grammarLastResult.ok ? `✓ Đúng ngay lần đầu (${escapeHtml(grammarLastResult.promptLabel || "")}):` : "✗ Chưa đúng — Đang khóa tại câu này (sẽ lặp lại ở cuối hàng đợi)"}</strong>
                  ${
                    !grammarLastResult.ok && grammarLastResult.userInput
                      ? `<div class="diag-row"><strong>Bạn gõ:</strong> <span class="jp diag-bad">${escapeHtml(grammarLastResult.userInput)}</span></div>`
                      : ""
                  }
                  ${
                    !grammarLastResult.ok && grammarLastResult.whyWrong
                      ? `<div class="diag-reason"><strong>Vì sao sai:</strong> ${escapeHtml(grammarLastResult.whyWrong)}</div>`
                      : ""
                  }
                  <div class="feedback-ans"><strong>Đáp án đúng:</strong> <span class="jp">${grammarLastResult.display}</span> <span class="jp" style="font-weight:500;opacity:0.8">(${escapeHtml(grammarLastResult.reading)})</span></div>
                  <div style="margin-top:4px">${escapeHtml(grammarLastResult.note)}</div>
                  ${
                    grammarNeedsCorrection
                      ? `<div style="margin-top:8px"><p style="margin:0 0 6px;font-size:12px">Hãy gõ lại đáp án đúng 1 lần vào ô trên để khóa trí nhớ cơ tay (hoặc bấm 'Đẩy xuống cuối →').</p><button id="ca2-requeue-next-btn" class="btn btn-sm" type="button">Đã hiểu · Đẩy xuống cuối →</button></div>`
                      : ""
                  }
                </div>
              `
                  : ""
              }
            `
                : `
              <div class="feedback-box is-ok" style="margin-top:0">
                <strong>Hoàn thành ${totalDrills}/${totalDrills} bài tập Ngữ pháp!</strong>
                <p style="margin:6px 0 10px">Bạn đã làm chủ toàn bộ mẫu chia thể, nối câu và trợ từ trọng tâm của Ngày ${String(currentDayNum).padStart(2, "0")}.</p>
                <button id="ca2-drill-reset" class="btn btn-sm" type="button">Làm lại lượt mới</button>
              </div>
            `
            }
          </div>

          <div class="panel">
            <div class="section-head">
              <h2 class="section-title">Tự Đặt 5 Câu Thật Về Bản Thân</h2>
              <span class="tag ${poDone === g.personalOutputs.length ? "tag-ok" : ""} mono">${poDone}/${g.personalOutputs.length} đạt</span>
            </div>
            <p class="drill-hint" style="margin-bottom:10px">Bắt buộc viết bằng tiếng Nhật (ít nhất 8 ký tự) để được tính hoàn thành.</p>
            <div>
              ${g.personalOutputs
                .map((po) => {
                  const val = state.grammar.personalOutputs[po.id] || "";
                  const valid = isPersonalSentenceValid(val, po);
                  const issue = explainPersonalSentenceIssue(val, po);
                  return `
                  <div class="prompt-item">
                    <div class="prompt-item-head">
                      <strong style="font-size:13px">${po.label}</strong>
                      <div style="display:flex;align-items:center;gap:6px">
                        <span class="tag ${valid ? "tag-ok" : ""}" data-po-badge="${po.id}">${valid ? "✓ Đạt" : "Chưa đủ"}</span>
                        <button class="btn btn-sm btn-ghost js-speak-input" data-target="po-${po.id}" type="button">Đọc thử</button>
                      </div>
                    </div>
                    <p class="drill-hint" style="margin-bottom:6px">${po.guide}</p>
                    <textarea id="po-${po.id}" class="text-area js-po-input" data-po-id="${po.id}" placeholder="Nhập câu tiếng Nhật của bạn...">${escapeHtml(val)}</textarea>
                    <div class="po-issue-hint" data-po-issue="${po.id}" style="font-size:12px;color:var(--danger);margin-top:4px"${issue ? "" : " hidden"}>${escapeHtml(issue)}</div>
                    <div class="prompt-sample jp">${po.sample}</div>
                  </div>
                `;
                })
                .join("")}
            </div>
          </div>

          <div class="pane-footer-nav">
            <button class="btn js-goto-ca" data-ca="1" type="button">← Quay lại Ca 1 · Từ vựng</button>
            <button class="btn btn-primary js-goto-ca" data-ca="3" type="button">Sang Ca 3 · Nghe &amp; Nhại →</button>
          </div>
        </aside>
      </div>
    `;

    root.querySelectorAll(".js-ca2-sub").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.grammar.subTab = btn.dataset.sub;
        persistState();
        renderCurrentCa();
      });
    });

    const drillInput = document.getElementById("ca2-drill-input");
    const drillSubmit = document.getElementById("ca2-drill-submit");
    const handleDrillSubmit = () => {
      if (!currentDrill || !drillInput) return;
      const raw = drillInput.value.trim();
      if (!normalizeJp(raw)) return;
      const requiresPureHiragana = /hiragana thuần/i.test(currentDrill.target || "");
      const drillTargets = [stripRubyHtml(currentDrill.display || ""), ...(currentDrill.accepted || [])].filter(Boolean);
      const ok = requiresPureHiragana
        ? isPureHiragana(raw) && drillTargets.some((t) => normalizeJp(t) === normalizeJp(raw))
        : matchesAcceptedList(raw, drillTargets);

      if (grammarNeedsCorrection) {
        if (ok) {
          const id = grammarQueue.shift();
          if (id) grammarQueue.push(id);
          grammarNeedsCorrection = false;
          grammarLastResult = null;
          speakJapanese(currentDrill.reading);
        } else if (grammarLastResult) {
          grammarLastResult.userInput = raw;
          grammarLastResult.whyWrong =
            "Hãy nhìn dòng 'Đáp án đúng' ngay bên dưới và gõ lại chính xác 1 lần trước khi sang câu mới.";
        }
        requestFocus("#ca2-drill-input");
        renderCurrentCa();
        return;
      }

      recordResponseTime("ca2Drills", currentDrill.id, promptShownAt.ca2d);
      if (ok) {
        grammarLastResult = {
          ok: true,
          promptLabel: currentDrill.prompt,
          display: currentDrill.display,
          reading: currentDrill.reading,
          note: currentDrill.note,
        };
        grammarQueue.shift();
        if (!state.grammar.drillMastered.includes(currentDrill.id)) {
          state.grammar.drillMastered.push(currentDrill.id);
        }
        speakJapanese(currentDrill.reading);
      } else {
        logWrongAttempt("ca2Drills", currentDrill.id, raw);
        grammarNeedsCorrection = true;
        grammarLastResult = {
          ok: false,
          promptLabel: currentDrill.prompt,
          userInput: raw,
          whyWrong: diagnoseGrammarMistake(raw, currentDrill),
          display: currentDrill.display,
          reading: currentDrill.reading,
          note: currentDrill.note,
        };
        speakJapanese(currentDrill.reading);
      }
      recordAttemptResult(ok);
      persistState();
      updateHeaderProgress();
      requestFocus("#ca2-drill-input");
      renderCurrentCa();
    };

    document.getElementById("ca2-requeue-next-btn")?.addEventListener("click", () => {
      if (!currentDrill) return;
      const id = grammarQueue.shift();
      if (id) grammarQueue.push(id);
      grammarNeedsCorrection = false;
      grammarLastResult = null;
      requestFocus("#ca2-drill-input");
      renderCurrentCa();
    });

    document.getElementById("ca2-drill-hint-btn")?.addEventListener("click", () => {
      const f = document.getElementById("ca2-drill-formula");
      if (f) {
        const opening = f.hidden;
        f.hidden = !f.hidden;
        if (opening && currentDrill) {
          recordAssistUse("ca2Formula", currentDrill.id);
          persistState();
        }
      }
    });
    promptShownAt.ca2d = Date.now();

    if (drillSubmit) drillSubmit.addEventListener("click", handleDrillSubmit);
    if (drillInput) {
      drillInput.addEventListener("keydown", (e) => {
        if (e.isComposing || e.keyCode === 229) return;
        if (e.key === "Enter") {
          e.preventDefault();
          handleDrillSubmit();
        }
      });
      if (grammarLastResult) drillInput.focus();
    }

    document.getElementById("ca2-drill-reset")?.addEventListener("click", () => {
      state.grammar.drillMastered = [];
      grammarLastResult = null;
      grammarNeedsCorrection = false;
      rebuildQueues();
      persistState();
      updateHeaderProgress();
      requestFocus("#ca2-drill-input");
      renderCurrentCa();
    });

    root.querySelectorAll(".js-po-input").forEach((el) => {
      el.addEventListener("input", (e) => {
        const id = e.target.dataset.poId;
        state.grammar.personalOutputs[id] = e.target.value;
        const poObj = g.personalOutputs.find((x) => x.id === id);
        const valid = isPersonalSentenceValid(e.target.value, poObj);
        const issue = explainPersonalSentenceIssue(e.target.value, poObj);
        const badge = root.querySelector(`[data-po-badge="${id}"]`);
        if (badge) {
          badge.className = `tag ${valid ? "tag-ok" : ""}`;
          badge.textContent = valid ? "✓ Đạt" : "Chưa đủ";
        }
        const issueEl = root.querySelector(`[data-po-issue="${id}"]`);
        if (issueEl) {
          issueEl.textContent = issue;
          issueEl.hidden = !issue;
        }
        persistState();
        updateHeaderProgress();
      });
    });

    root.querySelectorAll(".js-speak-input").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.dataset.target);
        if (target && target.value.trim()) speakJapanese(target.value.trim());
      });
    });
  }

  /* ------------------------------------------------------------------------
     CA 3 — 60p · Listening & Dictation Studio (16 Tracks)
     ------------------------------------------------------------------------ */
  const ca3ChoiceCooldownUntil = {};

  function renderCa3Listening(root) {
    const c = DATA.listeningSession;
    const masteredSet = new Set(state.listening.shadowMastered);
    const activeIdx = Math.max(
      0,
      c.tracks.findIndex((t) => t.id === state.listening.activeTrackId)
    );
    const tr = c.tracks[activeIdx] || c.tracks[0];
    state.listening.activeTrackId = tr.id;

    const hasDetailQuiz = Array.isArray(tr.detailChoices) && tr.detailChoices.length > 0;
    const blindState = state.listening.blindAnswered[tr.id];
    const blindOk = !!(blindState && blindState.correct);
    const detailState = (state.listening.detailAnswered || {})[tr.id];
    const dictOk = hasDetailQuiz
      ? !!(detailState && detailState.correct) || !!state.listening.dictationPassed[tr.id]
      : !!state.listening.dictationPassed[tr.id];
    const dictAttempts = state.listening.dictationAttempts[tr.id] || 0;
    const dictDraft = state.listening.dictationDrafts[tr.id] || "";
    const canComplete = blindOk && dictOk;
    const nowTs = Date.now();
    const b1Locked = hasDetailQuiz && !blindOk && (ca3ChoiceCooldownUntil[`${tr.id}:b1`] || 0) > nowTs;
    const b2Locked = hasDetailQuiz && !dictOk && (ca3ChoiceCooldownUntil[`${tr.id}:b2`] || 0) > nowTs;

    const isRevealed = !!state.listening.scriptRevealed[tr.id] || (blindOk && dictOk);
    const isMastered = masteredSet.has(tr.id);
    const recUrl = recordingBlobs[tr.id];
    const isRecordingThis = recordingTrackId === tr.id;

    root.innerHTML = `
      <div class="split-shell split-ca3">
        <aside class="pane-rail">
          <div class="rail-head">
            <div>
              <p class="eyebrow" style="margin:0">CA 3 · 60 PHÚT</p>
              <strong style="font-size:13.5px">${c.tracks.length} Track · Ngày ${String(currentDayNum).padStart(2, "0")}</strong>
            </div>
            <span class="tag ${masteredSet.size === c.tracks.length ? "tag-ok" : "tag-solid"} mono">${masteredSet.size}/${c.tracks.length}</span>
          </div>

          ${renderSenpaiWidgetHtml(true)}

          <div class="rail-list">
            ${c.tracks
              .map((item, idx) => {
                const done = masteredSet.has(item.id);
                const active = item.id === tr.id;
                return `
                  <button class="rail-item ${active ? "is-active" : ""} js-select-track" data-track-id="${item.id}" type="button">
                    <div>
                      <div class="rail-item-title">${idx + 1}. ${escapeHtml(item.title.replace(/^Track\s+[\d-]+\s*·\s*/, ""))}</div>
                      <div class="rail-item-meta mono">${escapeHtml(item.file.replace(/^[XYZ]_\[/, "").replace("].mp3", ""))}</div>
                    </div>
                    <span class="rail-dot ${done ? "is-done" : ""}"></span>
                  </button>
                `;
              })
              .join("")}
          </div>

          <div class="pane-footer-nav" style="margin-top:14px">
            <button class="btn btn-sm js-goto-ca" data-ca="2" type="button">← Ca 2</button>
            <button class="btn btn-sm btn-primary js-goto-ca" data-ca="4" type="button">Ca 4 →</button>
          </div>
        </aside>

        <div class="pane-main" data-watermark="聴解">
          <div class="pane-header">
            <div>
              <div class="ep-badge">GYM #${String(currentDayNum).padStart(2, "0")} // ロトム通信 · ROTOM RADIO</div>
              <p class="eyebrow">${tr.group}</p>
              <h1 class="pane-title">${activeIdx + 1}/${c.tracks.length} · ${tr.title}</h1>
              <p class="pane-subtitle">${tr.context}</p>
            </div>
            <div style="display:flex;gap:6px;flex-shrink:0">
              <button class="btn btn-sm js-step-track" data-dir="-1" type="button" ${activeIdx === 0 ? "disabled" : ""}>← Trước</button>
              <button class="btn btn-sm js-step-track" data-dir="1" type="button" ${activeIdx === c.tracks.length - 1 ? "disabled" : ""}>Tiếp →</button>
              <button class="btn btn-sm ${isMastered ? "btn-ok" : "btn-primary"} js-toggle-master-track" data-track-id="${tr.id}" type="button" ${!canComplete && !isMastered ? "disabled" : ""} title="${canComplete ? "Chốt hoàn thành track" : "Cần qua Bước 1 và Bước 2 trước"}">
                ${isMastered ? "Đã chốt Track ✓" : "Chốt hoàn thành Track ✓"}
              </button>
            </div>
          </div>

          <div class="panel">
            <div class="section-head" style="margin-bottom:4px">
              <strong style="font-size:13.5px">Băng Phòng Thu Irodori (${tr.file})</strong>
              <span class="tag">${canComplete ? "Đã mở khóa chốt Track" : "Cần xong Bước 1 + Bước 2 để chốt Track"}</span>
            </div>
            ${createAudioBarHtml(`ca3-${tr.id}`, tr.file, tr.title)}
          </div>

          <div class="studio-columns">
            <div>
              <div class="panel">
                <div class="section-head">
                  <h2 class="section-title">Bước 1 · Nghe Chay Chọn Ý</h2>
                  <span class="tag ${blindOk ? "tag-ok" : ""}">${blindOk ? "✓ Đạt" : "Bắt buộc"}</span>
                </div>
                <p style="margin:0;font-size:13.5px;font-weight:500">${tr.blindQuestion}</p>
                <div class="choice-stack">
                  ${tr.blindChoices
                    .map((ch, cIdx) => {
                      let cls = "";
                      if (blindState && blindState.selected === cIdx) {
                        cls = ch.correct ? "is-correct" : "is-wrong";
                      }
                      return `<button class="choice-btn ${cls} js-blind-choice" data-track-id="${tr.id}" data-choice-idx="${cIdx}" type="button" ${b1Locked ? "disabled" : ""}>${escapeHtml(ch.label)}</button>`;
                    })
                    .join("")}
                </div>
                ${
                  b1Locked
                    ? `<div class="feedback-box is-err" style="margin-top:8px"><strong>✗ Chưa đúng — đang khóa 4 giây chống bấm mò.</strong> Hãy nghe lại đúng đoạn chứa ý chính rồi chọn lại.</div>`
                    : ""
                }
              </div>

              <div class="panel">
                <div class="section-head">
                  <h2 class="section-title">${hasDetailQuiz ? "Bước 2 · Nghe Sâu Chi Tiết (Hội Thoại Dài — Không Cần Gõ Câu)" : "Bước 2 · Nghe Chép Chính Tả (Dictation)"}</h2>
                  <span class="tag ${dictOk ? "tag-ok" : ""}">${dictOk ? "✓ Đạt" : "Bắt buộc"}</span>
                </div>
                ${
                  Array.isArray(tr.preVocab) && tr.preVocab.length > 0
                    ? `
                  <div class="prevocab-box">
                    <div class="prevocab-title">${hasDetailQuiz ? "Từ riêng trong Track này (bấm nghe trước khi chọn):" : "Từ riêng trong Track này (bấm để nghe trước khi gõ):"}</div>
                    <div class="prevocab-chips">
                      ${tr.preVocab
                        .map(
                          (pv) => `
                        <button class="prevocab-chip js-speak" data-text="${escapeHtml(pv.reading)}" type="button">
                          <span class="jp" style="font-weight:700">${escapeHtml(pv.jp)}</span>
                          <span class="jp" style="opacity:0.85">(${escapeHtml(pv.reading)})</span>
                          ${pv.hv ? `<span class="prevocab-hv">${escapeHtml(pv.hv)}</span>` : ""}
                          <span>· ${escapeHtml(pv.vi)}</span>
                        </button>
                      `
                        )
                        .join("")}
                    </div>
                  </div>
                `
                    : ""
                }
                ${
                  hasDetailQuiz
                    ? `
                  <p style="margin:0 0 8px;font-size:13.5px;font-weight:500">${escapeHtml(tr.detailQuestion)}</p>
                  <div class="choice-stack">
                    ${tr.detailChoices
                      .map((ch, cIdx) => {
                        let cls = "";
                        if (detailState && detailState.selected === cIdx) {
                          cls = ch.correct ? "is-correct" : "is-wrong";
                        }
                        return `<button class="choice-btn ${cls} js-detail-choice" data-track-id="${tr.id}" data-choice-idx="${cIdx}" type="button" ${b2Locked && !dictOk ? "disabled" : ""}>${escapeHtml(ch.label)}</button>`;
                      })
                      .join("")}
                  </div>
                  ${
                    dictOk
                      ? `<div class="feedback-box is-ok"><strong>✓ Chuẩn xác cả chi tiết!</strong>${tr.dictationDisplay ? ` Câu chốt trong băng: <span class="jp">${escapeHtml(tr.dictationDisplay)}</span>` : ""}</div>`
                      : detailState && !detailState.correct
                        ? `<div class="feedback-box is-err"><strong>✗ Chưa khớp chi tiết trong băng.</strong> ${b2Locked ? "Đang khóa 4 giây — hãy tua nghe lại đúng đoạn chi tiết rồi chọn lại (không bấm mò)." : "Hãy nghe kỹ lại đoạn đó rồi chọn lại đáp án đúng."}</div>`
                        : ""
                  }
                `
                    : `
                  <p class="drill-hint" style="margin-bottom:8px">${tr.dictationPrompt}</p>
                  <div class="input-row dict-input-row">
                    <input id="ca3-dict-input" class="text-input" type="text" value="${escapeHtml(dictDraft)}" placeholder="Nghe băng và gõ tiếng Nhật (số thường, số Hán, Kanji hoặc Hiragana đều được)..." autocomplete="off" />
                    <button id="ca3-dict-submit" class="btn btn-primary" type="button">Kiểm tra</button>
                  </div>
                  ${
                    dictOk
                      ? `<div class="feedback-box is-ok"><strong>Chuẩn xác!</strong> <span class="jp">${escapeHtml(tr.dictationDisplay)}</span></div>`
                      : listeningDictFeedback
                        ? `<div class="feedback-box is-err"><strong>Chưa khớp hoàn toàn.</strong> ${dictAttempts >= 2 ? `Gợi ý đáp án: <span class="jp"><strong>${escapeHtml(tr.dictationDisplay)}</strong></span> — hãy tự gõ lại để qua bước này.` : "Hãy bấm -3s nghe kỹ lại phần cuối câu rồi gõ lại."}</div>`
                        : ""
                  }
                `
                }
              </div>

              <div class="panel">
                <div class="section-head">
                  <h2 class="section-title">Bước 4 · Thu Âm Giọng Bạn (Shadowing)</h2>
                  <span class="tag">So với băng gốc</span>
                </div>
                ${
                  tr.shadowFocus
                    ? `<div class="feedback-box is-warn" style="margin:0 0 10px;padding:8px 10px;font-size:12.5px"><strong>Cắt nhỏ Shadowing:</strong> ${escapeHtml(tr.shadowFocus)}</div>`
                    : ""
                }
                <p class="drill-hint" style="margin-bottom:10px">Bật Loop trên thanh phát phía trên, nhại đuổi theo đoạn ngắn ≤ 20 giây rồi bấm thu âm để nghe lại chính mình.</p>
                <button class="btn ${isRecordingThis ? "btn-primary" : ""} js-rec-btn" data-track-id="${tr.id}" type="button">
                  ${isRecordingThis ? '<span class="rec-dot"></span> Dừng thu âm' : "Bắt đầu thu âm giọng mình"}
                </button>
                ${
                  recUrl
                    ? `<audio class="self-audio" controls src="${recUrl}" title="Nghe lại giọng bạn"></audio>`
                    : ""
                }
              </div>
            </div>

            <div>
              <div class="panel">
                <div class="section-head">
                  <h2 class="section-title">Bước 3 · Script &amp; Nghĩa Chi Tiết</h2>
                  ${
                    isRevealed
                      ? `<button class="btn btn-sm btn-ghost js-hide-script" data-track-id="${tr.id}" type="button">Ẩn lại để nghe chay</button>`
                      : `<span class="tag">Đang che</span>`
                  }
                </div>

                ${
                  isRevealed
                    ? `
                  <div>
                    ${tr.lines
                      .map((ln) => {
                        const cleanLine = ln.plain || stripRubyToPlain(ln.jp);
                        return `
                      <div class="dialogue-line">
                        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
                          <div class="dialogue-jp jp" style="flex:1;min-width:0"><strong>${escapeHtml(ln.speaker)}:</strong> ${ln.jp}</div>
                          <button class="btn btn-sm btn-ghost js-speak" data-text="${escapeHtml(cleanLine)}" type="button" title="Nghe câu này" style="flex-shrink:0;padding:2px 8px;font-size:11.5px;white-space:nowrap">🔊 Nghe câu</button>
                        </div>
                        <div class="dialogue-vi">${ln.vi}</div>
                      </div>
                    `;
                      })
                      .join("")}
                    <p class="track-note">${tr.note}</p>
                  </div>
                `
                    : `
                  <div class="script-locked">
                    <p style="margin:0 0 12px">Script tự động mở khi bạn vượt qua Bước 1 + Bước 2. Nếu bí quá vẫn có thể mở xem trước, nhưng nút "Chốt hoàn thành Track" vẫn yêu cầu bạn ${hasDetailQuiz ? "hoàn thành đủ Bước 1 + Bước 2" : "gõ xong chính tả"}.</p>
                    <button class="btn btn-sm js-reveal-script" data-track-id="${tr.id}" type="button">Mở Script xem trước</button>
                  </div>
                `
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    bindAudioBars(root);

    root.querySelectorAll(".js-select-track").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.listening.activeTrackId = btn.dataset.trackId;
        listeningDictFeedback = null;
        persistState();
        renderCurrentCa();
      });
    });

    root.querySelectorAll(".js-step-track").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dir = Number(btn.dataset.dir);
        const nextIdx = activeIdx + dir;
        if (nextIdx >= 0 && nextIdx < c.tracks.length) {
          state.listening.activeTrackId = c.tracks[nextIdx].id;
          listeningDictFeedback = null;
          persistState();
          renderCurrentCa();
        }
      });
    });

    root.querySelectorAll(".js-blind-choice").forEach((btn) => {
      btn.addEventListener("click", () => {
        const trackId = btn.dataset.trackId;
        if ((ca3ChoiceCooldownUntil[`${trackId}:b1`] || 0) > Date.now()) return;
        const cIdx = Number(btn.dataset.choiceIdx);
        const ok = !!tr.blindChoices[cIdx].correct;
        state.listening.blindAnswered[trackId] = { selected: cIdx, correct: ok };
        if (!ok) {
          logWrongAttempt("ca3Blind", trackId, tr.blindChoices[cIdx]?.label || `Lựa chọn ${cIdx + 1}`);
          if (hasDetailQuiz) {
            ca3ChoiceCooldownUntil[`${trackId}:b1`] = Date.now() + 4000;
            setTimeout(() => {
              if (state.activeCa === 3 && state.listening.activeTrackId === trackId) renderCurrentCa();
            }, 4050);
          }
        }
        recordAttemptResult(ok);
        persistState();
        if (ok && !hasDetailQuiz && !state.listening.dictationPassed[trackId]) {
          requestFocus("#ca3-dict-input", { cursorEnd: true });
        }
        renderCurrentCa();
      });
    });

    root.querySelectorAll(".js-detail-choice").forEach((btn) => {
      btn.addEventListener("click", () => {
        const trackId = btn.dataset.trackId;
        if ((ca3ChoiceCooldownUntil[`${trackId}:b2`] || 0) > Date.now()) return;
        const cIdx = Number(btn.dataset.choiceIdx);
        const ok = !!(tr.detailChoices && tr.detailChoices[cIdx] && tr.detailChoices[cIdx].correct);
        if (!state.listening.detailAnswered) state.listening.detailAnswered = {};
        state.listening.detailAnswered[trackId] = { selected: cIdx, correct: ok };
        if (ok) {
          state.listening.dictationPassed[trackId] = true;
          if (blindOk) state.listening.scriptRevealed[trackId] = true;
        } else {
          state.listening.dictationPassed[trackId] = false;
          state.listening.dictationAttempts[trackId] =
            (state.listening.dictationAttempts[trackId] || 0) + 1;
          logWrongAttempt(
            "ca3Dict",
            trackId,
            "[Chi tiết] " + ((tr.detailChoices && tr.detailChoices[cIdx]?.label) || `Lựa chọn ${cIdx + 1}`)
          );
          ca3ChoiceCooldownUntil[`${trackId}:b2`] = Date.now() + 4000;
          setTimeout(() => {
            if (state.activeCa === 3 && state.listening.activeTrackId === trackId) renderCurrentCa();
          }, 4050);
        }
        recordAttemptResult(ok);
        persistState();
        renderCurrentCa();
      });
    });

    const dictInput = document.getElementById("ca3-dict-input");
    const dictSubmit = document.getElementById("ca3-dict-submit");
    if (dictInput) {
      dictInput.addEventListener("input", (e) => {
        state.listening.dictationDrafts[tr.id] = e.target.value;
      });
      dictInput.addEventListener("keydown", (e) => {
        if (e.isComposing || e.keyCode === 229) return;
        if (e.key === "Enter") {
          e.preventDefault();
          dictSubmit?.click();
        }
      });
    }

    dictSubmit?.addEventListener("click", () => {
      const rawDict = dictInput ? dictInput.value : "";
      if (!normalizeJp(rawDict)) return;
      const ok = matchesAcceptedList(rawDict, getDictationTargets(tr));
      if (ok) {
        state.listening.dictationPassed[tr.id] = true;
        listeningDictFeedback = null;
        if (blindOk) state.listening.scriptRevealed[tr.id] = true;
      } else {
        state.listening.dictationPassed[tr.id] = false;
        state.listening.dictationAttempts[tr.id] =
          (state.listening.dictationAttempts[tr.id] || 0) + 1;
        logWrongAttempt("ca3Dict", tr.id, rawDict);
        listeningDictFeedback = "wrong";
        requestFocus("#ca3-dict-input", { cursorEnd: true });
      }
      recordAttemptResult(ok);
      persistState();
      renderCurrentCa();
    });

    root.querySelectorAll(".js-reveal-script").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!(blindOk && dictOk)) {
          recordAssistUse("ca3ScriptPeek", btn.dataset.trackId);
        }
        state.listening.scriptRevealed[btn.dataset.trackId] = true;
        persistState();
        renderCurrentCa();
      });
    });

    root.querySelectorAll(".js-hide-script").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.listening.scriptRevealed[btn.dataset.trackId] = false;
        persistState();
        renderCurrentCa();
      });
    });

    root.querySelectorAll(".js-toggle-master-track").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.trackId;
        const list = state.listening.shadowMastered;
        const idx = list.indexOf(id);
        if (idx >= 0) list.splice(idx, 1);
        else if (canComplete) list.push(id);
        persistState();
        updateHeaderProgress();
        renderCurrentCa();
      });
    });

    root.querySelectorAll(".js-rec-btn").forEach((btn) => {
      btn.addEventListener("click", () => toggleRecording(btn.dataset.trackId));
    });
  }

  async function toggleRecording(trackId) {
    if (recordingTrackId && mediaRecorder && mediaRecorder.state === "recording") {
      mediaRecorder.stop();
      if (recordingTrackId === trackId) return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      alert("Trình duyệt không hỗ trợ ghi âm hoặc bị chặn quyền Micro.");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      recordingTrackId = trackId;
      recordingChunks = [];
      mediaRecorder = new MediaRecorder(stream);

      mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) recordingChunks.push(e.data);
      };

      mediaRecorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        if (recordingChunks.length > 0) {
          const blob = new Blob(recordingChunks, { type: "audio/webm" });
          if (recordingBlobs[trackId]) URL.revokeObjectURL(recordingBlobs[trackId]);
          recordingBlobs[trackId] = URL.createObjectURL(blob);
        }
        recordingTrackId = null;
        mediaRecorder = null;
        renderCurrentCa();
      };

      mediaRecorder.start();
      renderCurrentCa();
    } catch (_) {
      recordingTrackId = null;
      alert("Không truy cập được Micro. Bạn vẫn có thể nhại theo băng gốc bình thường.");
    }
  }

  /* ------------------------------------------------------------------------
     CA 4 — 30p · Reflex Production Arena (20 Drills + 138-Item Report)
     ------------------------------------------------------------------------ */
  function buildDay1Report() {
    const comp = computeCompletion();
    const tel = state.telemetry && typeof state.telemetry === "object" ? state.telemetry : {};
    const logLines = [];

    // Ca 1 Meaning Recall errors
    const mTel = tel.ca1Meaning || {};
    DATA.vocabSession.meaningRecallQuiz.forEach((q) => {
      const e = mTel[q.id];
      if (e && e.fails > 0) {
        const samp = e.samples && e.samples.length ? ` (gõ: ${e.samples.join(" | ")})` : "";
        logLines.push(`- [Ca 1 Nhớ từ] ${q.viPrompt}: sai ${e.fails} lần${samp}`);
      }
    });

    // Ca 1 Reading errors
    const rTel = tel.ca1Reading || {};
    DATA.vocabSession.readingQuiz.forEach((q) => {
      const e = rTel[q.id];
      if (e && e.fails > 0) {
        const samp = e.samples && e.samples.length ? ` (gõ: ${e.samples.join(" | ")})` : "";
        logLines.push(`- [Ca 1 Đọc âm] ${q.prompt}: sai ${e.fails} lần${samp}`);
      }
    });

    // Ca 2 Grammar drill errors
    const gTel = tel.ca2Drills || {};
    DATA.grammarSession.verbDrills.forEach((d) => {
      const e = gTel[d.id];
      if (e && e.fails > 0) {
        const samp = e.samples && e.samples.length ? ` (gõ: ${e.samples.join(" | ")})` : "";
        logLines.push(`- [Ca 2 Ngữ pháp ${d.id}] ${d.prompt}: sai ${e.fails} lần${samp}`);
      }
    });

    // Ca 3 Listening errors (merge telemetry + legacy dictationAttempts)
    const c3BlindTel = tel.ca3Blind || {};
    const c3DictTel = tel.ca3Dict || {};
    DATA.listeningSession.tracks.forEach((tr) => {
      const bEntry = c3BlindTel[tr.id];
      if (bEntry && bEntry.fails > 0) {
        const samp = bEntry.samples && bEntry.samples.length ? ` (chọn: ${bEntry.samples.join(" | ")})` : "";
        logLines.push(`- [Ca 3 Nghe chay ${tr.id}] ${tr.title}: sai ${bEntry.fails} lần${samp}`);
      }
      const dEntry = c3DictTel[tr.id];
      const legacyAttempts = (state.listening.dictationAttempts && state.listening.dictationAttempts[tr.id]) || 0;
      const attempts = Math.max(dEntry ? dEntry.fails || 0 : 0, legacyAttempts);
      if (attempts > 0) {
        const samp = dEntry && dEntry.samples && dEntry.samples.length ? ` (gõ: ${dEntry.samples.join(" | ")})` : "";
        logLines.push(`- [Ca 3 ${tr.id}] ${tr.title}: chính tả sai ${attempts} lần${samp}`);
      }
    });

    // Ca 4 Reflex errors (merge ca4Checks telemetry + retryCount)
    const c4Tel = tel.ca4Checks || {};
    DATA.reflexSession.drills.forEach((d) => {
      const e = c4Tel[d.id];
      const fails = e ? e.fails || 0 : 0;
      const retries = (state.reflex.retryCount && state.reflex.retryCount[d.id]) || 0;
      if (fails > 0 || retries > 0) {
        const samp = e && e.samples && e.samples.length ? ` (gõ: ${e.samples.join(" | ")})` : "";
        logLines.push(`- [Ca 4 ${d.id}] ${d.vi}: chặn lỗi ${fails} lần / lặp ${retries} lần${samp}`);
      }
    });

    const pLines = DATA.grammarSession.personalOutputs.map((po, i) => {
      const val = state.grammar.personalOutputs[po.id]?.trim() || "(chưa nhập)";
      return `${i + 1}. ${po.label}: ${val}`;
    });

    const ca4DraftLines = DATA.reflexSession.drills.map((d, idx) => {
      const typed = ((state.reflex.drafts && state.reflex.drafts[d.id]) || "").trim().replace(/\s+/g, " ");
      return `${idx + 1}. [${d.id}] ${typed || "(trống)"}`;
    });

    const avgCa2Ms = avgTimingMs((tel.timingsMs || {}).ca2Drills);
    const avgCa4Ms = avgTimingMs((tel.timingsMs || {}).ca4Reflex);
    const fAssists = sumAssistCounts((tel.assists || {}).ca2Formula);
    const sPeeks = sumAssistCounts((tel.assists || {}).ca3ScriptPeek);
    const hAssists = sumAssistCounts((tel.assists || {}).ca4Hint);

    const dayPad = String(currentDayNum).padStart(2, "0");
    const totalDays = DATA?.meta?.totalDays || 180;
    const meaningTotal = DATA.vocabSession.meaningRecallQuiz.length;
    const readingTotal = DATA.vocabSession.readingQuiz.length;
    const deckTotal = DATA.vocabSession.vocabDeck.length;
    const drillTotal = DATA.grammarSession.verbDrills.length;
    const poTotal = DATA.grammarSession.personalOutputs.length;
    const trackTotal = DATA.listeningSession.tracks.length;
    const reflexTotal = DATA.reflexSession.drills.length;
    const activeSec = (tel.activeSecondsByCa && typeof tel.activeSecondsByCa === "object") ? tel.activeSecondsByCa : {};
    const totalActiveMin = Math.round(([1, 2, 3, 4].reduce((s, k) => s + (Number(activeSec[k]) || 0), 0)) / 60);
    return [
      `=== BÁO CÁO HOÀN THÀNH NGÀY ${dayPad} / ${totalDays} (SIÊU CỨNG N3 XONG 30/06 → 01/07 BẬT N2 REAL T12/2027) ===`,
      `Tổng tiến độ: ${comp.pct}% (${comp.done}/${comp.total} mục) | App: ${APP_VERSION} | Thời gian học thật: ${totalActiveMin}p`,
      `- Ca 1 (Từ vựng ${meaningTotal} nhớ nghĩa + ${readingTotal} đọc âm): ${comp.counts[1]} (Flashcard đã xem: ${state.vocab.studiedIds.length}/${deckTotal})`,
      `- Ca 2 (Ngữ pháp ${drillTotal} câu + ${poTotal} câu cá nhân): ${comp.counts[2]} | TB phản xạ: ${avgCa2Ms ? (avgCa2Ms / 1000).toFixed(1) + "s" : "-"} | Mở công thức: ${fAssists} lần`,
      `- Ca 3 (Nghe & Chép chính tả ${trackTotal} Track): ${comp.counts[3]} | Mở Script trước: ${sPeeks} lần`,
      `- Ca 4 (Phản xạ Việt → Nhật ${reflexTotal} câu): ${comp.counts[4]} | TB phản xạ: ${avgCa4Ms ? (avgCa4Ms / 1000).toFixed(1) + "s" : "-"} | Mở gợi ý: ${hAssists} lần`,
      ``,
      `[NHẬT KÝ LỖI & CÂU VẤP TRONG LÚC HỌC]:`,
      logLines.length
        ? logLines.join("\n")
        : "- Chưa ghi nhận lỗi gõ sai (hoặc phiên học hoàn thành trước bản nâng cấp log v16).",
      ``,
      `[${poTotal} CÂU TỰ VIẾT VỀ BẢN THÂN TRONG CA 2]:`,
      ...pLines,
      ``,
      `[${reflexTotal} CÂU PHẢN XẠ ĐÃ GÕ Ở CA 4 (ĐỂ RÀ LỖI NGỮ PHÁP / SẮC THÁI)]:`,
      ...ca4DraftLines,
    ].join("\n");
  }

  function buildDayTelemetryObject() {
    const tel = state.telemetry && typeof state.telemetry === "object" ? state.telemetry : {};
    const durs = (DATA?.meta && DATA.meta.caDurationsMinutes) || { 1: 60, 2: 90, 3: 60, 4: 30 };
    const elapsedByCa = {};
    [1, 2, 3, 4].forEach((ca) => {
      const totalSec = (durs[ca] || 60) * 60;
      const remain = typeof state.timers[ca] === "number" ? state.timers[ca] : totalSec;
      elapsedByCa[ca] = Math.max(0, totalSec - remain);
    });
    const timings = tel.timingsMs || {};
    const assists = tel.assists || {};
    return {
      schemaVersion: "jissen-day-telemetry-v2",
      appVersion: APP_VERSION,
      exportedAt: new Date().toISOString(),
      day: currentDayNum,
      dayTitle: DATA?.meta?.dayTitle || "",
      completion: computeCompletion(),
      timerElapsedSecondsByCa: elapsedByCa,
      activeStudySecondsByCa: tel.activeSecondsByCa || { 1: 0, 2: 0, 3: 0, 4: 0 },
      vocabStudiedCount: state.vocab.studiedIds.length,
      assists: {
        ca2Formula: assists.ca2Formula || {},
        ca3ScriptPeek: assists.ca3ScriptPeek || {},
        ca4Hint: assists.ca4Hint || {},
      },
      wrongAttempts: {
        ca1Meaning: DATA.vocabSession.meaningRecallQuiz
          .filter((q) => tel.ca1Meaning?.[q.id]?.fails > 0)
          .map((q) => ({ id: q.id, prompt: q.viPrompt, ...tel.ca1Meaning[q.id] })),
        ca1Reading: DATA.vocabSession.readingQuiz
          .filter((q) => tel.ca1Reading?.[q.id]?.fails > 0)
          .map((q) => ({ id: q.id, prompt: q.prompt, ...tel.ca1Reading[q.id] })),
        ca2Drills: DATA.grammarSession.verbDrills
          .filter((d) => tel.ca2Drills?.[d.id]?.fails > 0)
          .map((d) => ({ id: d.id, prompt: d.prompt, ...tel.ca2Drills[d.id] })),
        ca3Blind: DATA.listeningSession.tracks
          .filter((tr) => tel.ca3Blind?.[tr.id]?.fails > 0)
          .map((tr) => ({ id: tr.id, title: tr.title, ...tel.ca3Blind[tr.id] })),
        ca3Dict: DATA.listeningSession.tracks
          .filter((tr) => tel.ca3Dict?.[tr.id]?.fails > 0 || (state.listening.dictationAttempts?.[tr.id] || 0) > 0)
          .map((tr) => ({
            id: tr.id,
            title: tr.title,
            fails: Math.max(tel.ca3Dict?.[tr.id]?.fails || 0, state.listening.dictationAttempts?.[tr.id] || 0),
            samples: tel.ca3Dict?.[tr.id]?.samples || [],
          })),
        ca4Checks: DATA.reflexSession.drills
          .filter((d) => tel.ca4Checks?.[d.id]?.fails > 0)
          .map((d) => ({ id: d.id, vi: d.vi, ...tel.ca4Checks[d.id] })),
      },
      responseTimesMs: {
        averages: {
          ca1Meaning: avgTimingMs(timings.ca1Meaning),
          ca1Reading: avgTimingMs(timings.ca1Reading),
          ca2Drills: avgTimingMs(timings.ca2Drills),
          ca4Reflex: avgTimingMs(timings.ca4Reflex),
        },
        ca1Meaning: timings.ca1Meaning || {},
        ca1Reading: timings.ca1Reading || {},
        ca2Drills: timings.ca2Drills || {},
        ca4Reflex: timings.ca4Reflex || {},
      },
      finalOutputs: {
        ca2PersonalOutputs: DATA.grammarSession.personalOutputs.map((po) => {
          const text = (state.grammar.personalOutputs[po.id] || "").trim();
          return { id: po.id, label: po.label, text, valid: isPersonalSentenceValid(text, po) };
        }),
        ca3Dictation: DATA.listeningSession.tracks.map((tr) => ({
          id: tr.id,
          title: tr.title,
          passed: !!state.listening.dictationPassed[tr.id],
          attempts: state.listening.dictationAttempts[tr.id] || 0,
          draft: (state.listening.dictationDrafts[tr.id] || "").trim(),
          peekedScriptEarly: (assists.ca3ScriptPeek?.[tr.id] || 0) > 0,
        })),
        ca4Reflex: DATA.reflexSession.drills.map((d) => ({
          id: d.id,
          vi: d.vi,
          mastered: state.reflex.mastered.includes(d.id),
          retries: state.reflex.retryCount[d.id] || 0,
          failedChecks: tel.ca4Checks?.[d.id]?.fails || 0,
          finalDraft: (state.reflex.drafts[d.id] || "").trim(),
        })),
      },
    };
  }

  function renderCa4Reflex(root) {
    const c = DATA.reflexSession;
    const dayPad = String(currentDayNum).padStart(2, "0");
    const compSummary = computeCompletion();
    const masteredSet = new Set(state.reflex.mastered);
    const masteredCount = masteredSet.size;
    const total = c.drills.length;
    const current = reflexQueue.length
      ? c.drills.find((d) => d.id === reflexQueue[0])
      : null;
    const draftVal = current ? state.reflex.drafts[current.id] || "" : "";

    root.innerHTML = `
      <div class="split-shell split-ca4">
        <div class="pane-main" data-watermark="勝負">
          <div class="pane-header">
            <div>
              <div class="ep-badge">LEAGUE #${String(currentDayNum).padStart(2, "0")} // 四天王バトル · ELITE FOUR</div>
              <p class="eyebrow">${c.eyebrow}</p>
              <h1 class="pane-title">${c.title}</h1>
              <p class="pane-subtitle">${c.subtitle}</p>
            </div>
            <span class="tag ${masteredCount === total ? "tag-ok" : "tag-solid"} mono">${masteredCount}/${total} đạt</span>
          </div>

          <div class="panel">
            ${
              current
                ? `
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                <span class="tag">${escapeHtml(current.round)}</span>
                <span class="tag mono">Còn ${reflexQueue.length} câu</span>
                <button class="btn btn-sm btn-ghost" id="ca4-hint-toggle" type="button">Gợi ý từ khóa</button>
              </div>
              <div class="arena-prompt-vi">${escapeHtml(current.vi)}</div>
              <p class="drill-hint" id="ca4-hint-text" hidden>${escapeHtml(current.hint)}</p>

              <textarea id="ca4-input" class="text-area" style="min-height:96px" placeholder="Nói to bằng miệng trước, rồi gõ câu tiếng Nhật đầy đủ tại đây...">${escapeHtml(draftVal)}</textarea>

              <div class="arena-actions">
                <button id="ca4-check-btn" class="btn btn-primary" type="button">Kiểm tra &amp; So sánh đáp án</button>
                <button id="ca4-speak-draft" class="btn" type="button">Nghe thử câu tôi vừa gõ</button>
              </div>

              ${
                reflexRevealed
                  ? `
                <div class="feedback-box ${reflexCanPass ? "is-ok" : "is-warn"}">
                  ${
                    reflexTrapWarnings.length
                      ? `<div style="margin-bottom:8px"><strong>Phát hiện bẫy cần sửa lại:</strong><ul style="margin:4px 0 0;padding-left:18px">${reflexTrapWarnings
                          .map((w) => `<li>${escapeHtml(w)}</li>`)
                          .join("")}</ul></div>`
                      : reflexMissingHint
                        ? `<div style="margin-bottom:8px"><strong>Chưa đủ ý bắt buộc:</strong> ${escapeHtml(reflexMissingHint)}</div>`
                        : `<strong>Đạt đủ từ khóa &amp; không dính bẫy! Đối chiếu với câu chuẩn:</strong>`
                  }
                  <div class="feedback-ans jp">${current.modelHtml}</div>
                  <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px">
                    <button class="btn btn-sm js-speak" data-text="${escapeHtml(current.modelPlain)}" type="button">Nghe câu chuẩn</button>
                    <button id="ca4-retry-btn" class="btn btn-sm" type="button">Cần lặp lại (đẩy xuống cuối)</button>
                    <button id="ca4-pass-btn" class="btn btn-sm btn-ok" type="button" ${reflexCanPass ? "" : "disabled"}>Đã bật ra &lt; 3s ✓</button>
                  </div>
                  ${
                    reflexCanPass
                      ? ""
                      : `<p class="lock-hint">Hãy sửa lại câu phía trên cho đủ từ khóa/hết lỗi bẫy (đúng thì &amp; đúng mức lịch sự) rồi bấm "Kiểm tra" lại để mở khóa nút qua câu.</p>`
                  }
                </div>
              `
                  : ""
              }
            `
                : `
              <div class="feedback-box is-ok" style="margin-top:0">
                <strong>Chúc mừng! Bạn đã chốt xong ${total}/${total} câu phản xạ Ngày ${dayPad}!</strong>
                <p style="margin:6px 0 10px">Nếu tổng tiến độ đạt 100%, bạn đã chính thức hoàn thành trọn vẹn Ngày ${dayPad} (${compSummary.done}/${compSummary.total} mục). Hãy copy báo cáo bên phải gửi vào khung chat nhé.</p>
                <button id="ca4-reset-btn" class="btn btn-sm" type="button">Luyện lại vòng mới</button>
              </div>
            `
            }
          </div>

          <div class="pane-footer-nav">
            <button class="btn js-goto-ca" data-ca="3" type="button">← Quay lại Ca 3</button>
            <span class="mono" style="font-size:12px;color:var(--text-faint)">Ngày ${String(currentDayNum).padStart(2, "0")} / ${DATA?.meta?.totalDays || 180} · SIÊU CỨNG N3 → N2 · JISSEN</span>
          </div>
        </div>

        <aside class="pane-side">
          ${renderSenpaiWidgetHtml(false)}
          <div class="panel">
            <div class="section-head">
              <h2 class="section-title">Danh Sách ${total} Câu Phản Xạ</h2>
              <span class="tag mono">${masteredCount}/${total}</span>
            </div>
            <div class="status-grid">
              ${c.drills
                .map((d, idx) => {
                  const done = masteredSet.has(d.id);
                  const cur = current && current.id === d.id;
                  const retries = state.reflex.retryCount[d.id] || 0;
                  return `<span class="status-pill ${done ? "is-done" : ""} ${cur ? "is-current" : ""}" title="${escapeHtml(d.vi)}">${done ? "✓ " : ""}Câu ${idx + 1}${retries ? ` (×${retries})` : ""}</span>`;
                })
                .join("")}
            </div>
          </div>

          <div class="panel">
            <div class="section-head" style="flex-wrap:wrap;gap:6px">
              <h2 class="section-title">Tổng Kết &amp; Xuất Báo Cáo Ngày ${dayPad}</h2>
              <div style="display:flex;gap:6px;flex-wrap:wrap">
                <button id="export-day-json-btn" class="btn btn-sm btn-primary" type="button">Tải Data Chấm (.json)</button>
                <button id="copy-report-btn" class="btn btn-sm" type="button">Copy Tóm Tắt</button>
              </div>
            </div>
            <p class="drill-hint" style="margin-bottom:6px">Tải file <strong>.json</strong> gửi vào chat để chấm full số liệu (thời gian phản xạ, số lần mở gợi ý/script, mọi lỗi gõ &amp; câu cuối ở cả 4 Ca).</p>
            <div class="report-box" id="day1-report-box">${escapeHtml(buildDay1Report())}</div>
          </div>
        </aside>
      </div>
    `;

    const inputEl = document.getElementById("ca4-input");
    if (inputEl && current) {
      inputEl.addEventListener("input", (e) => {
        state.reflex.drafts[current.id] = e.target.value;
        persistState();
      });
      inputEl.addEventListener("keydown", (e) => {
        if (e.isComposing || e.keyCode === 229) return;
        if (e.key === "Enter" && !e.shiftKey) {
          e.preventDefault();
          document.getElementById("ca4-check-btn")?.click();
        }
      });
    }

    document.getElementById("ca4-hint-toggle")?.addEventListener("click", () => {
      const hintText = document.getElementById("ca4-hint-text");
      if (hintText) {
        const opening = hintText.hidden;
        hintText.hidden = !hintText.hidden;
        if (opening && current) {
          recordAssistUse("ca4Hint", current.id);
          persistState();
        }
      }
    });

    document.getElementById("ca4-speak-draft")?.addEventListener("click", () => {
      if (inputEl && inputEl.value.trim()) speakJapanese(inputEl.value.trim());
    });

    document.getElementById("ca4-check-btn")?.addEventListener("click", () => {
      if (!current) return;
      const raw = inputEl ? inputEl.value.trim() : "";
      const norm = normalizeJp(raw);
      reflexTrapWarnings = [];
      reflexMissingHint = "";

      if (raw.length < 6 || !hasJapaneseChars(raw)) {
        reflexMissingHint =
          "Bạn cần tự gõ câu tiếng Nhật đầy đủ (tối thiểu 6 ký tự tiếng Nhật) trước khi so sánh.";
        reflexCanPass = false;
        reflexRevealed = true;
        requestFocus("#ca4-input", { cursorEnd: true });
        renderCurrentCa();
        return;
      }

      for (const trap of current.traps || []) {
        if (raw.includes(trap.pattern)) reflexTrapWarnings.push(trap.msg);
      }
      if (currentDayNum >= 4) {
        for (const msg of detectGlobalJapaneseTraps(raw)) {
          if (!reflexTrapWarnings.includes(msg)) reflexTrapWarnings.push(msg);
        }
      }

      recordResponseTime("ca4Reflex", current.id, promptShownAt.ca4r);
      const missingGroups = (current.requiredGroups || []).filter(
        (grp) => !grp.some((tok) => includesJpMatch(raw, tok))
      );

      if (missingGroups.length > 0) {
        reflexMissingHint = `Câu của bạn đang thiếu ${missingGroups.length} mảnh từ khóa quan trọng (${missingGroups
          .map((g) => g[0])
          .join(" / ")}). Hãy đối chiếu câu chuẩn bên dưới và sửa lại câu của bạn.`;
      }

      reflexCanPass = reflexTrapWarnings.length === 0 && missingGroups.length === 0;
      if (!reflexCanPass) {
        const failReason = reflexTrapWarnings[0]
          ? "Dính bẫy"
          : missingGroups.length
            ? `Thiếu: ${missingGroups.map((g) => g[0]).join("/")}`
            : "Chưa đạt";
        logWrongAttempt("ca4Checks", current.id, raw, failReason);
        persistState();
      }
      reflexRevealed = true;
      recordAttemptResult(reflexCanPass);
      requestFocus(reflexCanPass ? "#ca4-pass-btn" : "#ca4-input", { cursorEnd: !reflexCanPass });
      renderCurrentCa();
      speakJapanese(current.modelPlain);
    });

    document.getElementById("ca4-retry-btn")?.addEventListener("click", () => {
      if (!current) return;
      state.reflex.retryCount[current.id] = (state.reflex.retryCount[current.id] || 0) + 1;
      reflexQueue.shift();
      reflexQueue.push(current.id);
      reflexRevealed = false;
      reflexCanPass = false;
      reflexTrapWarnings = [];
      reflexMissingHint = "";
      persistState();
      requestFocus("#ca4-input");
      renderCurrentCa();
    });

    const passCurrentReflex = () => {
      if (!current) return;
      if (!state.reflex.mastered.includes(current.id)) state.reflex.mastered.push(current.id);
      reflexQueue.shift();
      reflexRevealed = false;
      reflexCanPass = false;
      reflexTrapWarnings = [];
      reflexMissingHint = "";
      recordAttemptResult(true);
      persistState();
      updateHeaderProgress();
      requestFocus("#ca4-input");
      renderCurrentCa();
    };

    document.getElementById("ca4-pass-btn")?.addEventListener("click", () => {
      if (!reflexCanPass) return;
      passCurrentReflex();
    });

    document.getElementById("ca4-reset-btn")?.addEventListener("click", () => {
      state.reflex.mastered = [];
      reflexRevealed = false;
      reflexCanPass = false;
      reflexTrapWarnings = [];
      reflexMissingHint = "";
      rebuildQueues();
      persistState();
      updateHeaderProgress();
      requestFocus("#ca4-input");
      renderCurrentCa();
    });

    document.getElementById("export-day-json-btn")?.addEventListener("click", () => {
      persistState();
      const obj = buildDayTelemetryObject();
      const blob = new Blob([JSON.stringify(obj, null, 2)], {
        type: "application/json;charset=utf-8",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `jissen_ngay_${dayPad}_data.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });

    const copyBtn = document.getElementById("copy-report-btn");
    copyBtn?.addEventListener("click", async () => {
      const report = buildDay1Report();
      try {
        await navigator.clipboard.writeText(report);
        copyBtn.textContent = "Đã Copy ✓";
        setTimeout(() => {
          copyBtn.textContent = "Copy Tóm Tắt";
        }, 1800);
      } catch (_) {
        alert("Không copy tự động được, bạn hãy bôi đen khung báo cáo để copy nhé.");
      }
    });
    promptShownAt.ca4r = Date.now();
  }

  /* ------------------------------------------------------------------------
     View Switcher & Global Controls
     ------------------------------------------------------------------------ */
  let pendingFocusRequest = null;
  function requestFocus(selector, opts) {
    pendingFocusRequest = { selector, cursorEnd: !!(opts && opts.cursorEnd) };
  }

  function renderCurrentCa() {
    cleanupAudioPlayers();
    const container = document.getElementById("ca-container");
    if (!container) return;

    if (state.activeCa === 1) renderCa1Vocab(container);
    else if (state.activeCa === 2) renderCa2Grammar(container);
    else if (state.activeCa === 3) renderCa3Listening(container);
    else renderCa4Reflex(container);

    container.querySelectorAll(".js-speak").forEach((btn) => {
      btn.addEventListener("click", () => speakJapanese(btn.dataset.text));
    });

    container.querySelectorAll(".js-goto-ca").forEach((btn) => {
      btn.addEventListener("click", () => switchCa(Number(btn.dataset.ca)));
    });

    container.querySelector(".js-senpai-speak")?.addEventListener("click", () => {
      if (senpaiCurrentLine?.jpPlain) speakJapanese(senpaiCurrentLine.jpPlain, 1.0);
    });

    container.querySelector(".js-senpai-poke")?.addEventListener("click", () => {
      setSenpaiKind("poke");
      const jpEl = container.querySelector(".senpai-jp");
      const viEl = container.querySelector(".senpai-vi");
      if (jpEl && senpaiCurrentLine) jpEl.innerHTML = senpaiCurrentLine.jpHtml;
      if (viEl && senpaiCurrentLine) viEl.textContent = senpaiCurrentLine.vi;
      if (senpaiCurrentLine?.jpPlain) speakJapanese(senpaiCurrentLine.jpPlain, 1.0);
    });

    container.querySelectorAll(".js-pick-starter").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = btn.dataset.starter;
        if (!POKEMON_STARTERS[chosen]) return;
        state.starterPokemon = chosen;
        setSenpaiKind(`ca${state.activeCa || 1}`);
        persistState();
        renderCurrentCa();
        const poke = getPartnerPokemon(computeCompletion().pct);
        speakJapanese(poke.jp, 1.0);
      });
    });

    if (pendingFocusRequest) {
      const req = pendingFocusRequest;
      pendingFocusRequest = null;
      const targetEl = document.querySelector(req.selector);
      if (targetEl && typeof targetEl.focus === "function") {
        targetEl.focus({ preventScroll: true });
        if (
          req.cursorEnd &&
          typeof targetEl.value === "string" &&
          typeof targetEl.setSelectionRange === "function"
        ) {
          const len = targetEl.value.length;
          try {
            targetEl.setSelectionRange(len, len);
          } catch (_) {}
        }
      }
    }
  }

  function switchCa(caNum) {
    if (state.activeCa === caNum) return;
    stopTimer();
    state.activeCa = caNum;
    meaningLastResult = null;
    meaningNeedsCorrection = false;
    readingLastResult = null;
    readingNeedsCorrection = false;
    grammarLastResult = null;
    grammarNeedsCorrection = false;
    listeningDictFeedback = null;
    reflexRevealed = false;
    reflexCanPass = false;
    reflexTrapWarnings = [];
    reflexMissingHint = "";
    setSenpaiKind(`ca${caNum}`);
    syncUrlParams();
    persistState();
    updateHeaderProgress();
    renderTimer();
    if (caNum === 2 && grammarQueue.length > 0) {
      requestFocus("#ca2-drill-input");
    }
    renderCurrentCa();
  }

  function syncUrlParams() {
    try {
      const u = new URL(window.location.href);
      u.searchParams.set("day", String(currentDayNum));
      u.searchParams.set("ca", String(state.activeCa || 1));
      window.history.replaceState(null, "", u.pathname + u.search + u.hash);
    } catch (_) {}
  }

  function updateNextDayPill() {
    const pill = document.getElementById("next-day-pill");
    if (!pill) return;
    const maxDay = availableDays.reduce((m, d) => Math.max(m, d.day), currentDayNum);
    if (currentDayNum < maxDay) {
      pill.hidden = false;
      pill.textContent = `Ngày ${String(maxDay).padStart(2, "0")} mới →`;
      pill.onclick = () => switchDay(maxDay);
    } else {
      pill.hidden = true;
      pill.onclick = null;
    }
  }

  function startPassiveStudyTimer() {
    if (passiveTimerInterval) return;
    const bump = () => {
      lastInteractionAt = Date.now();
    };
    ["keydown", "click", "input"].forEach((ev) =>
      document.addEventListener(ev, bump, { passive: true })
    );
    passiveTimerInterval = setInterval(() => {
      if (!DATA || document.hidden) return;
      if (Date.now() - lastInteractionAt >= 180000) return;
      const store = ensureTelemetryBucket("activeSecondsByCa");
      const ca = state.activeCa || 1;
      store[ca] = (Number(store[ca]) || 0) + 5;
      if (store[ca] % 30 === 0) persistState();
    }, 5000);
  }

  function renderRoadmapModal() {
    const body = document.getElementById("roadmap-body");
    if (!body) return;
    body.innerHTML = DATA.roadmapPhases
      .map(
        (ph) => `
      <div class="phase-block">
        <h3>${ph.title}</h3>
        <ul>${ph.items.map((it) => `<li>${it}</li>`).join("")}</ul>
      </div>
    `
      )
      .join("");
  }

  function updateDayLabel() {
    const dayPad = String(currentDayNum).padStart(2, "0");
    const label = document.getElementById("current-day-label");
    if (label) label.textContent = `NGÀY ${dayPad}`;
    document.title = `JISSEN · Ngày ${dayPad}`;
  }

  function renderArchiveModal() {
    const list = document.getElementById("archive-list");
    if (!list) return;
    list.innerHTML = availableDays
      .map((d) => {
        const isCurrent = d.day === currentDayNum;
        const sum =
          isCurrent && DATA
            ? (() => {
                const c = computeCompletion();
                return { done: c.done, total: c.total, pct: c.pct };
              })()
            : d.summary || { done: 0, total: 0, pct: 0 };
        const badgeCls = sum.pct >= 100 ? "tag-ok" : isCurrent ? "tag-solid" : "";
        return `
          <button class="archive-item ${isCurrent ? "is-active" : ""} js-open-day" data-day="${d.day}" type="button">
            <div>
              <div style="display:flex;align-items:center;gap:6px">
                <span class="tag mono">NGÀY ${String(d.day).padStart(2, "0")}</span>
                ${isCurrent ? '<span class="tag tag-solid">Đang mở</span>' : ""}
              </div>
              <div class="archive-item-title">${escapeHtml(d.title)}</div>
            </div>
            <span class="tag ${badgeCls} mono">
              ${sum.total ? `${sum.done}/${sum.total} · ${sum.pct}%` : `${sum.pct}%`}
            </span>
          </button>
        `;
      })
      .join("");

    list.querySelectorAll(".js-open-day").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const targetDay = Number(btn.dataset.day);
        const archiveModal = document.getElementById("archive-modal");
        if (archiveModal) archiveModal.hidden = true;
        if (targetDay !== currentDayNum) {
          await switchDay(targetDay);
        }
      });
    });
  }

  async function switchDay(dayNum) {
    const entry = availableDays.find((d) => d.day === dayNum);
    if (!entry) return;
    stopTimer();
    meaningLastResult = null;
    meaningNeedsCorrection = false;
    readingLastResult = null;
    readingNeedsCorrection = false;
    grammarLastResult = null;
    grammarNeedsCorrection = false;
    listeningDictFeedback = null;
    reflexRevealed = false;
    reflexCanPass = false;
    reflexTrapWarnings = [];
    reflexMissingHint = "";

    currentDayNum = dayNum;
    DATA = await loadDayScript(dayNum, entry.file);
    rebuildDynamicKanjiMap();
    await loadState(dayNum, null);
    rebuildQueues();
    lastEvoStage = getPartnerPokemon(computeCompletion().pct).stage;
    setSenpaiKind(`ca${state.activeCa || 1}`);
    updateDayLabel();
    updateNextDayPill();
    syncUrlParams();
    renderRoadmapModal();
    updateHeaderProgress();
    renderTimer();
    renderCurrentCa();
    persistState();
  }

  function bindGlobalControls() {
    document.querySelectorAll(".ca-tab").forEach((tab) => {
      tab.addEventListener("click", () => switchCa(Number(tab.dataset.ca)));
    });

    document.getElementById("timer-toggle-btn")?.addEventListener("click", toggleTimer);
    document.getElementById("timer-reset-btn")?.addEventListener("click", resetCurrentTimer);

    document.getElementById("furigana-toggle-btn")?.addEventListener("click", () => {
      state.showFurigana = !state.showFurigana;
      applyFurigana();
      persistState();
    });

    document.getElementById("sakura-toggle-btn")?.addEventListener("click", () => {
      state.showSakura = !state.showSakura;
      applySakura();
      persistState();
    });

    document.getElementById("theme-toggle-btn")?.addEventListener("click", () => {
      state.theme = state.theme === "light" ? "dark" : "light";
      applyTheme();
      persistState();
    });

    document.getElementById("zen-toggle-btn")?.addEventListener("click", () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen?.().catch(() => {});
      } else {
        document.exitFullscreen?.().catch(() => {});
      }
    });

    const archiveModal = document.getElementById("archive-modal");
    document.getElementById("day-switcher-btn")?.addEventListener("click", async () => {
      await loadDaysManifest();
      renderArchiveModal();
      if (archiveModal) archiveModal.hidden = false;
    });
    document.getElementById("archive-close-btn")?.addEventListener("click", () => {
      if (archiveModal) archiveModal.hidden = true;
    });
    archiveModal?.addEventListener("click", (e) => {
      if (e.target === archiveModal) archiveModal.hidden = true;
    });

    document.getElementById("export-backup-btn")?.addEventListener("click", () => {
      persistState();
      const backup = {
        exportedAt: new Date().toISOString(),
        prefs: readLocalPrefs(),
        days: {},
      };
      for (let i = 0; i < localStorage.length; i += 1) {
        const k = localStorage.key(i);
        if (k && k.startsWith("jissen_state_day_")) {
          try {
            backup.days[k] = JSON.parse(localStorage.getItem(k));
          } catch (_) {}
        }
      }
      const blob = new Blob([JSON.stringify(backup, null, 2)], {
        type: "application/json;charset=utf-8",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `jissen_backup_${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });

    const importInput = document.getElementById("import-backup-input");
    document.getElementById("import-backup-btn")?.addEventListener("click", () => {
      importInput?.click();
    });
    importInput?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text());
        if (parsed.prefs) {
          localStorage.setItem("jissen_global_prefs", JSON.stringify(parsed.prefs));
        }
        if (parsed.days && typeof parsed.days === "object") {
          for (const [k, v] of Object.entries(parsed.days)) {
            if (k.startsWith("jissen_state_day_")) {
              localStorage.setItem(k, JSON.stringify(v));
              if (hasBackendApi) {
                const dn = Number(k.replace("jissen_state_day_", ""));
                if (dn >= 1) {
                  await fetch(`./api/state?day=${dn}`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(v),
                  }).catch(() => {});
                }
              }
            }
          }
        }
        await loadDaysManifest();
        await loadState(currentDayNum, readLocalPrefs());
        rebuildQueues();
        applyTheme();
        applyFurigana();
        applySakura();
        updateHeaderProgress();
        renderTimer();
        renderCurrentCa();
        renderArchiveModal();
        setSaveStatus("Đã khôi phục");
      } catch (_) {
        alert("File sao lưu không hợp lệ.");
      } finally {
        importInput.value = "";
      }
    });

    const modal = document.getElementById("roadmap-modal");
    document.getElementById("roadmap-btn")?.addEventListener("click", () => {
      if (modal) modal.hidden = false;
    });
    document.getElementById("roadmap-close-btn")?.addEventListener("click", () => {
      if (modal) modal.hidden = true;
    });
    modal?.addEventListener("click", (e) => {
      if (e.target === modal) modal.hidden = true;
    });
  }

  async function init() {
    const manifest = await loadDaysManifest();
    const prefs = manifest.prefs || {};
    const params = new URLSearchParams(window.location.search);
    const urlDay = Number(params.get("day"));
    const urlCa = Number(params.get("ca"));

    const maxDay = availableDays.reduce((m, d) => Math.max(m, d.day), 1);
    let desiredDay = Number(prefs.lastActiveDay) || 1;
    if (urlDay >= 1 && availableDays.some((d) => d.day === urlDay)) {
      desiredDay = urlDay;
    } else if (!urlDay) {
      const prevEntry = availableDays.find((d) => d.day === desiredDay);
      if (prevEntry && prevEntry.summary && prevEntry.summary.pct >= 100 && desiredDay < maxDay) {
        desiredDay = maxDay;
      }
    }

    const targetEntry =
      availableDays.find((d) => d.day === desiredDay) || availableDays[0];

    currentDayNum = targetEntry.day;
    DATA = await loadDayScript(currentDayNum, targetEntry.file);
    rebuildDynamicKanjiMap();
    await loadState(currentDayNum, prefs);
    if (urlCa >= 1 && urlCa <= 4) {
      state.activeCa = urlCa;
    }
    rebuildQueues();
    lastEvoStage = getPartnerPokemon(computeCompletion().pct).stage;
    applyTheme();
    applyFurigana();
    initSakuraLayer();
    applySakura();
    setSenpaiKind(`ca${state.activeCa || 1}`);
    updateDayLabel();
    updateNextDayPill();
    syncUrlParams();
    renderRoadmapModal();
    bindGlobalControls();
    startPassiveStudyTimer();
    updateHeaderProgress();
    renderTimer();
    renderCurrentCa();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
