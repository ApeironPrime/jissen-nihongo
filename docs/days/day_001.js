window.JISSEN_DAYS = window.JISSEN_DAYS || {};
window.JISSEN_DAYS[1] = {
  meta: {
    day: 1,
    totalDays: 180,
    dayTitle: "45 Từ vựng lõi · Khung câu N5–N4 · Irodori Bài 1–2",
    caDurationsMinutes: { 1: 60, 2: 90, 3: 60, 4: 30 },
  },

  roadmapPhases: [
    {
      title: "Giai đoạn 1 (12/2026 – T1/2027): Đập đi xây lại gốc N5–N4 & Xóa mù âm đọc + Hán Việt",
      items: [
        "Vá sạch gốc phát âm, bộ đếm (よにん・じゅっぷん・ろっかげつ), khung xương câu (は/を/で/に) và chia 3 nhóm động từ < 2s/từ.",
        "Nạp 1.500 từ lõi + 350 Kanji (kèm âm Hán Việt & gõ Hiragana thuần); hoàn thành Irodori A1 → Sơ cấp 1 & 2 (A2) theo quy trình nghe chay → chép → shadowing."
      ]
    },
    {
      title: "Giai đoạn 2 (T2/2027 – T3/2027): Đóng bê tông N3 Cốt lõi & Tiếng Nhật Hiện trường IT",
      items: [
        "Lũy kế 3.200 từ + 600 Kanji + ~120 mẫu N3 (bị động, sai khiến, truyền đạt, suy đoán) + 250 từ vựng IT thực chiến & 20 mẫu 報連相 + Kính ngữ công sở.",
        "Đọc thành tiếng mỗi ngày 1 bài NHK Easy / Qiita / Zenn; mỗi tối độc thoại 3 phút thu âm giải thích tính năng code Web/AI vừa làm."
      ]
    },
    {
      title: "Giai đoạn 3 (T4/2027 – T5/2027): Rèn ngưỡng \"Siêu Siêu Cứng N3\" (150+/180) & Đào sâu Đồ án",
      items: [
        "Lũy kế 4.000 từ + 700 Kanji thuần Hiragana; giải & mổ sâu 8–10 đề N3 Full mục tiêu 150–170+/180 (nghe trọn câu không dò keyword).",
        "Chuẩn bị khung ý (không học vẹt) cho 25 câu hỏi Shinsotsu IT + hỏi xoáy kỹ thuật 深掘り về Web nhóm 4 người & đồ án train AI."
      ]
    },
    {
      title: "Giai đoạn 4 (T6/2027 hoặc đến T7/2027): Pass Phỏng vấn IT Nhật & Đè bẹp JLPT N3 (04/07/2027)",
      items: [
        "Tổng lực 15 buổi Mock Interview không nhìn giấy + phản xạ cứu nguy khi nghe không kịp (恐れ入りますが、もう一度...).",
        "Mục tiêu: Pass phỏng vấn doanh nghiệp IT Nhật và thi JLPT N3 ngày 04/07/2027 với phong độ áp đảo hoàn toàn."
      ]
    },
    {
      title: "Cổng Chuyển Pha N2 Real (Mở T7/2027 nếu cứng N3 từ T6 — hoặc mở T8/2027 nếu chốt N3 ở T7)",
      items: [
        "Nhánh Tốc Chiến: Cứng N3 + Pass PV trong Tháng 6/2027 → Mở khóa Chiến dịch N2 Real từ Tháng 7/2027.",
        "Nhánh Chắc Chắn: Chốt cứng N3 + Thi 04/07 + PV trong Tháng 7/2027 → Mở khóa Chiến dịch N2 Real từ Tháng 8/2027.",
        "Với nền N3 150+/180 + nghe nói thật, pha N2 chỉ cần tập trung đắp +2.200 từ N2, +350 Kanji, ~150 mẫu văn viết & đọc/nghe N2 tốc độ cao."
      ]
    }
  ],

  vocabSession: {
    eyebrow: "CA 1 · 60 PHÚT · NẠP TỪ VỰNG & ÂM ĐỌC CHUẨN",
    title: "Học 45 Từ Vựng Cốt Lõi & 5 Trạm Đếm Số",
    subtitle:
      "Học từ vựng kèm ví dụ + âm thanh trước khi ghép vào ngữ pháp. Hoàn thành đủ Bước 1 (Nhớ nghĩa Việt→Nhật 25 từ) & Bước 2 (Gõ âm Hiragana 36 thẻ).",

    vocabGroups: [
      { id: "g1", label: "Nhóm 1 · Đời sống & Thời gian" },
      { id: "g2", label: "Nhóm 2 · Trường lớp & Công việc" },
      { id: "g3", label: "Nhóm 3 · Sở thích & Ngày nghỉ" },
      { id: "g4", label: "Nhóm 4 · Động từ & Tính từ Lõi" },
      { id: "g5", label: "Nhóm 5 · Từ vựng CNTT & Phỏng vấn" }
    ],

    vocabDeck: [
      // Nhóm 1: Đời sống & Thời gian (9 từ)
      {
        id: "v1", group: "g1", wordHtml: "<ruby>電車<rt>でんしゃ</rt></ruby>", kanji: "電車", reading: "でんしゃ", hanViet: "ĐIỆN XA", hanVietDetail: "電 ĐIỆN (điện) · 車 XA (xe)",
        pos: "Danh từ", vi: "Tàu điện", note: "Tàu điện mới trễ (電車が遅れる), không nhầm với 駅 (nhà ga).",
        exHtml: "<ruby>電車<rt>でんしゃ</rt></ruby>が<ruby>遅<rt>おく</rt></ruby>れました。", exPlain: "電車が遅れました。", exVi: "Tàu điện đã bị trễ."
      },
      {
        id: "v2", group: "g1", wordHtml: "<ruby>駅<rt>えき</rt></ruby>", kanji: "駅", reading: "えき", hanViet: "DỊCH", hanVietDetail: "駅 DỊCH (nhà ga)",
        pos: "Danh từ", vi: "Nhà ga", note: "Dùng chỉ địa điểm: 駅で待つ, 駅に着く.",
        exHtml: "<ruby>駅<rt>えき</rt></ruby>で<ruby>友<rt>とも</rt></ruby>だちを<ruby>待<rt>ま</rt></ruby>ちます。", exPlain: "駅で友だちを待ちます。", exVi: "Tôi đợi bạn ở nhà ga."
      },
      {
        id: "v3", group: "g1", wordHtml: "この<ruby>近<rt>ちか</rt></ruby>く", kanji: "この近く", reading: "このちかく", hanViet: "CẬN", hanVietDetail: "近 CẬN (gần)",
        pos: "Danh từ chỉ nơi chốn", vi: "Gần đây (về địa điểm)", note: "Thay cho lỗi dùng 最近 khi hỏi đường/bệnh viện.",
        exHtml: "この<ruby>近<rt>ちか</rt></ruby>くに<ruby>病院<rt>びょういん</rt></ruby>はありますか。", exPlain: "この近くに病院はありますか。", exVi: "Ở gần đây có bệnh viện nào không ạ?"
      },
      {
        id: "v4", group: "g1", wordHtml: "<ruby>病院<rt>びょういん</rt></ruby>", kanji: "病院", reading: "びょういん", hanViet: "BỆNH VIỆN", hanVietDetail: "病 BỆNH (ốm đau) · 院 VIỆN (viện)",
        pos: "Danh từ", vi: "Bệnh viện", note: "Chú ý trường âm びょう (khác 美容院 びよういん = tiệm tóc).",
        exHtml: "<ruby>昨日<rt>きのう</rt></ruby>、<ruby>病院<rt>びょういん</rt></ruby>に<ruby>行<rt>い</rt></ruby>きました。", exPlain: "昨日、病院に行きました。", exVi: "Hôm qua tôi đã đi bệnh viện."
      },
      {
        id: "v5", group: "g1", wordHtml: "<ruby>昨日<rt>きのう</rt></ruby>", kanji: "昨日", reading: "きのう", hanViet: "TẠC NHẬT", hanVietDetail: "昨 TẠC (qua) · 日 NHẬT (ngày)",
        pos: "Danh từ thời gian", vi: "Hôm qua", note: "Đồng âm với 機能 (きのう = chức năng phần mềm).",
        exHtml: "<ruby>昨日<rt>きのう</rt></ruby>の<ruby>夜<rt>よる</rt></ruby>からお<ruby>腹<rt>なか</rt></ruby>が<ruby>痛<rt>いた</rt></ruby>いです。", exPlain: "昨日の夜からお腹が痛いです。", exVi: "Tôi bị đau bụng từ tối hôm qua."
      },
      {
        id: "v6", group: "g1", wordHtml: "<ruby>先月<rt>せんげつ</rt></ruby>", kanji: "先月", reading: "せんげつ", hanViet: "TIÊN NGUYỆT", hanVietDetail: "先 TIÊN (trước) · 月 NGUYỆT (tháng)",
        pos: "Danh từ thời gian", vi: "Tháng trước", note: "Chữ 月 đọc là げつ trong 先月・今月・来月.",
        exHtml: "<ruby>私<rt>わたし</rt></ruby>は<ruby>先月<rt>せんげつ</rt></ruby>、<ruby>日本<rt>にほん</rt></ruby>に<ruby>来<rt>き</rt></ruby>ました。", exPlain: "私は先月、日本に来ました。", exVi: "Tôi đã đến Nhật vào tháng trước."
      },
      {
        id: "v7", group: "g1", wordHtml: "<ruby>去年<rt>きょねん</rt></ruby>", kanji: "去年", reading: "きょねん", hanViet: "KHỨ NIÊN", hanVietDetail: "去 KHỨ (đã qua) · 年 NIÊN (năm)",
        pos: "Danh từ thời gian", vi: "Năm ngoái", note: "Không có trường âm sau きょ.",
        exHtml: "<ruby>去年<rt>きょねん</rt></ruby>の9<ruby>月<rt>がつ</rt></ruby>に<ruby>来<rt>き</rt></ruby>ました。", exPlain: "去年の9月に来ました。", exVi: "Tôi đã đến vào tháng 9 năm ngoái."
      },
      {
        id: "v8", group: "g1", wordHtml: "<ruby>半年<rt>はんとし</rt></ruby>", kanji: "半年", reading: "はんとし", hanViet: "BÁN NIÊN", hanVietDetail: "半 BÁN (một nửa) · 年 NIÊN (năm)",
        pos: "Danh từ thời gian", vi: "Nửa năm (6 tháng)", note: "Đọc âm Kun là はんとし (KHÔNG đọc はんねん).",
        exHtml: "<ruby>日本<rt>にほん</rt></ruby>に<ruby>来<rt>き</rt></ruby>てちょうど<ruby>半年<rt>はんとし</rt></ruby>です。", exPlain: "日本に来てちょうど半年です。", exVi: "Tôi đến Nhật vừa tròn nửa năm."
      },
      {
        id: "v9", group: "g1", wordHtml: "<ruby>生活<rt>せいかつ</rt></ruby>", kanji: "生活", reading: "せいかつ", hanViet: "SINH HOẠT", hanVietDetail: "生 SINH (sống) · 活 HOẠT (hoạt động)",
        pos: "Danh từ / Nhóm 3", vi: "Cuộc sống, sinh hoạt", note: "Cụm hay gặp: 日本の生活に慣れる.",
        exHtml: "<ruby>日本<rt>にほん</rt></ruby>の<ruby>生活<rt>せいかつ</rt></ruby>に、もう<ruby>慣<rt>な</rt></ruby>れましたか。", exPlain: "日本の生活に、もう慣れましたか。", exVi: "Bạn đã quen với cuộc sống ở Nhật chưa?"
      },

      // Nhóm 2: Trường lớp & Công việc Bài 1 (9 từ)
      {
        id: "v10", group: "g2", wordHtml: "<ruby>大学<rt>だいがく</rt></ruby>", kanji: "大学", reading: "だいがく", hanViet: "ĐẠI HỌC", hanVietDetail: "大 ĐẠI (lớn) · 学 HỌC (học)",
        pos: "Danh từ", vi: "Trường đại học", note: "Học tại ĐH dùng trợ từ で: 大学でITを勉強しています.",
        exHtml: "<ruby>大学<rt>だいがく</rt></ruby>でITを<ruby>勉強<rt>べんきょう</rt></ruby>しています。", exPlain: "大学でITを勉強しています。", exVi: "Tôi đang học CNTT tại trường đại học."
      },
      {
        id: "v11", group: "g2", wordHtml: "<ruby>専門学校<rt>せんもんがっこう</rt></ruby>", kanji: "専門学校", reading: "せんもんがっこう", hanViet: "CHUYÊN MÔN HỌC HIỆU", hanVietDetail: "専 CHUYÊN (chuyên ngành) · 門 MÔN (ngành/cửa) · 学 HỌC (học) · 校 HIỆU (trường học)",
        pos: "Danh từ", vi: "Trường chuyên môn", note: "Chú ý xúc âm っ ở 学校 (がっこう).",
        exHtml: "ITの<ruby>専門学校<rt>せんもんがっこう</rt></ruby>に<ruby>通<rt>かよ</rt></ruby>っています。", exPlain: "ITの専門学校に通っています。", exVi: "Tôi đang theo học trường chuyên môn CNTT."
      },
      {
        id: "v12", group: "g2", wordHtml: "<ruby>通<rt>かよ</rt></ruby>う", kanji: "通う", reading: "かよう", hanViet: "THÔNG", hanVietDetail: "通 THÔNG (qua lại, đi học/đi làm đều)",
        pos: "Động từ Nhóm 1", vi: "Đi học / đi làm đều đặn", note: "Đi với trợ từ に. Thể て: 通って (かよって).",
        exHtml: "<ruby>毎日<rt>まいにち</rt></ruby>、<ruby>大学<rt>だいがく</rt></ruby>に<ruby>通<rt>かよ</rt></ruby>っています。", exPlain: "毎日、大学に通っています。", exVi: "Hàng ngày tôi đang theo học ở đại học."
      },
      {
        id: "v13", group: "g2", wordHtml: "<ruby>働<rt>はたら</rt></ruby>く", kanji: "働く", reading: "はたらく", hanViet: "ĐỘNG", hanVietDetail: "働 ĐỘNG (lao động, làm việc)",
        pos: "Động từ Nhóm 1", vi: "Làm việc", note: "Thể て: 働いて (はたらいて). Thể muốn: 働きたい.",
        exHtml: "<ruby>日本<rt>にほん</rt></ruby>の<ruby>会社<rt>かいしゃ</rt></ruby>で<ruby>働<rt>はたら</rt></ruby>きたいです。", exPlain: "日本の会社で働きたいです。", exVi: "Tôi muốn làm việc tại công ty Nhật."
      },
      {
        id: "v14", group: "g2", wordHtml: "<ruby>工場<rt>こうじょう</rt></ruby>", kanji: "工場", reading: "こうじょう", hanViet: "CÔNG TRƯỜNG", hanVietDetail: "工 CÔNG (công nghiệp) · 場 TRƯỜNG (nơi chốn)",
        pos: "Danh từ", vi: "Nhà máy, công xưởng", note: "Có 2 trường âm こう và じょう.",
        exHtml: "<ruby>工場<rt>こうじょう</rt></ruby>で<ruby>働<rt>はたら</rt></ruby>いています。", exPlain: "工場で働いています。", exVi: "Tôi đang làm việc ở nhà máy."
      },
      {
        id: "v15", group: "g2", wordHtml: "<ruby>介護<rt>かいご</rt></ruby>", kanji: "介護", reading: "かいご", hanViet: "GIỚI HỘ", hanVietDetail: "介 GIỚI (trợ giúp) · 護 HỘ (chăm sóc, bảo vệ)",
        pos: "Danh từ / Nhóm 3", vi: "Hộ lý, chăm sóc điều dưỡng", note: "Từ xuất hiện trong Bài 1 Irodori.",
        exHtml: "<ruby>介護<rt>かいご</rt></ruby>の<ruby>仕事<rt>しごと</rt></ruby>をしています。", exPlain: "介護の仕事をしています。", exVi: "Tôi đang làm công việc hộ lý."
      },
      {
        id: "v16", group: "g2", wordHtml: "<ruby>野菜<rt>やさい</rt></ruby>", kanji: "野菜", reading: "やさい", hanViet: "DÃ THÁI", hanVietDetail: "野 DÃ (đồng ruộng) · 菜 THÁI (rau)",
        pos: "Danh từ", vi: "Rau củ", note: "野菜を作る = trồng rau / nấu món rau.",
        exHtml: "<ruby>毎日<rt>まいにち</rt></ruby>、<ruby>野菜<rt>やさい</rt></ruby>を<ruby>作<rt>つく</rt></ruby>っています。", exPlain: "毎日、野菜を作っています。", exVi: "Mỗi ngày tôi đều trồng rau."
      },
      {
        id: "v17", group: "g2", wordHtml: "<ruby>忙<rt>いそが</rt></ruby>しい", kanji: "忙しい", reading: "いそがしい", hanViet: "MANG", hanVietDetail: "忙 MANG (bận rộn)",
        pos: "Tính từ い", vi: "Bận rộn", note: "Quá khứ: 忙しかったです (いそがしかったです).",
        exHtml: "<ruby>先週<rt>せんしゅう</rt></ruby>は、とても<ruby>忙<rt>いそが</rt></ruby>しかったです。", exPlain: "先週は、とても忙しかったです。", exVi: "Tuần trước tôi đã rất bận."
      },
      {
        id: "v18", group: "g2", wordHtml: "<ruby>親切<rt>しんせつ</rt></ruby>", kanji: "親切", reading: "しんせつ", hanViet: "THÂN THIẾT", hanVietDetail: "親 THÂN (thân cận) · 切 THIẾT (tha thiết, chu đáo)",
        pos: "Tính từ な", vi: "Tốt bụng, nhiệt tình", note: "Dùng khen đồng nghiệp/senpai: みんな親切です.",
        exHtml: "<ruby>先輩<rt>せんぱい</rt></ruby>はみんな<ruby>親切<rt>しんせつ</rt></ruby>です。", exPlain: "先輩はみんな親切です。", exVi: "Các anh chị tiền bối đều rất nhiệt tình."
      },

      // Nhóm 3: Sở thích & Ngày nghỉ Bài 2 (9 từ)
      {
        id: "v19", group: "g3", wordHtml: "<ruby>趣味<rt>しゅみ</rt></ruby>", kanji: "趣味", reading: "しゅみ", hanViet: "THÚ VỊ", hanVietDetail: "趣 THÚ (hứng thú) · 味 VỊ (cảm vị, sở thích)",
        pos: "Danh từ", vi: "Sở thích", note: "Mẫu phỏng vấn: 趣味は V-ることです.",
        exHtml: "<ruby>私<rt>わたし</rt></ruby>の<ruby>趣味<rt>しゅみ</rt></ruby>は<ruby>映画<rt>えいが</rt></ruby>を<ruby>見<rt>み</rt></ruby>ることです。", exPlain: "私の趣味は映画を見ることです。", exVi: "Sở thích của tôi là xem phim."
      },
      {
        id: "v20", group: "g3", wordHtml: "<ruby>映画<rt>えいが</rt></ruby>", kanji: "映画", reading: "えいが", hanViet: "ÁNH HỌA", hanVietDetail: "映 ÁNH (chiếu) · 画 HỌA (hình ảnh)",
        pos: "Danh từ", vi: "Phim ảnh", note: "Đi với động từ 見る (みる).",
        exHtml: "<ruby>休<rt>やす</rt></ruby>みの<ruby>日<rt>ひ</rt></ruby>はよく<ruby>映画<rt>えいが</rt></ruby>を<ruby>見<rt>み</rt></ruby>ます。", exPlain: "休みの日はよく映画を見ます。", exVi: "Ngày nghỉ tôi hay xem phim."
      },
      {
        id: "v21", group: "g3", wordHtml: "<ruby>音楽<rt>おんがく</rt></ruby>", kanji: "音楽", reading: "おんがく", hanViet: "ÂM NHẠC", hanVietDetail: "音 ÂM (âm thanh) · 楽 NHẠC (âm nhạc)",
        pos: "Danh từ", vi: "Âm nhạc", note: "Đi với động từ 聞く (きく).",
        exHtml: "コードを書(か)きながら<ruby>音楽<rt>おんがく</rt></ruby>を<ruby>聞<rt>き</rt></ruby>きます。", exPlain: "コードを書きながら音楽を聞きます。", exVi: "Tôi vừa viết code vừa nghe nhạc."
      },
      {
        id: "v22", group: "g3", wordHtml: "<ruby>写真<rt>しゃしん</rt></ruby>を<ruby>撮<rt>と</rt></ruby>る", kanji: "写真を撮る", reading: "しゃしんをとる", hanViet: "TẢ CHÂN · TOÁT", hanVietDetail: "写 TẢ (chép) · 真 CHÂN (thật) · 撮 TOÁT (bắt/chụp)",
        pos: "Động từ Nhóm 1", vi: "Chụp ảnh", note: "撮る nhóm 1 → thể て là 撮って (とって).",
        exHtml: "<ruby>旅行<rt>りょこう</rt></ruby>で<ruby>写真<rt>しゃしん</rt></ruby>を<ruby>撮<rt>と</rt></ruby>るのが<ruby>好<rt>す</rt></ruby>きです。", exPlain: "旅行で写真を撮るのが好きです。", exVi: "Tôi thích chụp ảnh khi đi du lịch."
      },
      {
        id: "v23", group: "g3", wordHtml: "<ruby>旅行<rt>りょこう</rt></ruby>", kanji: "旅行", reading: "りょこう", hanViet: "LỮ HÀNH", hanVietDetail: "旅 LỮ (lữ khách) · 行 HÀNH (đi lại)",
        pos: "Danh từ / Nhóm 3", vi: "Du lịch", note: "Có trường âm ở こう.",
        exHtml: "いろいろな<ruby>国<rt>くに</rt></ruby>へ<ruby>旅行<rt>りょこう</rt></ruby>したいです。", exPlain: "いろいろな国へ旅行したいです。", exVi: "Tôi muốn đi du lịch nhiều nước khác nhau."
      },
      {
        id: "v24", group: "g3", wordHtml: "<ruby>体育館<rt>たいいくかん</rt></ruby>", kanji: "体育館", reading: "たいいくかん", hanViet: "THỂ DỤC QUÁN", hanVietDetail: "体 THỂ (cơ thể) · 育 DỤC (rèn luyện) · 館 QUÁN (tòa nhà)",
        pos: "Danh từ", vi: "Nhà thể chất", note: "Đọc tách rõ たい・いく・かん.",
        exHtml: "<ruby>市<rt>し</rt></ruby>の<ruby>体育館<rt>たいいくかん</rt></ruby>でスポーツをします。", exPlain: "市の体育館でスポーツをします。", exVi: "Tôi chơi thể thao ở nhà thể chất thành phố."
      },
      {
        id: "v25", group: "g3", wordHtml: "<ruby>夕方<rt>ゆうがた</rt></ruby>", kanji: "夕方", reading: "ゆうがた", hanViet: "TỊCH PHƯƠNG", hanVietDetail: "夕 TỊCH (chiều tà) · 方 PHƯƠNG (lúc/phía)",
        pos: "Danh từ thời gian", vi: "Chiều tối (khoảng 16h–18h)", note: "Chú ý trường âm ゆう.",
        exHtml: "<ruby>夕方<rt>ゆうがた</rt></ruby>までバドミントンをします。", exPlain: "夕方までバドミントンをします。", exVi: "Tôi chơi cầu lông đến chiều tối."
      },
      {
        id: "v26", group: "g3", wordHtml: "<ruby>出<rt>で</rt></ruby>かける", kanji: "出かける", reading: "でかける", hanViet: "XUẤT", hanVietDetail: "出 XUẤT (ra ngoài)",
        pos: "Động từ Nhóm 2", vi: "Đi ra ngoài (chơi/công việc)", note: "Nhóm 2: 出かけて・出かけるの.",
        exHtml: "<ruby>出<rt>で</rt></ruby>かけるのは、あまり<ruby>好<rt>す</rt></ruby>きじゃありません。", exPlain: "出かけるのは、あまり好きじゃありません。", exVi: "Tôi không thích đi ra ngoài cho lắm."
      },
      {
        id: "v27", group: "g3", wordHtml: "<ruby>家族<rt>かぞく</rt></ruby>", kanji: "家族", reading: "かぞく", hanViet: "GIA TỘC", hanVietDetail: "家 GIA (nhà) · 族 TỘC (gia đình, họ hàng)",
        pos: "Danh từ", vi: "Gia đình", note: "Nói số người: 家族は4人(よにん)です.",
        exHtml: "<ruby>私<rt>わたし</rt></ruby>の<ruby>家族<rt>かぞく</rt></ruby>は4<ruby>人<rt>にん</rt></ruby>です。", exPlain: "私の家族は4人です。", exVi: "Gia đình tôi có 4 người."
      },

      // Nhóm 4: Động từ & Tính từ Cốt lõi (9 từ)
      {
        id: "v28", group: "g4", wordHtml: "<ruby>遅<rt>おく</rt></ruby>れる", kanji: "遅れる", reading: "おくれる", hanViet: "TRÌ", hanVietDetail: "遅 TRÌ (chậm trễ)",
        pos: "Động từ Nhóm 2", vi: "Đến muộn / Trễ", note: "Thể て: 遅れて, quá khứ: 遅れた (KHÔNG có 遅た!).",
        exHtml: "10<ruby>分<rt>ぷん</rt></ruby><ruby>遅<rt>おく</rt></ruby>れます。すみません。", exPlain: "10分遅れます。すみません。", exVi: "Tôi sẽ đến muộn 10 phút. Xin lỗi."
      },
      {
        id: "v29", group: "g4", wordHtml: "<ruby>慣<rt>な</rt></ruby>れる", kanji: "慣れる", reading: "なれる", hanViet: "QUÁN", hanVietDetail: "慣 QUÁN (quen thuộc, tập quán)",
        pos: "Động từ Nhóm 2", vi: "Quen với", note: "Luôn đi với trợ từ に: ～に慣れる.",
        exHtml: "<ruby>仕事<rt>しごと</rt></ruby>にもう<ruby>慣<rt>な</rt></ruby>れました。", exPlain: "仕事にもう慣れました。", exVi: "Tôi đã quen với công việc rồi."
      },
      {
        id: "v30", group: "g4", wordHtml: "<ruby>入<rt>い</rt></ruby>れる", kanji: "入れる", reading: "いれる", hanViet: "NHẬP", hanVietDetail: "入 NHẬP (đưa vào, dồn vào)",
        pos: "Động từ Nhóm 2", vi: "Bỏ vào / Dồn (tâm huyết)", note: "Cụm phỏng vấn: 力を入れる (ちからをいれる).",
        exHtml: "<ruby>日本語<rt>にほんご</rt></ruby>の<ruby>勉強<rt>べんきょう</rt></ruby>に<ruby>力<rt>ちから</rt></ruby>を<ruby>入<rt>い</rt></ruby>れています。", exPlain: "日本語の勉強に力を入れています。", exVi: "Tôi đang dồn tâm huyết vào việc học tiếng Nhật."
      },
      {
        id: "v31", group: "g4", wordHtml: "<ruby>待<rt>ま</rt></ruby>つ", kanji: "待つ", reading: "まつ", hanViet: "ĐÃI", hanVietDetail: "待 ĐÃI (chờ đợi)",
        pos: "Động từ Nhóm 1", vi: "Chờ đợi", note: "Thể て: 待って (まって). Nhờ chờ: 待っていただけますか.",
        exHtml: "<ruby>少<rt>すこ</rt></ruby>し<ruby>待<rt>ま</rt></ruby>っていただけますか。", exPlain: "少し待っていただけますか。", exVi: "Anh/chị chờ một chút giúp em được không ạ?"
      },
      {
        id: "v32", group: "g4", wordHtml: "<ruby>作<rt>つく</rt></ruby>る", kanji: "作る", reading: "つくる", hanViet: "TÁC", hanVietDetail: "作 TÁC (làm ra, chế tác)",
        pos: "Động từ Nhóm 1", vi: "Làm, chế tạo, tạo ra", note: "Thể て: 作って (つくって).",
        exHtml: "いいサービスを<ruby>作<rt>つく</rt></ruby>りたいです。", exPlain: "いいサービスを作りたいです。", exVi: "Tôi muốn tạo ra dịch vụ tốt."
      },
      {
        id: "v33", group: "g4", wordHtml: "<ruby>習<rt>なら</rt></ruby>う", kanji: "習う", reading: "ならう", hanViet: "TẬP", hanVietDetail: "習 TẬP (học tập từ người khác)",
        pos: "Động từ Nhóm 1", vi: "Học (từ ai đó / kỹ năng)", note: "Thể て: 習って (ならって).",
        exHtml: "<ruby>先生<rt>せんせい</rt></ruby>に<ruby>日本語<rt>にほんご</rt></ruby>を<ruby>習<rt>なら</rt></ruby>っています。", exPlain: "先生に日本語を習っています。", exVi: "Tôi đang học tiếng Nhật với thầy/cô."
      },
      {
        id: "v34", group: "g4", wordHtml: "<ruby>大変<rt>たいへん</rt></ruby>", kanji: "大変", reading: "たいへん", hanViet: "ĐẠI BIẾN", hanVietDetail: "大 ĐẠI (lớn) · 変 BIẾN (vất vả, biến cố)",
        pos: "Tính từ な", vi: "Vất vả, khó khăn", note: "Quá khứ: 大変でした.",
        exHtml: "チーム<ruby>開発<rt>かいはつ</rt></ruby>は<ruby>大変<rt>たいへん</rt></ruby>でしたが、<ruby>楽<rt>たの</rt></ruby>しかったです。", exPlain: "チーム開発は大変でしたが、楽しかったです。", exVi: "Phát triển nhóm tuy vất vả nhưng rất vui."
      },
      {
        id: "v35", group: "g4", wordHtml: "<ruby>疲<rt>つか</rt></ruby>れる", kanji: "疲れる", reading: "つかれる", hanViet: "BÌ", hanVietDetail: "疲 BÌ (mệt mỏi, bì lao)",
        pos: "Động từ Nhóm 2", vi: "Mệt mỏi", note: "Thường nói ở hiện tại/quá khứ: 疲れました.",
        exHtml: "<ruby>今日<rt>きょう</rt></ruby>はちょっと<ruby>疲<rt>つか</rt></ruby>れました。", exPlain: "今日はちょっと疲れました。", exVi: "Hôm nay tôi hơi mệt một chút."
      },
      {
        id: "v36", group: "g4", wordHtml: "<ruby>苦手<rt>にがて</rt></ruby>", kanji: "苦手", reading: "にがて", hanViet: "KHỔ THỦ", hanVietDetail: "苦 KHỔ (khổ/kém) · 手 THỦ (tay → không thuận tay)",
        pos: "Tính từ な", vi: "Kém, yếu, không giỏi", note: "Lịch sự hơn dùng 下手 (へた) khi tự nhận điểm yếu.",
        exHtml: "<ruby>会話<rt>かいわ</rt></ruby>はまだちょっと<ruby>苦手<rt>にがて</rt></ruby>です。", exPlain: "会話はまだちょっと苦手です。", exVi: "Hội thoại của tôi vẫn còn hơi kém ạ."
      },

      // Nhóm 5: Từ vựng CNTT & Phỏng vấn (9 từ)
      {
        id: "v37", group: "g5", wordHtml: "<ruby>開発<rt>かいはつ</rt></ruby>する", kanji: "開発する", reading: "かいはつする", hanViet: "KHAI PHÁT", hanVietDetail: "開 KHAI (mở) · 発 PHÁT (phát triển)",
        pos: "Động từ Nhóm 3", vi: "Phát triển (phần mềm, hệ thống)", note: "Chữ 開 (khai) khác chữ 間 (あいだ).",
        exHtml: "4<ruby>人<rt>にん</rt></ruby>でWebアプリを<ruby>開発<rt>かいはつ</rt></ruby>しました。", exPlain: "4人でWebアプリを開発しました。", exVi: "Tôi đã phát triển Web app cùng nhóm 4 người."
      },
      {
        id: "v38", group: "g5", wordHtml: "<ruby>仕様書<rt>しようしょ</rt></ruby>", kanji: "仕様書", reading: "しようしょ", hanViet: "SĨ DẠNG THƯ", hanVietDetail: "仕 SĨ (cách làm) · 様 DẠNG (kiểu mẫu) · 書 THƯ (tài liệu)",
        pos: "Danh từ", vi: "Tài liệu đặc tả kỹ thuật (spec)", note: "Chú ý chữ 書 đọc しょ (KHÔNG đọc か).",
        exHtml: "<ruby>仕様書<rt>しようしょ</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>しました。", exPlain: "仕様書を確認しました。", exVi: "Tôi đã kiểm tra tài liệu đặc tả."
      },
      {
        id: "v39", group: "g5", wordHtml: "<ruby>確認<rt>かくにん</rt></ruby>する", kanji: "確認する", reading: "かくにんする", hanViet: "XÁC NHẬN", hanVietDetail: "確 XÁC (chắc chắn) · 認 NHẬN (kiểm tra, nhìn nhận)",
        pos: "Động từ Nhóm 3", vi: "Xác nhận, kiểm tra", note: "Thể nhờ vả lịch sự: 確認していただけますか.",
        exHtml: "ログイン<ruby>機能<rt>きのう</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>していただけますか。", exPlain: "ログイン機能を確認していただけますか。", exVi: "Anh/chị kiểm tra giúp em chức năng đăng nhập được không ạ?"
      },
      {
        id: "v40", group: "g5", wordHtml: "<ruby>機能<rt>きのう</rt></ruby>", kanji: "機能", reading: "きのう", hanViet: "CƠ NĂNG", hanVietDetail: "機 CƠ (máy móc) · 能 NĂNG (khả năng/chức năng)",
        pos: "Danh từ", vi: "Chức năng (feature)", note: "Đồng âm với 昨日 (hôm qua), phân biệt theo ngữ cảnh.",
        exHtml: "ログイン<ruby>機能<rt>きのう</rt></ruby>が<ruby>終<rt>お</rt></ruby>わりました。", exPlain: "ログイン機能が終わりました。", exVi: "Chức năng đăng nhập đã làm xong rồi."
      },
      {
        id: "v41", group: "g5", wordHtml: "<ruby>質問<rt>しつもん</rt></ruby>する", kanji: "質問する", reading: "しつもんする", hanViet: "CHẤT VẤN", hanVietDetail: "質 CHẤT (hỏi vặn) · 問 VẤN (câu hỏi)",
        pos: "Động từ Nhóm 3", vi: "Đặt câu hỏi", note: "Xin phép hỏi: 質問してもよろしいでしょうか.",
        exHtml: "一つ<ruby>質問<rt>しつもん</rt></ruby>してもよろしいでしょうか。", exPlain: "一つ質問してもよろしいでしょうか。", exVi: "Em xin phép hỏi một câu có được không ạ?"
      },
      {
        id: "v42", group: "g5", wordHtml: "<ruby>理由<rt>りゆう</rt></ruby>", kanji: "理由", reading: "りゆう", hanViet: "LÝ DO", hanVietDetail: "理 LÝ (lẽ) · 由 DO (nguyên do)",
        pos: "Danh từ", vi: "Lý do", note: "Chữ 由 đọc ゆう (có trường âm).",
        exHtml: "<ruby>日本<rt>にほん</rt></ruby>で<ruby>働<rt>はたら</rt></ruby>きたい<ruby>理由<rt>りゆう</rt></ruby>は〜からです。", exPlain: "日本で働きたい理由は〜からです。", exVi: "Lý do tôi muốn làm việc ở Nhật là vì..."
      },
      {
        id: "v43", group: "g5", wordHtml: "<ruby>方法<rt>ほうほう</rt></ruby>", kanji: "方法", reading: "ほうほう", hanViet: "PHƯƠNG PHÁP", hanVietDetail: "方 PHƯƠNG (hướng) · 法 PHÁP (cách thức)",
        pos: "Danh từ", vi: "Phương pháp, cách làm", note: "2 trường âm liên tiếp: ほう・ほう.",
        exHtml: "いいサービスを<ruby>作<rt>つく</rt></ruby>る<ruby>方法<rt>ほうほう</rt></ruby>を<ruby>学<rt>まな</rt></ruby>びたいです。", exPlain: "いいサービスを作る方法を学びたいです。", exVi: "Tôi muốn học phương pháp tạo ra dịch vụ tốt."
      },
      {
        id: "v44", group: "g5", wordHtml: "<ruby>経験<rt>けいけん</rt></ruby>", kanji: "経験", reading: "けいけん", hanViet: "KINH NGHIỆM", hanVietDetail: "経 KINH (trải qua) · 験 NGHIỆM (kiểm nghiệm)",
        pos: "Danh từ / Nhóm 3", vi: "Kinh nghiệm", note: "Từ chốt trong câu ガクチカ: ～を開発した経験です.",
        exHtml: "チームで<ruby>開発<rt>かいはつ</rt></ruby>した<ruby>経験<rt>けいけん</rt></ruby>があります。", exPlain: "チームで開発した経験があります。", exVi: "Tôi có kinh nghiệm phát triển theo nhóm."
      },
      {
        id: "v45", group: "g5", wordHtml: "<ruby>力<rt>ちから</rt></ruby>", kanji: "力", reading: "ちから", hanViet: "LỰC", hanVietDetail: "力 LỰC (sức lực, tâm huyết)",
        pos: "Danh từ", vi: "Sức lực, tâm huyết", note: "Đứng một mình đọc ちから (KHÔNG đọc りょく).",
        exHtml: "<ruby>大学<rt>だいがく</rt></ruby>で<ruby>一番<rt>いちばん</rt></ruby><ruby>力<rt>ちから</rt></ruby>を<ruby>入<rt>い</rt></ruby>れたことです。", exPlain: "大学で一番力を入れたことです。", exVi: "Là điều tôi đã dồn nhiều tâm huyết nhất ở đại học."
      }
    ],

    meaningRecallQuiz: [
      { id: "mq1", viPrompt: "Tàu điện", posHint: "Danh từ (không phải 駅)", contextClue: "[ ___ ] が遅れました。", accepted: ["でんしゃ", "電車"], display: "<ruby>電車<rt>でんしゃ</rt></ruby> (でんしゃ)", hanViet: "ĐIỆN XA", reading: "でんしゃ" },
      { id: "mq2", viPrompt: "Gần đây (về địa điểm)", posHint: "Cụm từ nơi chốn (không phải 最近)", contextClue: "[ ___ ] に病院はありますか。", accepted: ["このちかく", "この近く", "ちかく", "近く"], display: "この<ruby>近<rt>ちか</rt></ruby>く (このちかく)", hanViet: "CẬN", reading: "このちかく" },
      { id: "mq3", viPrompt: "Bệnh viện", posHint: "Danh từ", contextClue: "この近くに [ ___ ] はありますか。", accepted: ["びょういん", "病院"], display: "<ruby>病院<rt>びょういん</rt></ruby> (びょういん)", hanViet: "BỆNH VIỆN", reading: "びょういん" },
      { id: "mq4", viPrompt: "Nửa năm", posHint: "Danh từ thời gian", contextClue: "ちょうど [ ___ ] です。", accepted: ["はんとし", "半年"], display: "<ruby>半年<rt>はんとし</rt></ruby> (はんとし)", hanViet: "BÁN NIÊN", reading: "はんとし" },
      { id: "mq5", viPrompt: "Cuộc sống, sinh hoạt", posHint: "Danh từ", contextClue: "日本の [ ___ ] に慣れましたか。", accepted: ["せいかつ", "生活"], display: "<ruby>生活<rt>せいかつ</rt></ruby> (せいかつ)", hanViet: "SINH HOẠT", reading: "せいかつ" },
      { id: "mq6", viPrompt: "Trường chuyên môn", posHint: "Danh từ", contextClue: "[ ___ ] に通っています。", accepted: ["せんもんがっこう", "専門学校"], display: "<ruby>専門学校<rt>せんもんがっこう</rt></ruby> (せんもんがっこう)", hanViet: "CHUYÊN MÔN HỌC HIỆU", reading: "せんもんがっこう" },
      { id: "mq7", viPrompt: "Đi học / đi làm đều đặn (thể từ điển)", posHint: "Động từ Nhóm 1", contextClue: "毎日、大学に [ ___ ]。", accepted: ["かよう", "通う"], display: "<ruby>通<rt>かよ</rt></ruby>う (かよう)", hanViet: "THÔNG", reading: "かよう" },
      { id: "mq8", viPrompt: "Làm việc (thể từ điển)", posHint: "Động từ Nhóm 1", contextClue: "日本の会社で [ ___ ] たいです。", accepted: ["はたらく", "働く"], display: "<ruby>働<rt>はたら</rt></ruby>く (はたらく)", hanViet: "ĐỘNG", reading: "はたらく" },
      { id: "mq9", viPrompt: "Bận rộn", posHint: "Tính từ い", contextClue: "仕事はとても [ ___ ] です。", accepted: ["いそがしい", "忙しい"], display: "<ruby>忙<rt>いそが</rt></ruby>しい (いそがしい)", hanViet: "MANG", reading: "いそがしい" },
      { id: "mq10", viPrompt: "Tốt bụng, nhiệt tình", posHint: "Tính từ な", contextClue: "みんな [ ___ ] です。", accepted: ["しんせつ", "親切"], display: "<ruby>親切<rt>しんせつ</rt></ruby> (しんせつ)", hanViet: "THÂN THIẾT", reading: "しんせつ" },
      { id: "mq11", viPrompt: "Sở thích", posHint: "Danh từ", contextClue: "[ ___ ] は映画を見ることです。", accepted: ["しゅみ", "趣味"], display: "<ruby>趣味<rt>しゅみ</rt></ruby> (しゅみ)", hanViet: "THÚ VỊ", reading: "しゅみ" },
      { id: "mq12", viPrompt: "Chụp ảnh (cả cụm từ điển)", posHint: "Cụm động từ", contextClue: "旅行で [ ___ ] のが好きです。", accepted: ["しゃしんをとる", "写真を撮る"], display: "<ruby>写真<rt>しゃしん</rt></ruby>を<ruby>撮<rt>と</rt></ruby>る (しゃしんをとる)", hanViet: "TẢ CHÂN · TOÁT", reading: "しゃしんをとる" },
      { id: "mq13", viPrompt: "Nhà thể chất", posHint: "Danh từ", contextClue: "市の [ ___ ] でバドミントンをします。", accepted: ["たいいくかん", "体育館"], display: "<ruby>体育館<rt>たいいくかん</rt></ruby> (たいいくかん)", hanViet: "THỂ DỤC QUÁN", reading: "たいいくかん" },
      { id: "mq14", viPrompt: "Đi ra ngoài (thể từ điển)", posHint: "Động từ Nhóm 2", contextClue: "[ ___ ] のはあまり好きじゃありません。", accepted: ["でかける", "出かける"], display: "<ruby>出<rt>で</rt></ruby>かける (でかける)", hanViet: "XUẤT", reading: "でかける" },
      { id: "mq15", viPrompt: "Đến muộn / Trễ (thể từ điển)", posHint: "Động từ Nhóm 2", contextClue: "電車が [ ___ ] ので、10分遅れます。", accepted: ["おくれる", "遅れる"], display: "<ruby>遅<rt>おく</rt></ruby>れる (おくれる)", hanViet: "TRÌ", reading: "おくれる" },
      { id: "mq16", viPrompt: "Quen với (thể từ điển)", posHint: "Động từ Nhóm 2", contextClue: "日本の生活に [ ___ ]。", accepted: ["なれる", "慣れる"], display: "<ruby>慣<rt>な</rt></ruby>れる (なれる)", hanViet: "QUÁN", reading: "なれる" },
      { id: "mq17", viPrompt: "Vất vả, khó khăn", posHint: "Tính từ な", contextClue: "毎日、とても [ ___ ] です。", accepted: ["たいへん", "大変"], display: "<ruby>大変<rt>たいへん</rt></ruby> (たいへん)", hanViet: "ĐẠI BIẾN", reading: "たいへん" },
      { id: "mq18", viPrompt: "Kém, yếu (tự nhận điểm yếu lịch sự)", posHint: "Tính từ な", contextClue: "会話はまだちょっと [ ___ ] です。", accepted: ["にがて", "苦手"], display: "<ruby>苦手<rt>にがて</rt></ruby> (にがて)", hanViet: "KHỔ THỦ", reading: "にがて" },
      { id: "mq19", viPrompt: "Phát triển (phần mềm/app, bỏ する)", posHint: "Danh từ / Nhóm 3", contextClue: "Webアプリを [ ___ ] します。", accepted: ["かいはつ", "開発", "かいはつする", "開発する"], display: "<ruby>開発<rt>かいはつ</rt></ruby>(する)", hanViet: "KHAI PHÁT", reading: "かいはつする" },
      { id: "mq20", viPrompt: "Tài liệu đặc tả kỹ thuật (spec)", posHint: "Danh từ", contextClue: "[ ___ ] を確認しました。", accepted: ["しようしょ", "仕様書"], display: "<ruby>仕様書<rt>しようしょ</rt></ruby> (しようしょ)", hanViet: "SĨ DẠNG THƯ", reading: "しようしょ" },
      { id: "mq21", viPrompt: "Xác nhận, kiểm tra (bỏ する)", posHint: "Danh từ / Nhóm 3", contextClue: "[ ___ ] していただけますか。", accepted: ["かくにん", "確認", "かくにんする", "確認する"], display: "<ruby>確認<rt>かくにん</rt></ruby>(する)", hanViet: "XÁC NHẬN", reading: "かくにんする" },
      { id: "mq22", viPrompt: "Chức năng (feature)", posHint: "Danh từ", contextClue: "ログイン [ ___ ] が終わりました。", accepted: ["きのう", "機能"], display: "<ruby>機能<rt>きのう</rt></ruby> (きのう)", hanViet: "CƠ NĂNG", reading: "きのう" },
      { id: "mq23", viPrompt: "Đặt câu hỏi / Câu hỏi (bỏ する)", posHint: "Danh từ / Nhóm 3", contextClue: "[ ___ ] してもよろしいでしょうか。", accepted: ["しつもん", "質問", "しつもんする", "質問する"], display: "<ruby>質問<rt>しつもん</rt></ruby>(する)", hanViet: "CHẤT VẤN", reading: "しつもんする" },
      { id: "mq24", viPrompt: "Lý do", posHint: "Danh từ", contextClue: "日本で働きたい [ ___ ] は〜からです。", accepted: ["りゆう", "理由"], display: "<ruby>理由<rt>りゆう</rt></ruby> (りゆう)", hanViet: "LÝ DO", reading: "りゆう" },
      { id: "mq25", viPrompt: "Kinh nghiệm", posHint: "Danh từ", contextClue: "Webアプリを開発した [ ___ ] です。", accepted: ["けいけん", "経験"], display: "<ruby>経験<rt>けいけん</rt></ruby> (けいけん)", hanViet: "KINH NGHIỆM", reading: "けいけん" }
    ],

    counterStations: [
      {
        id: "st_people",
        title: "Trạm A · 3 Cách Đọc Chữ「人」(ひと / ～にん / ～じん)",
        desc: "Phân biệt tuyệt đối: đếm người 1–4 dùng ひとり・ふたり・さんにん・よにん; quốc tịch dùng ～じん.",
        audioFile: null,
        items: [
          { jp: "人", reading: "ひと", vi: "Con người", trap: false },
          { jp: "1人", reading: "ひとり", vi: "1 người", trap: true },
          { jp: "2人", reading: "ふたり", vi: "2 người", trap: true },
          { jp: "3人", reading: "さんにん", vi: "3 người", trap: false },
          { jp: "4人", reading: "よにん", vi: "4 người (CẤM よんにん)", trap: true },
          { jp: "ベトナム人", reading: "べとなむじん", vi: "Người Việt Nam", trap: false },
          { jp: "日本人", reading: "にほんじん", vi: "Người Nhật Bản", trap: false }
        ]
      },
      {
        id: "st_time",
        title: "Trạm B · Giờ & Đếm Phút (～時 / ～分)",
        desc: "Băng gốc Irodori A1 Bài 9. Chú ý biến âm p/f ở 1, 3, 6, 8, 10 phút và phân biệt 10分 (じゅっぷん) với 十分 (じゅうぶん).",
        audioFile: "X_[09-01]_kotoba1.mp3",
        items: [
          { jp: "4時", reading: "よじ", vi: "4 giờ (KHÔNG よんじ)", trap: true },
          { jp: "7時", reading: "しちじ", vi: "7 giờ", trap: false },
          { jp: "9時", reading: "くじ", vi: "9 giờ (KHÔNG きゅうじ)", trap: true },
          { jp: "1分", reading: "いっぷん", vi: "1 phút", trap: true },
          { jp: "3分", reading: "さんぷん", vi: "3 phút", trap: false },
          { jp: "5分", reading: "ごふん", vi: "5 phút", trap: false },
          { jp: "6分", reading: "ろっぷん", vi: "6 phút", trap: true },
          { jp: "8分", reading: "はっぷん", vi: "8 phút", trap: true },
          { jp: "10分", reading: "じゅっぷん", vi: "10 phút (≠ 十分 じゅうぶん)", trap: true },
          { jp: "15分", reading: "じゅうごふん", vi: "15 phút", trap: false },
          { jp: "30分 / 半", reading: "さんじゅっぷん / はん", vi: "30 phút / rưỡi", trap: false }
        ]
      },
      {
        id: "st_months",
        title: "Trạm C · Đếm Tháng, Năm & Mốc Quá Khứ",
        desc: "Băng gốc Irodori SC1 Bài 1. Chú ý 4年 đọc là よねん (KHÔNG よんねん) và 1/6/10か月.",
        audioFile: "Y_[01-11]_katachi2-1.mp3",
        secondaryAudioFile: "Y_[01-12]_katachi2-2.mp3",
        items: [
          { jp: "1か月", reading: "いっかげつ", vi: "1 tháng", trap: true },
          { jp: "6か月", reading: "ろっかげつ", vi: "6 tháng", trap: true },
          { jp: "10か月", reading: "じゅっかげつ", vi: "10 tháng", trap: true },
          { jp: "半年", reading: "はんとし", vi: "Nửa năm", trap: true },
          { jp: "1年", reading: "いちねん", vi: "1 năm", trap: false },
          { jp: "4年", reading: "よねん", vi: "4 năm (CẤM よんねん)", trap: true },
          { jp: "先週", reading: "せんしゅう", vi: "Tuần trước", trap: false },
          { jp: "先月", reading: "せんげつ", vi: "Tháng trước", trap: false },
          { jp: "去年", reading: "きょねん", vi: "Năm ngoái", trap: false }
        ]
      },
      {
        id: "st_ages",
        title: "Trạm D · Số Đếm & Tuổi (1–99歳)",
        desc: "Băng gốc Irodori A1 Bài 4 (số đếm 1–20 và biến âm tuổi).",
        audioFile: "X_[04-10]_katachi2_number1.mp3",
        secondaryAudioFile: "X_[04-11]_katachi2_age1.mp3",
        items: [
          { jp: "1歳", reading: "いっさい", vi: "1 tuổi", trap: true },
          { jp: "8歳", reading: "はっさい", vi: "8 tuổi", trap: true },
          { jp: "10歳", reading: "じゅっさい", vi: "10 tuổi", trap: true },
          { jp: "20歳", reading: "はたち", vi: "20 tuổi (đặc biệt)", trap: true },
          { jp: "25歳", reading: "にじゅうごさい", vi: "25 tuổi", trap: false }
        ]
      },
      {
        id: "st_jobs_hobbies",
        title: "Trạm E · Từ Vựng Công Việc & Sở Thích (Băng Gốc Bài 1–2)",
        desc: "Nghe băng từ vựng Bài 1 & Bài 2 để tai quen âm đọc tự nhiên.",
        audioFile: "Y_[01-16]_kotoba1.mp3",
        secondaryAudioFile: "Y_[02-01]_kotoba1.mp3",
        items: [
          { jp: "工場で働く", reading: "こうじょうではたらく", vi: "Làm ở nhà máy", trap: false },
          { jp: "介護の仕事", reading: "かいごのしごと", vi: "Công việc hộ lý", trap: false },
          { jp: "野菜を作る", reading: "やさいをつくる", vi: "Trồng rau", trap: false },
          { jp: "映画を見る", reading: "えいがをみる", vi: "Xem phim", trap: false },
          { jp: "音楽を聞く", reading: "おんがくをきく", vi: "Nghe nhạc", trap: false },
          { jp: "写真を撮る", reading: "しゃしんをとる", vi: "Chụp ảnh", trap: true },
          { jp: "旅行をする", reading: "りょこうをする", vi: "Đi du lịch", trap: false }
        ]
      }
    ],

    readingQuiz: [
      { id: "rq1", prompt: "4人", hint: "Số đếm 4 người", hanViet: "TỨ NHÂN", answer: "よにん", explain: "4人 đọc là よにん (tuyệt đối không đọc よんにん hay 4ひと)." },
      { id: "rq2", prompt: "1人", hint: "1 người", hanViet: "NHẤT NHÂN", answer: "ひとり", explain: "1人 đọc là ひとり." },
      { id: "rq3", prompt: "2人", hint: "2 người", hanViet: "NHỊ NHÂN", answer: "ふたり", explain: "2人 đọc là ふたり." },
      { id: "rq4", prompt: "日本人", hint: "Người Nhật Bản", hanViet: "NHẬT BẢN NHÂN", answer: "にほんじん", explain: "Quốc tịch dùng ～じん → にほんじん." },
      { id: "rq5", prompt: "4年", hint: "4 năm", hanViet: "TỨ NIÊN", answer: "よねん", explain: "4年 đọc là よねん (không đọc よんねん)." },
      { id: "rq6", prompt: "半年", hint: "Nửa năm", hanViet: "BÁN NIÊN", answer: "はんとし", explain: "半年 đọc là はんとし." },
      { id: "rq7", prompt: "1か月", hint: "Khoảng thời gian 1 tháng", hanViet: "NHẤT CÁ NGUYỆT", answer: "いっかげつ", explain: "1か月 đọc là いっかげつ." },
      { id: "rq8", prompt: "6か月", hint: "Khoảng thời gian 6 tháng", hanViet: "LỤC CÁ NGUYỆT", answer: "ろっかげつ", explain: "6か月 đọc là ろっかげつ." },
      { id: "rq9", prompt: "10か月", hint: "Khoảng thời gian 10 tháng", hanViet: "THẬP CÁ NGUYỆT", answer: "じゅっかげつ", alts: ["じっかげつ"], explain: "10か月 đọc là じゅっかげつ." },
      { id: "rq10", prompt: "10分", hint: "10 phút", hanViet: "THẬP PHÂN (phút)", answer: "じゅっぷん", alts: ["じっぷん"], explain: "10分 có xúc âm っ và biến âm ぷん → じゅっぷん." },
      { id: "rq11", prompt: "十分", hint: "Đầy đủ (phân biệt với 10 phút)", hanViet: "THẬP PHÂN (đầy đủ)", answer: "じゅうぶん", explain: "十分 (đầy đủ) đọc là じゅうぶん." },
      { id: "rq12", prompt: "4時", hint: "4 giờ", hanViet: "TỨ THỜI", answer: "よじ", explain: "4時 đọc là よじ (không đọc よんじ)." },
      { id: "rq13", prompt: "9時", hint: "9 giờ", hanViet: "CỬU THỜI", answer: "くじ", explain: "9時 đọc là くじ (không đọc きゅうじ)." },
      { id: "rq14", prompt: "8歳", hint: "8 tuổi", hanViet: "BÁT TUẾ", answer: "はっさい", explain: "8歳 có xúc âm → はっさい." },
      { id: "rq15", prompt: "20歳", hint: "20 tuổi", hanViet: "NHỊ THẬP TUẾ", answer: "はたち", alts: ["にじゅっさい"], explain: "20歳 đọc đặc biệt là はたち." },
      { id: "rq16", prompt: "去年", hint: "Năm ngoái", hanViet: "KHỨ NIÊN", answer: "きょねん", explain: "去年 = きょねん." },
      { id: "rq17", prompt: "先月", hint: "Tháng trước", hanViet: "TIÊN NGUYỆT", answer: "せんげつ", explain: "先月 = せんげつ." },
      { id: "rq18", prompt: "仕様書", hint: "Tài liệu đặc tả (spec)", hanViet: "SĨ DẠNG THƯ", answer: "しようしょ", explain: "仕様書 = し + よう + しょ." },
      { id: "rq19", prompt: "確認", hint: "Xác nhận, kiểm tra", hanViet: "XÁC NHẬN", answer: "かくにん", explain: "確認 = かくにん." },
      { id: "rq20", prompt: "開発", hint: "Phát triển phần mềm", hanViet: "KHAI PHÁT", answer: "かいはつ", explain: "開発 = かいはつ." },
      { id: "rq21", prompt: "力を入れた", hint: "Đã dồn tâm huyết vào", hanViet: "LỰC · NHẬP", answer: "ちからをいれた", explain: "力 đọc ちから, 入れた đọc いれた." },
      { id: "rq22", prompt: "電車が遅れた", hint: "Tàu điện bị trễ", hanViet: "ĐIỆN XA · TRÌ", answer: "でんしゃがおくれた", explain: "電車 = でんしゃ, 遅れた = おくれた." },
      { id: "rq23", prompt: "この近く", hint: "Gần đây (địa điểm)", hanViet: "CẬN", answer: "このちかく", explain: "近く = ちかく." },
      { id: "rq24", prompt: "昨日", hint: "Hôm qua", hanViet: "TẠC NHẬT", answer: "きのう", explain: "昨日 = きのう." },
      { id: "rq25", prompt: "機能", hint: "Chức năng phần mềm", hanViet: "CƠ NĂNG", answer: "きのう", explain: "機能 cũng đọc là きのう." },
      { id: "rq26", prompt: "質問", hint: "Câu hỏi", hanViet: "CHẤT VẤN", answer: "しつもん", explain: "質問 = しつもん." },
      { id: "rq27", prompt: "専門学校に通う", hint: "Theo học trường chuyên môn", hanViet: "CHUYÊN MÔN HỌC HIỆU · THÔNG", answer: "せんもんがっこうにかよう", explain: "専門学校 = せんもんがっこう, 通う = かよう." },
      { id: "rq28", prompt: "生活に慣れる", hint: "Quen với cuộc sống", hanViet: "SINH HOẠT · QUÁN", answer: "せいかつになれる", explain: "生活 = せいかつ, 慣れる = なれる." },
      { id: "rq29", prompt: "忙しい", hint: "Bận rộn", hanViet: "MANG", answer: "いそがしい", explain: "忙しい = いそがしい." },
      { id: "rq30", prompt: "大変", hint: "Vất vả", hanViet: "ĐẠI BIẾN", answer: "たいへん", explain: "大変 = たいへん." },
      { id: "rq31", prompt: "親切", hint: "Tốt bụng, nhiệt tình", hanViet: "THÂN THIẾT", answer: "しんせつ", explain: "親切 = しんせつ." },
      { id: "rq32", prompt: "趣味", hint: "Sở thích", hanViet: "THÚ VỊ", answer: "しゅみ", explain: "趣味 = しゅみ." },
      { id: "rq33", prompt: "音楽を聞く", hint: "Nghe nhạc", hanViet: "ÂM NHẠC · VĂN", answer: "おんがくをきく", explain: "音楽 = おんがく, 聞く = きく." },
      { id: "rq34", prompt: "写真を撮る", hint: "Chụp ảnh", hanViet: "TẢ CHÂN · TOÁT", answer: "しゃしんをとる", explain: "写真 = しゃしん, 撮る = とる." },
      { id: "rq35", prompt: "夕方出かける", hint: "Chiều tối đi ra ngoài", hanViet: "TỊCH PHƯƠNG · XUẤT", answer: "ゆうがたでかける", explain: "夕方 = ゆうがた, 出かける = でかける." },
      { id: "rq36", prompt: "開発の経験", hint: "Kinh nghiệm phát triển", hanViet: "KHAI PHÁT · KINH NGHIỆM", answer: "かいはつのけいけん", explain: "開発 = かいはつ, 経験 = けいけん." }
    ]
  },

  grammarSession: {
    eyebrow: "CA 2 · 90 PHÚT · NỀN TẢNG CÚ PHÁP",
    title: "Khung Xương Câu, Chia Thể & Trợ Từ Lõi",
    subtitle:
      "Áp dụng 45 từ vừa học ở Ca 1 vào 36 bài luyện chia thể/trợ từ và 5 câu tự viết về bản thân.",

    spineNodes: [
      { label: "Chủ ngữ", particle: "は", example: "私は" },
      { label: "Thời gian", particle: "(に)", example: "昨日 / 9時に" },
      { label: "Địa điểm", particle: "で / に", example: "大学で" },
      { label: "Tân ngữ", particle: "を", example: "ITを" },
      { label: "ĐỘNG TỪ CHỐT CUỐI CÂU", particle: "ます / ています", example: "勉強しています。", anchor: true }
    ],

    autopsies: [
      {
        bad: "昨日はお腹が痛い、最近どこ病院ですか",
        good:
          "<ruby>昨日<rt>きのう</rt></ruby>の<ruby>夜<rt>よる</rt></ruby>からお<ruby>腹<rt>なか</rt></ruby>が<ruby>痛<rt>いた</rt></ruby>いんですが、この<ruby>近<rt>ちか</rt></ruby>くに<ruby>病院<rt>びょういん</rt></ruby>はありますか。",
        goodPlain: "昨日の夜からお腹が痛いんですが、この近くに病院はありますか。",
        explain:
          "3 lỗi cần sửa ngay: (1)「から」đánh dấu mốc bắt đầu 'từ tối qua' (không dùng は). (2)「最近」chỉ thời gian 'dạo gần đây', còn gần về địa điểm phải là「この近く」. (3) Hỏi sự tồn tại địa điểm dùng「[nơi]に [vật]はありますか」."
      },
      {
        bad: "終わった、チェックしましょう",
        good:
          "ログイン<ruby>機能<rt>きのう</rt></ruby>が<ruby>終<rt>お</rt></ruby>わりましたので、<ruby>確認<rt>かくにん</rt></ruby>していただけますか。",
        goodPlain: "ログイン機能が終わりましたので、確認していただけますか。",
        explain:
          "2 lỗi chí mạng nơi công sở: (1) Dùng「終わった」với cấp trên là thiếu lịch sự (phải dùng 丁寧体「終わりました」). (2)「～ましょう」là 'chúng ta cùng làm đi' (ngang hàng/bề trên). Nhờ sếp/senpai kiểm tra giúp phải dùng「V-ていただけますか / V-てもらえますか」."
      },
      {
        bad: "質問してもよろしいでしょうか (bạn dịch thành: 'nếu chưa hiểu hãy hỏi')",
        good:
          "<ruby>質問<rt>しつもん</rt></ruby>してもよろしいでしょうか。",
        goodPlain: "質問してもよろしいでしょうか。",
        explain:
          "Đảo ngược 180° chủ thể:「V-てもいいですか / V-てもよろしいでしょうか」luôn là 'TÔI làm V có được không ạ?' (xin phép). Không bao giờ là câu mệnh lệnh bảo người khác làm."
      }
    ],

    particles: [
      { p: "は (wa)", role: "Đánh dấu chủ đề câu", ex: "<ruby>私<rt>わたし</rt></ruby>は<ruby>学生<rt>がくせい</rt></ruby>です。" },
      { p: "が (ga)", role: "Đi với tính từ sở thích (好き・苦手) và năng lực/tồn tại (分かる・できる・ある)", ex: "ゲームをするのが<ruby>好<rt>す</rt></ruby>きです。" },
      { p: "を (o)", role: "Tân ngữ chịu tác động trực tiếp của hành động", ex: "Webアプリを<ruby>開発<rt>かいはつ</rt></ruby>しています。" },
      { p: "で", role: "Nơi diễn ra hành động / Phương tiện", ex: "<ruby>大学<rt>だいがく</rt></ruby>でITを<ruby>勉強<rt>べんきょう</rt></ruby>しています。" },
      { p: "に", role: "Nơi tồn tại (ある/いる) · Thời điểm có số · Đích của 慣れる / 通う", ex: "<ruby>日本<rt>にほん</rt></ruby>の<ruby>生活<rt>せいかつ</rt></ruby>に<ruby>慣<rt>な</rt></ruby>れました。" },
      { p: "と", role: "Cùng làm với ai / Nối danh từ ('và')", ex: "<ruby>友<rt>とも</rt></ruby>だちとバドミントンをします。" },
      { p: "から / まで", role: "Mốc bắt đầu ('từ...') và kết thúc ('đến...')", ex: "<ruby>昨日<rt>きのう</rt></ruby>の<ruby>夜<rt>よる</rt></ruby>から<ruby>痛<rt>いた</rt></ruby>いです。" },
      { p: "ので", role: "Vì... nên... (nêu nguyên nhân lịch sự)", ex: "<ruby>電車<rt>でんしゃ</rt></ruby>が<ruby>遅<rt>おく</rt></ruby>れたので、10<ruby>分<rt>ぷん</rt></ruby><ruby>遅<rt>おく</rt></ruby>れます。" }
    ],

    adjTable: [
      {
        type: "Tính từ い (khẳng định)",
        present: "<ruby>痛<rt>いた</rt></ruby>いです · <ruby>忙<rt>いそが</rt></ruby>しいです",
        past: "<ruby>痛<rt>いた</rt></ruby>かったです · <ruby>忙<rt>いそが</rt></ruby>しかったです",
        note: "Bỏ い thêm かった + です"
      },
      {
        type: "Tính từ い (phủ định)",
        present: "<ruby>痛<rt>いた</rt></ruby>くないです · <ruby>忙<rt>いそが</rt></ruby>しくないです",
        past: "<ruby>痛<rt>いた</rt></ruby>くなかったです · <ruby>忙<rt>いそが</rt></ruby>しくなかったです",
        note: "Bỏ い thêm くない / くなかった"
      },
      {
        type: "Tính từ な / Danh từ (khẳng định)",
        present: "<ruby>好<rt>す</rt></ruby>きです · <ruby>大変<rt>たいへん</rt></ruby>です",
        past: "<ruby>好<rt>す</rt></ruby>きでした · <ruby>大変<rt>たいへん</rt></ruby>でした",
        note: "Thay です bằng でした"
      },
      {
        type: "Tính từ な / Danh từ (phủ định)",
        present: "<ruby>好<rt>す</rt></ruby>きじゃありません",
        past: "<ruby>好<rt>す</rt></ruby>きじゃありませんでした",
        note: "Hoặc じゃないです / じゃなかったです"
      }
    ],

    verbGroups: [
      {
        group: "Nhóm 1 (五段)",
        rule: "Âm trước ます thuộc cột い (い・ち・り → って / み・び・に → んで / き → いて / ぎ → いで / し → して)",
        examples: [
          "<ruby>言<rt>い</rt></ruby>います → <ruby>言<rt>い</rt></ruby>って",
          "<ruby>待<rt>ま</rt></ruby>ちます → <ruby>待<rt>ま</rt></ruby>って",
          "<ruby>作<rt>つく</rt></ruby>ります → <ruby>作<rt>つく</rt></ruby>って",
          "<ruby>読<rt>よ</rt></ruby>みます → <ruby>読<rt>よ</rt></ruby>んで",
          "<ruby>働<rt>はたら</rt></ruby>きます → <ruby>働<rt>はたら</rt></ruby>いて",
          "<ruby>行<rt>い</rt></ruby>きます → <ruby>行<rt>い</rt></ruby>って (Ngoại lệ!)"
        ]
      },
      {
        group: "Nhóm 2 (一段)",
        rule: "Đa số âm trước ます thuộc cột え (+ vài từ cột い như 見ます). Chỉ việc bỏ ます + て",
        examples: [
          "<ruby>遅<rt>おく</rt></ruby>れます → <ruby>遅<rt>おく</rt></ruby>れて",
          "<ruby>慣<rt>な</rt></ruby>れます → <ruby>慣<rt>な</rt></ruby>れて",
          "<ruby>入<rt>い</rt></ruby>れます → <ruby>入<rt>い</rt></ruby>れて",
          "<ruby>見<rt>み</rt></ruby>ます → <ruby>見<rt>み</rt></ruby>て"
        ]
      },
      {
        group: "Nhóm 3 (Bất quy tắc)",
        rule: "Chỉ có 2 động từ gốc: する và 来る (くる)",
        examples: [
          "します → して",
          "<ruby>勉強<rt>べんきょう</rt></ruby>します → <ruby>勉強<rt>べんきょう</rt></ruby>して",
          "<ruby>確認<rt>かくにん</rt></ruby>します → <ruby>確認<rt>かくにん</rt></ruby>して",
          "<ruby>来<rt>き</rt></ruby>ます (<ruby>来<rt>く</rt></ruby>る) → <ruby>来<rt>き</rt></ruby>て"
        ]
      }
    ],

    corePatterns: [
      {
        formula: "V-ています",
        meaning: "Nghề nghiệp, việc học, dự án đang làm hiện tại",
        ex: "<ruby>大学<rt>だいがく</rt></ruby>でITを<ruby>勉強<rt>べんきょう</rt></ruby>しています。",
        exPlain: "大学でITを勉強しています。"
      },
      {
        formula: "V1-て、そのあと V2",
        meaning: "Kể chuỗi hành động theo trình tự thời gian ('Làm V1 rồi sau đó làm V2')",
        ex: "スポーツをして、そのあとご飯を<ruby>食<rt>た</rt></ruby>べます。",
        exPlain: "スポーツをして、そのあとご飯を食べます。"
      },
      {
        formula: "V-ていただけますか / もよろしいでしょうか",
        meaning: "Nhờ cấp trên giúp đỡ / Xin phép lịch sự nơi công sở",
        ex: "コードを<ruby>確認<rt>かくにん</rt></ruby>していただけますか。",
        exPlain: "コードを確認していただけますか。"
      },
      {
        formula: "[Khoảng] になります / [Mốc] に～ました",
        meaning: "Nói khoảng thời gian tích lũy vs thời điểm cụ thể trong quá khứ",
        ex: "<ruby>日本語<rt>にほんご</rt></ruby>を<ruby>勉強<rt>べんきょう</rt></ruby>して1<ruby>年<rt>ねん</rt></ruby>になります。",
        exPlain: "日本語を勉強して1年になります。"
      },
      {
        formula: "V-ること / V-るの",
        meaning: "Danh từ hóa động từ để nói sở thích (趣味は V-ることです · V-るのが好きです)",
        ex: "<ruby>趣味<rt>しゅみ</rt></ruby>は<ruby>映画<rt>えいが</rt></ruby>を<ruby>見<rt>み</rt></ruby>ることです。",
        exPlain: "趣味は映画を見ることです。"
      }
    ],

    verbDrills: [
      { id: "vd1", stage: "Cấp 1 · Thể て", prompt: "言います (言う · nói)", target: "Chia sang thể て", accepted: ["いって", "言って"], reading: "いって", display: "<ruby>言<rt>い</rt></ruby>って", note: "Nhóm 1 đuôi い → って." },
      { id: "vd2", stage: "Cấp 1 · Thể て", prompt: "待ちます (待つ · chờ)", target: "Chia sang thể て", accepted: ["まって", "待って"], reading: "まって", display: "<ruby>待<rt>ま</rt></ruby>って", note: "Nhóm 1 đuôi ち → って." },
      { id: "vd3", stage: "Cấp 1 · Thể て", prompt: "作ります (作る · làm / tạo ra)", target: "Chia sang thể て", accepted: ["つくって", "作って"], reading: "つくって", display: "<ruby>作<rt>つく</rt></ruby>って", note: "Nhóm 1 đuôi り → って." },
      { id: "vd4", stage: "Cấp 1 · Thể て", prompt: "働きます (働く · làm việc)", target: "Chia sang thể て", accepted: ["はたらいて", "働いて"], reading: "はたらいて", display: "<ruby>働<rt>はたら</rt></ruby>いて", note: "Nhóm 1 đuôi き → いて." },
      { id: "vd5", stage: "Cấp 1 · Thể て", prompt: "行きます (行く · đi — Ngoại lệ!)", target: "Chia sang thể て", accepted: ["いって", "行って"], reading: "いって", display: "<ruby>行<rt>い</rt></ruby>って", note: "Ngoại lệ duy nhất của đuôi き: 行きます → 行って." },
      { id: "vd6", stage: "Cấp 1 · Thể て", prompt: "読みます (読む · đọc)", target: "Chia sang thể て", accepted: ["よんで", "読んで"], reading: "よんで", display: "<ruby>読<rt>よ</rt></ruby>んで", note: "Nhóm 1 đuôi み → んで." },
      { id: "vd7", stage: "Cấp 1 · Thể て", prompt: "話します (話す · nói chuyện)", target: "Chia sang thể て", accepted: ["はなして", "話して"], reading: "はなして", display: "<ruby>話<rt>はな</rt></ruby>して", note: "Nhóm 1 đuôi し → して." },
      { id: "vd8", stage: "Cấp 1 · Thể て", prompt: "遅れます (遅れる · bị trễ)", target: "Chia sang thể て (Nhóm 2)", accepted: ["おくれて", "遅れて"], reading: "おくれて", display: "<ruby>遅<rt>おく</rt></ruby>れて", note: "Nhóm 2: bỏ ます + て." },
      { id: "vd9", stage: "Cấp 1 · Thể て", prompt: "入れます (入れる · bỏ vào / dồn sức)", target: "Chia sang thể て (Nhóm 2)", accepted: ["いれて", "入れて"], reading: "いれて", display: "<ruby>入<rt>い</rt></ruby>れて", note: "Nhóm 2: bỏ ます + て (đọc いれて)." },
      { id: "vd10", stage: "Cấp 1 · Thể て", prompt: "慣れます (慣れる · quen với)", target: "Chia sang thể て (Nhóm 2)", accepted: ["なれて", "慣れて"], reading: "なれて", display: "<ruby>慣<rt>な</rt></ruby>れて", note: "Nhóm 2: bỏ ます + て." },
      { id: "vd11", stage: "Cấp 1 · Thể て", prompt: "来ます (来る · đến)", target: "Chia sang thể て (Nhóm 3)", accepted: ["きて", "来て"], reading: "きて", display: "<ruby>来<rt>き</rt></ruby>て", note: "Nhóm 3: 来ます → 来て (きて)." },
      { id: "vd12", stage: "Cấp 1 · Thể て", prompt: "確認します (確認する · xác nhận)", target: "Ghép nhờ vả lịch sự: 'Anh/chị xác nhận giúp em được không?'", accepted: ["かくにんしていただけますか", "確認していただけますか", "かくにんしてもらえますか", "確認してもらえますか"], reading: "かくにんしていただけますか", display: "<ruby>確認<rt>かくにん</rt></ruby>していただけますか", note: "Nhóm 3 確認して + いただけますか." },
      { id: "vd13", stage: "Cấp 1 · Thể て", prompt: "質問します (質問する · đặt câu hỏi)", target: "Ghép xin phép: 'Em xin phép hỏi có được không ạ?'", accepted: ["しつもんしてもよろしいでしょうか", "質問してもよろしいでしょうか", "しつもんしてもいいですか", "質問してもいいですか"], reading: "しつもんしてもよろしいでしょうか", display: "<ruby>質問<rt>しつもん</rt></ruby>してもよろしいでしょうか", note: "Nhóm 3 質問して + もよろしいでしょうか." },
      { id: "vd14", stage: "Cấp 1 · Thể て", prompt: "勉強します (勉強する · học)", target: "Ghép trạng thái hiện tại: 'Đang học'", accepted: ["べんきょうしています", "勉強しています"], reading: "べんきょうしています", display: "<ruby>勉強<rt>べんきょう</rt></ruby>しています", note: "V-ています chỉ việc đang theo học." },

      { id: "vd15", stage: "Cấp 2 · V-ること & Tính từ", prompt: "見ます (見る · xem)", target: "Đổi sang V-ること ('việc xem')", accepted: ["みること", "見ること"], reading: "みること", display: "<ruby>見<rt>み</rt></ruby>ること", note: "Thể từ điển 見る + こと." },
      { id: "vd16", stage: "Cấp 2 · V-ること & Tính từ", prompt: "聞きます (聞く · nghe)", target: "Đổi sang V-ること ('việc nghe')", accepted: ["きくこと", "聞くこと"], reading: "きくこと", display: "<ruby>聞<rt>き</rt></ruby>くこと", note: "Nhóm 1 き → く + こと." },
      { id: "vd17", stage: "Cấp 2 · V-ること & Tính từ", prompt: "読みます (読む · đọc)", target: "Đổi sang V-るの ('việc đọc', dùng với 好き)", accepted: ["よむの", "読むの"], reading: "よむの", display: "<ruby>読<rt>よ</rt></ruby>むの", note: "Nhóm 1 み → む + の." },
      { id: "vd18", stage: "Cấp 2 · V-ること & Tính từ", prompt: "作ります (作る · tạo ra)", target: "Ghép 'phương pháp tạo ra' (V-る方法 ほうほう)", accepted: ["つくるほうほう", "作る方法"], reading: "つくるほうほう", display: "<ruby>作<rt>つく</rt></ruby>る<ruby>方法<rt>ほうほう</rt></ruby>", note: "Động từ thể từ điển bổ nghĩa trực tiếp cho danh từ 方法." },
      { id: "vd19", stage: "Cấp 2 · V-ること & Tính từ", prompt: "通います (通う · đi học đều)", target: "Chia trạng thái hiện tại 'Đang theo học'", accepted: ["かよっています", "通っています"], reading: "かよっています", display: "<ruby>通<rt>かよ</rt></ruby>っています", note: "Nhóm 1 い → って + います." },
      { id: "vd20", stage: "Cấp 2 · V-ること & Tính từ", prompt: "出かけます (出かける · đi ra ngoài)", target: "Đổi sang V-るの ('việc đi ra ngoài')", accepted: ["でかけるの", "出かけるの"], reading: "でかけるの", display: "<ruby>出<rt>で</rt></ruby>かけるの", note: "Nhóm 2: 出かける + の." },
      { id: "vd21", stage: "Cấp 2 · V-ること & Tính từ", prompt: "撮ります (撮る · chụp ảnh)", target: "Chia sang thể て", accepted: ["とって", "撮って"], reading: "とって", display: "<ruby>撮<rt>と</rt></ruby>って", note: "Nhóm 1 đuôi り → って." },
      { id: "vd22", stage: "Cấp 2 · V-ること & Tính từ", prompt: "習います (習う · học năng khiếu)", target: "Chia trạng thái hiện tại 'Đang theo học'", accepted: ["ならっています", "習っています"], reading: "ならっています", display: "<ruby>習<rt>なら</rt></ruby>っています", note: "Nhóm 1 đuôi い → って + います." },
      { id: "vd23", stage: "Cấp 2 · V-ること & Tính từ", prompt: "痛いです (痛い · đau - Tính từ い)", target: "Chia quá khứ lịch sự ('Đã bị đau')", accepted: ["いたかったです", "痛かったです"], reading: "いたかったです", display: "<ruby>痛<rt>いた</rt></ruby>かったです", note: "Bỏ い thêm かったです." },
      { id: "vd24", stage: "Cấp 2 · V-ること & Tính từ", prompt: "忙しいです (忙しい · bận - Tính từ い)", target: "Chia quá khứ lịch sự ('Đã bận')", accepted: ["いそがしかったです", "忙しかったです"], reading: "いそがしかったです", display: "<ruby>忙<rt>いそが</rt></ruby>しかったです", note: "Bỏ い thêm かったです." },
      { id: "vd25", stage: "Cấp 2 · V-ること & Tính từ", prompt: "好きです (好き · thích - Tính từ な)", target: "Chia phủ định lịch sự ('Không thích')", accepted: ["すきじゃありません", "好きじゃありません", "すきじゃないです", "好きじゃないです", "すきではありません", "好きではありません"], reading: "すきじゃありません", display: "<ruby>好<rt>す</rt></ruby>きじゃありません", note: "Tính từ な phủ định: じゃありません / じゃないです." },
      { id: "vd26", stage: "Cấp 2 · V-ること & Tính từ", prompt: "大変です (大変 · vất vả - Tính từ な)", target: "Chia quá khứ lịch sự ('Đã vất vả')", accepted: ["たいへんでした", "大変でした"], reading: "たいへんでした", display: "<ruby>大変<rt>たいへん</rt></ruby>でした", note: "Tính từ な quá khứ: です → でした." },

      { id: "vd27", stage: "Cấp 3 · Điền Trợ Từ", prompt: "大学 [ ___ ] ITを勉強しています。", target: "Gõ đúng 1 trợ từ còn thiếu (nơi diễn ra hành động)", accepted: ["で"], reading: "で", display: "大学<strong>で</strong>ITを勉強しています。", note: "Nơi diễn ra hành động học tập dùng「で」." },
      { id: "vd28", stage: "Cấp 3 · Điền Trợ Từ", prompt: "この近く [ ___ ] 病院はありますか。", target: "Gõ đúng 1 trợ từ còn thiếu (nơi tồn tại với あります)", accepted: ["に"], reading: "に", display: "この近く<strong>に</strong>病院はありますか。", note: "Vị trí tồn tại đi với ある / いる bắt buộc dùng「に」." },
      { id: "vd29", stage: "Cấp 3 · Điền Trợ Từ", prompt: "日本の生活 [ ___ ] もう慣れましたか。", target: "Gõ đúng 1 trợ từ đi với động từ 慣れる (quen với)", accepted: ["に"], reading: "に", display: "日本の生活<strong>に</strong>もう慣れましたか。", note: "Cụm cố định:「[cái gì] に 慣れる」." },
      { id: "vd30", stage: "Cấp 3 · Điền Trợ Từ", prompt: "専門学校 [ ___ ] 通っています。", target: "Gõ đúng 1 trợ từ đi với 通う (đi học đều đặn)", accepted: ["に"], reading: "に", display: "専門学校<strong>に</strong>通っています。", note: "Cụm cố định:「[trường/nơi làm] に 通う」." },
      { id: "vd31", stage: "Cấp 3 · Điền Trợ Từ", prompt: "昨日の夜 [ ___ ] お腹が痛いです。", target: "Gõ đúng 1 trợ từ chỉ mốc bắt đầu ('từ tối qua')", accepted: ["から"], reading: "から", display: "昨日の夜<strong>から</strong>お腹が痛いです。", note: "Mốc thời gian bắt đầu luôn dùng「から」." },
      { id: "vd32", stage: "Cấp 3 · Điền Trợ Từ", prompt: "休みの日は友だち [ ___ ] バドミントンをします。", target: "Gõ đúng 1 trợ từ ('cùng với bạn')", accepted: ["と"], reading: "と", display: "休みの日は友だち<strong>と</strong>バドミントンをします。", note: "Làm việc gì cùng ai dùng「と」." },
      { id: "vd33", stage: "Cấp 3 · Điền Trợ Từ", prompt: "私はゲームをするの [ ___ ] 好きです。", target: "Gõ đúng 1 trợ từ đi với 好きです", accepted: ["が"], reading: "が", display: "私はゲームをするの<strong>が</strong>好きです。", note: "Tính từ sở thích 好き / 大好き luôn đi với trợ từ「が」." },
      { id: "vd34", stage: "Cấp 3 · Điền Trợ Từ", prompt: "去年の9月 [ ___ ] 日本に来ました。", target: "Gõ đúng 1 trợ từ sau mốc thời gian cụ thể có số tháng", accepted: ["に"], reading: "に", display: "去年の9月<strong>に</strong>日本に来ました。", note: "Tháng/ngày/năm cụ thể có con số dùng「に」." },
      { id: "vd35", stage: "Cấp 3 · Điền Trợ Từ", prompt: "Webアプリ [ ___ ] 開発しています。", target: "Gõ đúng 1 trợ từ tân ngữ trực tiếp", accepted: ["を"], reading: "を", display: "Webアプリ<strong>を</strong>開発しています。", note: "Tân ngữ chịu tác động trực tiếp của 開発する dùng「を」." },
      { id: "vd36", stage: "Cấp 3 · Điền Trợ Từ", prompt: "さっきの質問 [ ___ ] よく分かりませんでした。", target: "Gõ đúng 1 trợ từ đi với 分かる / 分からない", accepted: ["が", "は"], reading: "が", display: "さっきの質問<strong>が</strong>よく分かりませんでした。", note: "Động từ 分かる (hiểu) nhận đối tượng bằng「が」(hoặc は khi nhấn mạnh)." }
    ],

    personalOutputs: [
      { id: "p1", label: "Câu 1 · Giới thiệu việc học & đồ án hiện tại (V-ています)", guide: "Dùng thông tin thật của bạn (ngành CNTT, Web app hoặc AI đang làm).", sample: "例: 大学でITを勉強しています。今、日本語のWebアプリを開発しています。" },
      { id: "p2", label: "Câu 2 · Thời gian học tiếng Nhật / lập trình (～て、[khoảng]になります)", guide: "Nói rõ bạn học tiếng Nhật hoặc lập trình được bao lâu rồi.", sample: "例: 日本語を勉強して、1年になります。プログラミングを勉強して3年になります。" },
      { id: "p3", label: "Câu 3 · Sở thích thật của bạn (趣味は V-ることです / V-るのが好きです)", guide: "Kể 1–2 sở thích thật (xem phim, nghe nhạc, đọc blog công nghệ, chơi game...).", sample: "例: 私の趣味は音楽を聞くことです。あと、ゲームをするのも好きです。" },
      { id: "p4", label: "Câu 4 · Chuỗi việc làm ngày nghỉ ([người]と [nơi]で V1-て、そのあと V2)", guide: "Dùng đúng mẫu Bài 2 Irodori để kể bạn hay làm gì cuối tuần.", sample: "例: 休みの日は家でアニメを見て、そのあと友だちとカフェで話します。" },
      { id: "p5", label: "Câu 5 · Báo xong phần việc & xin phép hỏi spec (～ので、V-ていただけますか)", guide: "Viết câu nhắn senpai kiểm tra code hoặc xin phép hỏi điểm chưa rõ trong tài liệu.", sample: "例: ログイン機能が終わりましたので、確認していただけますか。" }
    ]
  },

  listeningSession: {
    eyebrow: "CA 3 · 60 PHÚT · NGHE CHAY · CHÉP CHÍNH TẢ · SHADOWING",
    title: "Phòng Lab Irodori Sơ Cấp 1 — Bài 1 & Bài 2 (16 Track)",
    subtitle:
      "Muốn chốt hoàn thành mỗi Track bắt buộc phải qua đủ 2 cửa: (1) Nghe chay chọn đúng ý + (2) Nghe chép chính tả câu trong băng. Sau đó bật Loop nhại đuổi và thu âm giọng mình.",

    tracks: [
      {
        id: "tr1",
        group: "Bài 1 · Nhóm 1 · Lịch sự (丁寧体) & Thân mật (普通体)",
        title: "Track 01-01 · Hai người quen lâu ngày gặp lại",
        context: "Chào hỏi giữ phép lịch sự với người không quá thân.",
        file: "Y_[01-01]_kaiwa1.mp3",
        blindQuestion: "Hai người trong đoạn băng đang dùng cách nói nào?",
        blindChoices: [
          { label: "Lịch sự (お久しぶりです / お元気ですか)", correct: true },
          { label: "Thân mật suồng sã (久しぶり / 元気？)", correct: false },
          { label: "Một người nói ngắn, một người lịch sự", correct: false }
        ],
        dictationPrompt: "Nghe và gõ lại câu đáp cuối của B ('Vâng, nhờ trời tôi vẫn khỏe ạ'):",
        dictationAccepted: ["はいおかげさまで", "おかげさまで"],
        dictationDisplay: "はい。おかげさまで。",
        lines: [
          { speaker: "A", jp: "あ、お<ruby>久<rt>ひさ</rt></ruby>しぶりです。", vi: "A, lâu rồi không gặp ạ." },
          { speaker: "B", jp: "お<ruby>久<rt>ひさ</rt></ruby>しぶりです。", vi: "Lâu rồi không gặp ạ." },
          { speaker: "A", jp: "お<ruby>元<rt>げん</rt></ruby><ruby>気<rt>き</rt></ruby>ですか？", vi: "Anh/chị có khỏe không ạ?" },
          { speaker: "B", jp: "はい。おかげさまで。", vi: "Vâng, nhờ trời tôi vẫn khỏe ạ." }
        ],
        note: "Cụm「おかげさまで」('nhờ anh/nhờ trời') được dùng rất tự nhiên khi đáp lại lời hỏi thăm."
      },
      {
        id: "tr2",
        group: "Bài 1 · Nhóm 1 · Lịch sự (丁寧体) & Thân mật (普通体)",
        title: "Track 01-02 · Đôi bạn thân đồng trang lứa",
        context: "Hai người bạn thân gặp lại dùng thể thông thường (普通体).",
        file: "Y_[01-02]_kaiwa2.mp3",
        blindQuestion: "Khi hỏi 'Khỏe không?', họ đã dùng câu nào?",
        blindChoices: [
          { label: "元気？ (lên giọng ngắn gọn)", correct: true },
          { label: "お元気ですか？", correct: false },
          { label: "大丈夫ですか？", correct: false }
        ],
        dictationPrompt: "Nghe và gõ lại câu chào đầu tiên của A ('À, lâu lắm rồi mới gặp'):",
        dictationAccepted: ["あひさしぶり", "あ久しぶり", "ひさしぶり", "久しぶり"],
        dictationDisplay: "あ、久しぶり。",
        lines: [
          { speaker: "A", jp: "あ、<ruby>久<rt>ひさ</rt></ruby>しぶり。", vi: "À, lâu lắm rồi mới gặp!" },
          { speaker: "B", jp: "<ruby>久<rt>ひさ</rt></ruby>しぶり。", vi: "Ừ, lâu lắm mới gặp." },
          { speaker: "A", jp: "<ruby>元<rt>げん</rt></ruby><ruby>気<rt>き</rt></ruby>？", vi: "Khỏe chứ?" },
          { speaker: "B", jp: "うん。<ruby>元<rt>げん</rt></ruby><ruby>気<rt>き</rt></ruby>。", vi: "Ừ, khỏe." }
        ],
        note: "Tuyệt đối KHÔNG dùng kiểu thân mật này với người phỏng vấn hay sếp Nhật."
      },
      {
        id: "tr3",
        group: "Bài 1 · Nhóm 1 · Lịch sự (丁寧体) & Thân mật (普通体)",
        title: "Track 01-03 · Tiền bối (Senpai) và Hậu bối (Kouhai)",
        context: "Nhận ra quan hệ trên-dưới chỉ qua đuôi câu.",
        file: "Y_[01-03]_kaiwa3.mp3",
        blindQuestion: "Ai là người ở vị trí bề trên (Senpai)?",
        blindChoices: [
          { label: "Người A (nói 久しぶり / 元気？)", correct: true },
          { label: "Người B (nói お久しぶりです / はい、おかげさまで)", correct: false },
          { label: "Cả hai bằng tuổi nhau", correct: false }
        ],
        dictationPrompt: "Nghe và gõ lại câu chào đáp lại của hậu bối B:",
        dictationAccepted: ["おひさしぶりです", "お久しぶりです"],
        dictationDisplay: "お久しぶりです。",
        lines: [
          { speaker: "A", jp: "あ、<ruby>久<rt>ひさ</rt></ruby>しぶり。", vi: "À, lâu rồi mới gặp em." },
          { speaker: "B", jp: "お<ruby>久<rt>ひさ</rt></ruby>しぶりです。", vi: "Lâu rồi không gặp anh/chị ạ." },
          { speaker: "A", jp: "<ruby>元<rt>げん</rt></ruby><ruby>気<rt>き</rt></ruby>？", vi: "Khỏe chứ?" },
          { speaker: "B", jp: "はい。おかげさまで。", vi: "Dạ, nhờ anh/chị em vẫn khỏe ạ." }
        ],
        note: "Dù Senpai nói thân mật với bạn, bạn vẫn phải giữ đuôi lịch sự です/ます."
      },
      {
        id: "tr4",
        group: "Bài 1 · Nhóm 2 · Thời gian đến Nhật & Thích nghi",
        title: "Track 01-06 · Đến Nhật được 1 năm",
        context: "Mẫu câu「～て、どのぐらいになりますか？」và「慣れましたか？」.",
        file: "Y_[01-06]_kiku1.mp3",
        blindQuestion: "Người B đến Nhật được bao lâu rồi?",
        blindChoices: [
          { label: "1 năm (1年になります)", correct: true },
          { label: "Nửa năm (半年)", correct: false },
          { label: "Mới tháng trước (先月)", correct: false }
        ],
        dictationPrompt: "Nghe và gõ lại câu trả lời của B ('Được 1 năm rồi ạ'):",
        dictationAccepted: ["1ねんになります", "いちねんになります", "1年になります", "一年になります"],
        dictationDisplay: "1年になります。",
        lines: [
          { speaker: "A", jp: "<ruby>日本<rt>にほん</rt></ruby>に<ruby>来<rt>き</rt></ruby>て、どのぐらいになりますか？", vi: "Bạn đến Nhật được khoảng bao lâu rồi?" },
          { speaker: "B", jp: "1<ruby>年<rt>ねん</rt></ruby>になります。", vi: "Được 1 năm rồi ạ." },
          { speaker: "A", jp: "そうですか。<ruby>日本<rt>にほん</rt></ruby>の<ruby>生活<rt>せいかつ</rt></ruby>に、もう<ruby>慣<rt>な</rt></ruby>れましたか？", vi: "Vậy à. Bạn đã quen với cuộc sống ở Nhật chưa?" },
          { speaker: "B", jp: "はい。", vi: "Vâng, rồi ạ." }
        ],
        note: "Thay「日本に来て」bằng「日本語を勉強して」→ câu hỏi chắc chắn gặp khi phỏng vấn!"
      },
      {
        id: "tr5",
        group: "Bài 1 · Nhóm 2 · Thời gian đến Nhật & Thích nghi",
        title: "Track 01-07 · Vừa đúng nửa năm",
        context: "Cách trả lời tự nhiên:「ちょうど半年です」「はい、なんとか。」",
        file: "Y_[01-07]_kiku2.mp3",
        blindQuestion: "Người B trả lời đã quen với Nhật Bản chưa bằng cụm nào?",
        blindChoices: [
          { label: "はい、なんとか。(Cũng tạm ổn / xoay xở được rồi)", correct: true },
          { label: "まだ、ぜんぜん。(Chưa chút nào)", correct: false },
          { label: "とても大変です。(Rất vất vả)", correct: false }
        ],
        dictationPrompt: "Nghe và gõ lại câu B nói thời gian ('Vừa tròn nửa năm ạ'):",
        dictationAccepted: ["ちょうどはんとしです", "ちょうど半年です"],
        dictationDisplay: "ちょうど半年です。",
        lines: [
          { speaker: "A", jp: "<ruby>日本<rt>にほん</rt></ruby>に<ruby>来<rt>き</rt></ruby>て、どのぐらいですか？", vi: "Bạn đến Nhật được bao lâu rồi?" },
          { speaker: "B", jp: "ちょうど<ruby>半年<rt>はんとし</rt></ruby>です。", vi: "Vừa tròn nửa năm ạ." },
          { speaker: "A", jp: "そうですか。<ruby>日本<rt>にほん</rt></ruby>に<ruby>慣<rt>な</rt></ruby>れましたか？", vi: "Vậy à. Bạn quen với Nhật chưa?" },
          { speaker: "B", jp: "はい、なんとか。", vi: "Vâng, cũng xoay xở ổn rồi ạ." }
        ],
        note: "半年 đọc là「はんとし」.「なんとか」rất hay dùng khi nói 'cũng tạm ổn / xoay xở được'."
      },
      {
        id: "tr6",
        group: "Bài 1 · Nhóm 2 · Thời gian đến Nhật & Thích nghi",
        title: "Track 01-08 · Đến vào tháng 9 năm ngoái",
        context: "Chú ý cách đọc tháng 9: くがつ (KHÔNG đọc きゅうがつ!).",
        file: "Y_[01-08]_kiku3.mp3",
        blindQuestion: "Người B đã đến Nhật vào thời điểm nào?",
        blindChoices: [
          { label: "Tháng 9 năm ngoái (去年の9月に来ました)", correct: true },
          { label: "Tháng 4 năm ngoái", correct: false },
          { label: "Tháng 9 năm nay", correct: false }
        ],
        dictationPrompt: "Nghe và gõ lại câu B nói thời điểm đến Nhật ('Tôi đến vào tháng 9 năm ngoái'):",
        dictationAccepted: ["きょねんの9がつにきました", "きょねんのくがつにきました", "去年の9月に来ました", "去年の九月に来ました"],
        dictationDisplay: "去年の9月に来ました。",
        lines: [
          { speaker: "A", jp: "<ruby>日本<rt>にほん</rt></ruby>に<ruby>来<rt>き</rt></ruby>て、どのぐらいですか？", vi: "Bạn đến Nhật được bao lâu rồi?" },
          { speaker: "B", jp: "<ruby>去年<rt>きょねん</rt></ruby>の9<ruby>月<rt>がつ</rt></ruby>に<ruby>来<rt>き</rt></ruby>ました。", vi: "Tôi đến vào tháng 9 năm ngoái ạ." },
          { speaker: "A", jp: "そうですか。もう<ruby>慣<rt>な</rt></ruby>れましたか？", vi: "Vậy à. Bạn đã quen chưa?" },
          { speaker: "B", jp: "はい、おかげさまで。", vi: "Vâng, nhờ mọi người tôi cũng quen rồi ạ." }
        ],
        note: "Nghe thật kỹ cách người Nhật đọc 9月 là「くがつ」và 去年 là「きょねん」."
      },
      {
        id: "tr7",
        group: "Bài 1 · Nhóm 2 · Thời gian đến Nhật & Thích nghi",
        title: "Track 01-09 · Mới đến tháng trước",
        context: "Cách nói 'chưa quen lắm' nhẹ nhàng kiểu Nhật:「まだ、ちょっと……」.",
        file: "Y_[01-09]_kiku4.mp3",
        blindQuestion: "Người B cảm thấy mình đã quen với Nhật một chút chưa?",
        blindChoices: [
          { label: "Vẫn chưa quen lắm (まだ、ちょっと……)", correct: true },
          { label: "Quen hoàn toàn rồi", correct: false },
          { label: "Rất thích rồi", correct: false }
        ],
        dictationPrompt: "Nghe và gõ lại cụm nói giảm nói tránh cuối cùng của B ('Vẫn chưa lắm...'):",
        dictationAccepted: ["まだちょっと"],
        dictationDisplay: "まだ、ちょっと……。",
        lines: [
          { speaker: "A", jp: "<ruby>日本<rt>にほん</rt></ruby>に<ruby>来<rt>き</rt></ruby>て、どのぐらいになりますか？", vi: "Bạn đến Nhật được bao lâu rồi?" },
          { speaker: "B", jp: "<ruby>私<rt>わたし</rt></ruby>は、<ruby>先月<rt>せんげつ</rt></ruby>、<ruby>来<rt>き</rt></ruby>ました。", vi: "Tôi mới đến tháng trước ạ." },
          { speaker: "A", jp: "そうですか。<ruby>少<rt>すこ</rt></ruby>し<ruby>慣<rt>な</rt></ruby>れましたか？", vi: "Vậy à. Đã quen chút nào chưa?" },
          { speaker: "B", jp: "まだ、ちょっと……。", vi: "Vẫn chưa quen lắm ạ..." }
        ],
        note: "Người Nhật hay bỏ lửng「まだ、ちょっと……」để trả lời khéo khi chưa tự tin/chưa quen."
      },
      {
        id: "tr8",
        group: "Bài 1 · Nhóm 3 · Công việc & Việc học hiện tại",
        title: "Track 01-19 · Trồng rau, mệt nhưng mọi người tốt bụng",
        context: "Nghe cách hỏi tiếp「どんな仕事ですか？」và tính từ「親切 (しんせつ)」.",
        file: "Y_[01-19]_kiku2.mp3",
        blindQuestion: "Người B cảm thấy công việc trồng rau thế nào?",
        blindChoices: [
          { label: "Mệt, nhưng mọi người đều tốt bụng (疲れます。でも、みんな親切です)", correct: true },
          { label: "Rất bận và chán", correct: false },
          { label: "Nhàn nhưng cô đơn", correct: false }
        ],
        dictationPrompt: "Nghe và gõ lại câu cuối của B ('Nhưng mọi người đều tốt bụng'):",
        dictationAccepted: ["でもみんなしんせつです", "でもみんな親切です", "みんなしんせつです", "みんな親切です"],
        dictationDisplay: "でも、みんな親切です。",
        lines: [
          { speaker: "A", jp: "<ruby>日本<rt>にほん</rt></ruby>では、<ruby>何<rt>なに</rt></ruby>をしていますか？", vi: "Ở Nhật bạn đang làm gì?" },
          { speaker: "B", jp: "<ruby>働<rt>はたら</rt></ruby>いています。", vi: "Tôi đang đi làm." },
          { speaker: "A", jp: "そうですか。どんな<ruby>仕事<rt>しごと</rt></ruby>ですか？", vi: "Vậy à. Là công việc gì thế?" },
          { speaker: "B", jp: "<ruby>野菜<rt>やさい</rt></ruby>を<ruby>作<rt>つく</rt></ruby>っています。", vi: "Tôi đang trồng rau." },
          { speaker: "A", jp: "<ruby>仕事<rt>しごと</rt></ruby>はどうですか？", vi: "Công việc thế nào?" },
          { speaker: "B", jp: "うーん、<ruby>疲<rt>つか</rt></ruby>れます。でも、みんな<ruby>親切<rt>しんせつ</rt></ruby>です。", vi: "Ừm, mệt ạ. Nhưng mọi người đều tốt bụng." }
        ],
        note: "Cấu trúc trả lời cân bằng: thừa nhận khó khăn trước rồi nối bằng「でも」khen đồng nghiệp."
      },
      {
        id: "tr9",
        group: "Bài 1 · Nhóm 3 · Công việc & Việc học hiện tại",
        title: "Track 01-20 · Công việc hộ lý, vất vả nhưng vui",
        context: "Nghe nhanh cụm「介護の仕事をしています」và「毎日、大変です」.",
        file: "Y_[01-20]_kiku3.mp3",
        blindQuestion: "Người B nhận xét về công việc hộ lý thế nào?",
        blindChoices: [
          { label: "Mỗi ngày vất vả nhưng vui (毎日、大変です。でも、楽しいです)", correct: true },
          { label: "Không vất vả chút nào", correct: false },
          { label: "Rất mệt nên muốn nghỉ", correct: false }
        ],
        dictationPrompt: "Nghe và gõ lại 2 câu nhận xét cuối của B ('Mỗi ngày vất vả. Nhưng vui ạ'):",
        dictationAccepted: ["まいにちたいへんですでもたのしいです", "毎日大変ですでも楽しいです"],
        dictationDisplay: "毎日、大変です。でも、楽しいです。",
        lines: [
          { speaker: "A", jp: "<ruby>日本<rt>にほん</rt></ruby>では、<ruby>何<rt>なに</rt></ruby>をしていますか？", vi: "Ở Nhật bạn đang làm gì?" },
          { speaker: "B", jp: "<ruby>働<rt>はたら</rt></ruby>いています。", vi: "Tôi đang đi làm." },
          { speaker: "A", jp: "そうですか。どんな<ruby>仕事<rt>しごと</rt></ruby>ですか？", vi: "Là công việc gì thế?" },
          { speaker: "B", jp: "<ruby>介護<rt>かいご</rt></ruby>の<ruby>仕事<rt>しごと</rt></ruby>をしています。", vi: "Tôi đang làm công việc hộ lý." },
          { speaker: "A", jp: "<ruby>仕事<rt>しごと</rt></ruby>はどうですか？", vi: "Công việc thế nào?" },
          { speaker: "B", jp: "<ruby>毎日<rt>まいにち</rt></ruby>、<ruby>大変<rt>たいへん</rt></ruby>です。でも、<ruby>楽<rt>たの</rt></ruby>しいです。", vi: "Mỗi ngày đều vất vả. Nhưng mà vui ạ." }
        ],
        note: "Trong phỏng vấn, khi nói đồ án khó (大変でした) hãy luôn chốt thêm「でも、楽しかったです」."
      },
      {
        id: "tr10",
        group: "Bài 1 · Nhóm 3 · Công việc & Việc học hiện tại",
        title: "Track 01-21 · Làm việc ở nhà máy, học hỏi được nhiều",
        context: "Cụm vàng khi phỏng vấn:「勉強になります」.",
        file: "Y_[01-21]_kiku4.mp3",
        blindQuestion: "Ngoài câu 'Cũng bình thường (まあまあです)', người B nói thêm ý gì?",
        blindChoices: [
          { label: "Nhưng học hỏi được nhiều (でも、勉強になります)", correct: true },
          { label: "Nhưng muốn chuyển việc", correct: false },
          { label: "Nhưng rất xa nhà", correct: false }
        ],
        dictationPrompt: "Nghe và gõ lại câu cuối của B ('Nhưng học hỏi được nhiều điều'):",
        dictationAccepted: ["でもべんきょうになります", "でも勉強になります", "べんきょうになります", "勉強になります"],
        dictationDisplay: "でも、勉強になります。",
        lines: [
          { speaker: "A", jp: "<ruby>日本<rt>にほん</rt></ruby>では、<ruby>何<rt>なに</rt></ruby>をしていますか？", vi: "Ở Nhật bạn đang làm gì?" },
          { speaker: "B", jp: "<ruby>工場<rt>こうじょう</rt></ruby>で<ruby>働<rt>はたら</rt></ruby>いています。", vi: "Tôi đang làm ở nhà máy ạ." },
          { speaker: "A", jp: "<ruby>仕事<rt>しごと</rt></ruby>はどうですか？", vi: "Công việc thế nào?" },
          { speaker: "B", jp: "まあまあです。でも、<ruby>勉強<rt>べんきょう</rt></ruby>になります。", vi: "Cũng bình thường ạ. Nhưng học hỏi được nhiều điều." }
        ],
        note: "Cụm「勉強になります」ghi điểm rất cao khi bạn nói về đồ án nhóm hoặc lời góp ý của kỹ sư Nhật."
      },
      {
        id: "tr11",
        group: "Bài 1 · Trọng tâm Dân CNTT",
        title: "Track 01-23 · Sinh viên đang theo học Lập trình",
        context: "Đoạn hội thoại gần nhất với hồ sơ CNTT của bạn.",
        file: "Y_[01-23]_kiku6.mp3",
        blindQuestion: "Người B đang học ngành gì ở trường?",
        blindChoices: [
          { label: "Lập trình (プログラミングを勉強しています)", correct: true },
          { label: "Tiếng Nhật thương mại", correct: false },
          { label: "Thiết kế thời trang", correct: false }
        ],
        dictationPrompt: "Nghe và gõ lại câu B trả lời đang học môn gì ('Tôi đang học lập trình'):",
        dictationAccepted: ["ぷろぐらみんぐをべんきょうしています", "プログラミングをべんきょうしています", "プログラミングを勉強しています"],
        dictationDisplay: "プログラミングを勉強しています。",
        lines: [
          { speaker: "A", jp: "<ruby>日本<rt>にほん</rt></ruby>では、<ruby>何<rt>なに</rt></ruby>をしていますか？", vi: "Bạn đang làm gì thế?" },
          { speaker: "B", jp: "<ruby>学生<rt>がくせい</rt></ruby>です。<ruby>専門学校<rt>せんもんがっこう</rt></ruby>に<ruby>通<rt>かよ</rt></ruby>っています。", vi: "Tôi là sinh viên. Đang theo học trường chuyên môn." },
          { speaker: "A", jp: "<ruby>何<rt>なに</rt></ruby>を<ruby>勉強<rt>べんきょう</rt></ruby>していますか？", vi: "Bạn đang học gì vậy?" },
          { speaker: "B", jp: "プログラミングを<ruby>勉強<rt>べんきょう</rt></ruby>しています。", vi: "Tôi đang học lập trình ạ." },
          { speaker: "A", jp: "そうですか。<ruby>勉強<rt>べんきょう</rt></ruby>はどうですか？", vi: "Vậy à. Việc học thế nào?" },
          { speaker: "B", jp: "とてもおもしろいです。", vi: "Rất thú vị ạ." }
        ],
        note: "Nghe kỹ phát âm chuẩn Katakana「プログラミング」(puroguramingu)."
      },
      {
        id: "tr12",
        group: "Bài 2 · Sở thích & Danh từ hóa (V-ること / V-るの)",
        title: "Track 02-03 · Sở thích xem phim & đọc sách",
        context: "Mở rộng từ Bài 1 sang Bài 2: làm quen mẫu「趣味は V-ることです」.",
        file: "Y_[02-03]_kiku1.mp3",
        blindQuestion: "Ngoài xem phim, người B còn thích làm gì?",
        blindChoices: [
          { label: "Đọc sách (本を読むのも好きです)", correct: true },
          { label: "Nghe nhạc", correct: false },
          { label: "Chơi game", correct: false }
        ],
        dictationPrompt: "Nghe và gõ lại câu đầu B nói về sở thích ('Là việc xem phim'):",
        dictationAccepted: ["えいがをみることです", "映画を見ることです"],
        dictationDisplay: "映画を見ることです。",
        lines: [
          { speaker: "A", jp: "<ruby>趣味<rt>しゅみ</rt></ruby>は<ruby>何<rt>なん</rt></ruby>ですか？", vi: "Sở thích của bạn là gì?" },
          { speaker: "B", jp: "<ruby>映画<rt>えいが</rt></ruby>を<ruby>見<rt>み</rt></ruby>ることです。あと、<ruby>本<rt>ほん</rt></ruby>を<ruby>読<rt>よ</rt></ruby>むのも<ruby>好<rt>す</rt></ruby>きです。", vi: "Là xem phim ạ. Ngoài ra tôi cũng thích đọc sách." },
          { speaker: "A", jp: "<ruby>私<rt>わたし</rt></ruby>もです。", vi: "Tôi cũng vậy." }
        ],
        note: "Chú ý「何ですか」ở đây đọc là「なんですか」(trước です đọc なん, trước を đọc なに)."
      },
      {
        id: "tr13",
        group: "Bài 2 · Sở thích & Danh từ hóa (V-ること / V-るの)",
        title: "Track 02-04 · Nghe nhạc & Chơi game",
        context: "Phân biệt hai cách danh từ hóa trong cùng 1 câu: こと vs の.",
        file: "Y_[02-04]_kiku2.mp3",
        blindQuestion: "Hai sở thích của người B là gì?",
        blindChoices: [
          { label: "Nghe nhạc và chơi game", correct: true },
          { label: "Nấu ăn và du lịch", correct: false },
          { label: "Chụp ảnh và đọc sách", correct: false }
        ],
        dictationPrompt: "Nghe và gõ lại câu B nói thích chơi game ('Ngoài ra tôi thích chơi game'):",
        dictationAccepted: ["あとげーむをするのがすきです", "あとゲームをするのがすきです", "あとゲームをするのが好きです", "ゲームをするのが好きです", "ゲームをするのがすきです"],
        dictationDisplay: "あと、ゲームをするのが好きです。",
        lines: [
          { speaker: "A", jp: "<ruby>趣味<rt>しゅみ</rt></ruby>は<ruby>何<rt>なん</rt></ruby>ですか？", vi: "Sở thích của bạn là gì?" },
          { speaker: "B", jp: "<ruby>趣味<rt>しゅみ</rt></ruby>？　うーん、<ruby>音楽<rt>おんがく</rt></ruby>を<ruby>聞<rt>き</rt></ruby>くことです。あと、ゲームをするのが<ruby>好<rt>す</rt></ruby>きです。", vi: "Sở thích à? Ừm, là nghe nhạc. Ngoài ra tôi thích chơi game." },
          { speaker: "A", jp: "へー。", vi: "Ồ thế à." }
        ],
        note: "Sau「趣味は～」dùng「V-ることです」, còn trước「好きです」hay dùng「V-るのが好きです」."
      },
      {
        id: "tr14",
        group: "Bài 2 · Sở thích & Danh từ hóa (V-ること / V-るの)",
        title: "Track 02-05 · Du lịch nhiều nước khác nhau",
        context: "Cụm từ hay:「いろいろな国に行くのが好きです」.",
        file: "Y_[02-05]_kiku3.mp3",
        blindQuestion: "Người B thích làm gì?",
        blindChoices: [
          { label: "Đi du lịch tới nhiều quốc gia khác nhau", correct: true },
          { label: "Ở nhà ngủ cả ngày", correct: false },
          { label: "Chơi thể thao cuối tuần", correct: false }
        ],
        dictationPrompt: "Nghe và gõ lại câu thứ 2 của B ('Tôi thích đi nhiều quốc gia khác nhau'):",
        dictationAccepted: ["いろいろなくににいくのがすきです", "いろいろな国に行くのが好きです"],
        dictationDisplay: "いろいろな国に行くのが好きです。",
        lines: [
          { speaker: "A", jp: "<ruby>趣味<rt>しゅみ</rt></ruby>は<ruby>何<rt>なん</rt></ruby>ですか？", vi: "Sở thích của bạn là gì?" },
          { speaker: "B", jp: "<ruby>旅行<rt>りょこう</rt></ruby>です。いろいろな<ruby>国<rt>くに</rt></ruby>に<ruby>行<rt>い</rt></ruby>くのが<ruby>好<rt>す</rt></ruby>きです。", vi: "Là du lịch ạ. Tôi thích đi tới nhiều nước khác nhau." },
          { speaker: "A", jp: "いいですね。", vi: "Hay quá nhỉ." }
        ],
        note: "Hãy áp dụng cấu trúc này:「いろいろな技術 (ぎじゅつ) を学ぶのが好きです」(Tôi thích học nhiều công nghệ)."
      },
      {
        id: "tr15",
        group: "Bài 2 · Sở thích & Danh từ hóa (V-ること / V-るの)",
        title: "Track 02-07 · Rất thích trò chuyện với mọi người",
        context: "Mẫu câu thể hiện điểm mạnh giao tiếp:「人と話すのが大好きです」.",
        file: "Y_[02-07]_kiku5.mp3",
        blindQuestion: "Điều người B cực kỳ thích làm là gì?",
        blindChoices: [
          { label: "Trò chuyện với mọi người (人と話すのが大好きです)", correct: true },
          { label: "Chơi tennis một mình", correct: false },
          { label: "Xem anime trên TV", correct: false }
        ],
        dictationPrompt: "Nghe và gõ lại câu 'Tôi rất thích nói chuyện với mọi người':",
        dictationAccepted: ["ひととはなすのがだいすきです", "人と話すのが大好きです"],
        dictationDisplay: "人と話すのが大好きです。",
        lines: [
          { speaker: "A", jp: "<ruby>好<rt>す</rt></ruby>きなことは<ruby>何<rt>なん</rt></ruby>ですか？", vi: "Điều bạn thích là gì?" },
          { speaker: "B", jp: "<ruby>好<rt>す</rt></ruby>きなこと？　おしゃべりです。<ruby>人<rt>ひと</rt></ruby>と<ruby>話<rt>はな</rt></ruby>すのが<ruby>大好<rt>だいす</rt></ruby>きです。", vi: "Điều tôi thích à? Là tán gẫu. Tôi cực kỳ thích nói chuyện với mọi người." },
          { speaker: "A", jp: "<ruby>私<rt>わたし</rt></ruby>もです。", vi: "Tôi cũng vậy." }
        ],
        note: "Chữ 人 trong「人と話す」đọc là「ひと」, KHÔNG đọc là にん hay じん."
      },
      {
        id: "tr16",
        group: "Bài 2 · Trùm Cuối Hội Thoại Dài Công Ty (90 giây)",
        title: "Track 02-13 · Giờ nghỉ trưa ở Công ty: Eco, Hương & Ishikawa",
        context: "Thử thách nghe hội thoại 3 người tốc độ tự nhiên hoàn toàn không ngắt nghỉ.",
        file: "Y_[02-13]_kaiwa.mp3",
        blindQuestion: "Vào ngày nghỉ, anh Eco thường làm gì ở nhà và thích phim của hãng nào?",
        blindChoices: [
          { label: "Ở nhà xem anime Nhật, đặc biệt thích phim Ghibli", correct: true },
          { label: "Đi chơi cầu lông ở nhà thể chất tới chiều tối", correct: false },
          { label: "Chơi bắt bóng cùng hai con nhỏ ở công viên", correct: false }
        ],
        dictationPrompt: "Nghe kỹ đoạn Eco trả lời Hương và gõ lại câu ('Tôi không thích đi ra ngoài lắm'):",
        dictationAccepted: ["でかけるのはあまりすきじゃありません", "出かけるのはあまり好きじゃありません"],
        dictationDisplay: "出かけるのは、あまり好きじゃありません。",
        lines: [
          { speaker: "エコ", jp: "フオンさんは、<ruby>休<rt>やす</rt></ruby>みの<ruby>日<rt>ひ</rt></ruby>は<ruby>何<rt>なに</rt></ruby>をしますか？", vi: "Chị Hương, ngày nghỉ chị làm gì?" },
          { speaker: "フオン", jp: "<ruby>私<rt>わたし</rt></ruby>は、たいてい<ruby>友<rt>とも</rt></ruby>だちとバドミントンをします。スポーツが<ruby>大好<rt>だいす</rt></ruby>きです。", vi: "Tôi thường chơi cầu lông với bạn. Tôi rất thích thể thao." },
          { speaker: "石川", jp: "へえ、バドミントン。どこで？", vi: "Ồ, cầu lông à. Chơi ở đâu thế?" },
          { speaker: "フオン", jp: "<ruby>市<rt>し</rt></ruby>の<ruby>体育館<rt>たいいくかん</rt></ruby>でします。<ruby>毎週<rt>まいしゅう</rt></ruby>、<ruby>夕方<rt>ゆうがた</rt></ruby>までバドミントンをして、そのあと、みんなでご飯を<ruby>食<rt>た</rt></ruby>べます。", vi: "Tôi chơi ở nhà thể chất thành phố. Hàng tuần chơi đến chiều tối rồi mọi người cùng đi ăn." },
          { speaker: "エコ", jp: "ぼくは、<ruby>休<rt>やす</rt></ruby>みの<ruby>日<rt>ひ</rt></ruby>は、たいてい<ruby>家<rt>いえ</rt></ruby>でアニメを<ruby>見<rt>み</rt></ruby>ます。<ruby>出<rt>で</rt></ruby>かけるのは、あまり<ruby>好<rt>す</rt></ruby>きじゃありません。特に、ジブリの<ruby>映画<rt>えいが</rt></ruby>が<ruby>好<rt>す</rt></ruby>きです。", vi: "Tôi thì ngày nghỉ thường xem anime ở nhà. Không thích đi ra ngoài lắm. Đặc biệt thích phim Ghibli." },
          { speaker: "石川", jp: "うーん、ぼくは、<ruby>子<rt>こ</rt></ruby>どもと<ruby>公園<rt>こうえん</rt></ruby>。キャッチボール。<ruby>お子<rt>こ</rt></ruby>さんは8<ruby>歳<rt>はっさい</rt></ruby>と5<ruby>歳<rt>さい</rt></ruby>。", vi: "Ừm, tôi đi công viên chơi bắt bóng với hai con (8 tuổi và 5 tuổi)." }
        ],
        note: "Chú ý nhịp hội thoại thật ở công ty Nhật: nói ngắn, nối câu bằng「～て、そのあと」và dùng「～の？」để hỏi thân mật giữa đồng nghiệp."
      }
    ]
  },

  reflexSession: {
    eyebrow: "CA 4 · 30–40 PHÚT · ĐẤU TRƯỜNG PHẢN XẠ",
    title: "20 Câu Việt → Nhật (Sửa Lỗi + Đời Sống + Phỏng Vấn IT)",
    subtitle:
      "Nói to bằng miệng trước khi gõ. Hệ thống kiểm tra đủ từ khóa cốt lõi và bắt lỗi bẫy trước khi cho qua.",

    drills: [
      {
        id: "ar1", round: "Vòng 1 · Sửa 8 lỗi bài test",
        vi: "Xin lỗi, vì tàu điện bị trễ nên tôi đến muộn 10 phút.",
        hint: "Tàu điện = 電車, bị trễ = 遅れた, vì...nên = ので, 10 phút = 10分 (じゅっぷん).",
        modelHtml: "すみません、<ruby>電車<rt>でんしゃ</rt></ruby>が<ruby>遅<rt>おく</rt></ruby>れたので、10<ruby>分<rt>ぷん</rt></ruby><ruby>遅<rt>おく</rt></ruby>れます。",
        modelPlain: "すみません、電車が遅れたので、10分遅れます。",
        requiredGroups: [["でんしゃ", "電車"], ["おく", "遅"], ["10ぷん", "10分", "じゅっぷん", "じっぷん"]],
        traps: [
          { pattern: "十分", msg: "Cảnh báo bẫy! Bạn lại dùng「十分」(đầy đủ) thay cho「10分」(じゅっぷん)!" },
          { pattern: "駅", msg: "Cảnh báo bẫy!「駅」là nhà ga. Tàu điện bị trễ phải là「電車が遅れた」." },
          { pattern: "遅た", msg: "Sai chia thể!「遅れる」nhóm 2 → quá khứ là「遅れた」." }
        ]
      },
      {
        id: "ar2", round: "Vòng 1 · Sửa 8 lỗi bài test",
        vi: "Tôi bị đau bụng từ tối hôm qua, ở gần đây có bệnh viện nào không ạ?",
        hint: "Từ tối qua = 昨日の夜から, gần đây (địa điểm) = この近くに.",
        modelHtml: "<ruby>昨日<rt>きのう</rt></ruby>の<ruby>夜<rt>よる</rt></ruby>からお<ruby>腹<rt>なか</rt></ruby>が<ruby>痛<rt>いた</rt></ruby>いんですが、この<ruby>近<rt>ちか</rt></ruby>くに<ruby>病院<rt>びょういん</rt></ruby>はありますか。",
        modelPlain: "昨日の夜からお腹が痛いんですが、この近くに病院はありますか。",
        requiredGroups: [["から"], ["ちかく", "近く"], ["びょういん", "病院"]],
        traps: [
          { pattern: "最近", msg: "Cảnh báo bẫy!「最近」là 'dạo gần đây' (thời gian). Gần địa điểm phải dùng「この近くに」." },
          { pattern: "どこ病院", msg: "Sai cấu trúc hỏi chỗ! Dùng「この近くに病院はありますか」." }
        ]
      },
      {
        id: "ar3", round: "Vòng 1 · Sửa 8 lỗi bài test",
        vi: "Chức năng đăng nhập (login) đã xong rồi nên anh/chị kiểm tra giúp em có được không ạ?",
        hint: "Chức năng = 機能 (きのう), đã xong = 終わりました, nhờ kiểm tra = 確認していただけますか.",
        modelHtml: "ログイン<ruby>機能<rt>きのう</rt></ruby>が<ruby>終<rt>お</rt></ruby>わりましたので、<ruby>確認<rt>かくにん</rt></ruby>していただけますか。",
        modelPlain: "ログイン機能が終わりましたので、確認していただけますか。",
        requiredGroups: [["おわり", "終わり", "かんりょう", "完了", "でき"], ["いただけますか", "いただけませんか", "もらえますか", "もらえませんか", "ください", "よろしいでしょうか"]],
        traps: [
          { pattern: "ましょう", msg: "Cảnh báo thái độ!「～ましょう」là 'cùng làm đi', không dùng để nhờ sếp kiểm tra. Hãy dùng「～ていただけますか」." },
          { pattern: "終わった", msg: "Nói với sếp/đồng nghiệp hãy dùng 丁寧体「終わりました」thay vì「終わった」." }
        ]
      },
      {
        id: "ar4", round: "Vòng 1 · Sửa 8 lỗi bài test",
        vi: "Xin lỗi, vì em chưa hiểu rõ câu hỏi vừa rồi nên anh/chị nói chậm lại một chút giúp em được không ạ?",
        hint: "Câu hỏi = 質問, chưa hiểu rõ = よく分からなかったので, nói chậm lại một chút = もう少しゆっくり話していただけますか (hoặc もう一度ゆっくり言っていただけますか).",
        modelHtml: "すみません、さっきの<ruby>質問<rt>しつもん</rt></ruby>がよく<ruby>分<rt>わ</rt></ruby>からなかったので、もう<ruby>少<rt>すこ</rt></ruby>しゆっくり<ruby>話<rt>はな</rt></ruby>していただけますか。",
        modelPlain: "すみません、さっきの質問がよく分からなかったので、もう少しゆっくり話していただけますか。",
        requiredGroups: [
          ["わからなかった", "分からなかった", "わかりません", "分かりません", "わからなくて", "分からなくて"],
          ["ゆっくり"],
          ["はなして", "話して", "いって", "言って"],
          ["いただけますか", "いただけませんか", "もらえますか", "もらえませんか", "ください"]
        ],
        traps: [
          { pattern: "も一度", msg: "Thiếu trường âm う! Phải là「もう一度 (もういちど)」." },
          { pattern: "言ます", msg: "Sai chia động từ! Phải là「言っていただけますか」." }
        ]
      },
      {
        id: "ar5", round: "Vòng 1 · Sửa 8 lỗi bài test",
        vi: "Ở trường đại học em đang học CNTT. Hiện tại em đang phát triển ứng dụng Web.",
        hint: "Học tại ĐH = 大学でITを勉強しています. Phát triển = 開発しています (かいはつしています).",
        modelHtml: "<ruby>大学<rt>だいがく</rt></ruby>でITを<ruby>勉強<rt>べんきょう</rt></ruby>しています。<ruby>今<rt>いま</rt></ruby>、Webアプリを<ruby>開発<rt>かいはつ</rt></ruby>しています。",
        modelPlain: "大学でITを勉強しています。今、Webアプリを開発しています。",
        requiredGroups: [["だいがく", "大学"], ["べんきょう", "勉強"], ["かいはつ", "開発"]],
        traps: [{ pattern: "間発", msg: "Nhầm chữ Hán! Phát triển là「開発」(かいはつ), không phải「間」." }]
      },
      {
        id: "ar6", round: "Vòng 1 · Sửa 8 lỗi bài test",
        vi: "Lý do em muốn làm việc ở Nhật là vì em muốn học phương pháp tạo ra dịch vụ tốt tại công ty Nhật.",
        hint: "Lý do = 理由は, muốn làm = 働きたい, phương pháp tạo ra = 作る方法, muốn học = 学びたいからです.",
        modelHtml: "<ruby>日本<rt>にほん</rt></ruby>で<ruby>働<rt>はたら</rt></ruby>きたい<ruby>理由<rt>りゆう</rt></ruby>は、<ruby>日本<rt>にほん</rt></ruby>の<ruby>会社<rt>かいしゃ</rt></ruby>でいいサービスを<ruby>作<rt>つく</rt></ruby>る<ruby>方法<rt>ほうほう</rt></ruby>を<ruby>学<rt>まな</rt></ruby>びたいからです。",
        modelPlain: "日本で働きたい理由は、日本の会社でいいサービスを作る方法を学びたいからです。",
        requiredGroups: [["はたらきたい", "働きたい"], ["りゆう", "理由"], ["まなびたい", "学びたい", "べんきょうしたい", "勉強したい"]],
        traps: []
      },
      {
        id: "ar7", round: "Vòng 1 · Sửa 8 lỗi bài test",
        vi: "Em đã kiểm tra tài liệu đặc tả (spec) rồi, nhưng vì vẫn còn điểm chưa hiểu nên em xin phép hỏi có được không ạ?",
        hint: "Spec = 仕様書 (しようしょ), điểm chưa hiểu = 分からない点, xin phép hỏi = 質問してもよろしいでしょうか.",
        modelHtml: "<ruby>仕様書<rt>しようしょ</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>しましたが、まだ<ruby>分<rt>わ</rt></ruby>からない<ruby>点<rt>てん</rt></ruby>があるので、<ruby>質問<rt>しつもん</rt></ruby>してもよろしいでしょうか。",
        modelPlain: "仕様書を確認しましたが、まだ分からない点があるので、質問してもよろしいでしょうか。",
        requiredGroups: [["しようしょ", "仕様書", "スペック"], ["かくにん", "確認", "よみ", "読み", "みま", "見ま"], ["しつもんしても", "質問しても", "きいても", "聞いても", "おききしても", "お聞きしても", "うかがっても", "伺っても"]],
        traps: [
          { pattern: "質問してもいい", msg: "Trong công sở/hỏi senpai về spec, nâng mức lịch sự từ「～してもいいですか」lên「～してもよろしいでしょうか」." },
          { pattern: "質問がありますか", msg: "Ngược chủ thể!「質問がありますか」= 'Anh/chị có câu hỏi không?'. Xin phép hỏi phải dùng「質問してもよろしいでしょうか」." },
          { pattern: "質問はありますか", msg: "Ngược chủ thể!「質問はありますか」= 'Anh/chị có câu hỏi không?'. Xin phép hỏi phải dùng「質問してもよろしいでしょうか」." }
        ]
      },
      {
        id: "ar8", round: "Vòng 1 · Sửa 8 lỗi bài test",
        vi: "Điều em đã dồn nhiều tâm huyết nhất ở đại học là kinh nghiệm phát triển ứng dụng Web trong nhóm 4 người.",
        hint: "Dồn tâm huyết nhất = 一番力を入れたこと, nhóm 4 người = 4人(よにん)のチーム.",
        modelHtml: "<ruby>私<rt>わたし</rt></ruby>が<ruby>大学<rt>だいがく</rt></ruby>で<ruby>一番<rt>いちばん</rt></ruby><ruby>力<rt>ちから</rt></ruby>を<ruby>入<rt>い</rt></ruby>れたことは、4<ruby>人<rt>にん</rt></ruby>のチームでWebアプリを<ruby>開発<rt>かいはつ</rt></ruby>した<ruby>経験<rt>けいけん</rt></ruby>です。",
        modelPlain: "私が大学で一番力を入れたことは、4人のチームでWebアプリを開発した経験です。",
        requiredGroups: [["ちから", "力"], ["4にん", "4人", "よにん", "四人"], ["けいけん", "経験"]],
        traps: [
          { pattern: "4ひと", msg: "Sai âm đếm! 4 người đọc là「よにん」, không phải「4ひと」." },
          { pattern: "よんにん", msg: "Sai âm đếm! 4 người đọc là「よにん」, không phải「よんにん」." }
        ]
      },
      {
        id: "ar9", round: "Vòng 2 · Đời sống & Công sở Bài 1–2",
        vi: "Tôi học tiếng Nhật được 1 năm rồi, nhưng hội thoại vẫn còn hơi kém.",
        hint: "Được 1 năm = 1年になりますが, hơi kém = まだちょっと苦手 (にがて) です / 下手 (へた) です.",
        modelHtml: "<ruby>日本語<rt>にほんご</rt></ruby>を<ruby>勉強<rt>べんきょう</rt></ruby>して1<ruby>年<rt>ねん</rt></ruby>になりますが、<ruby>会話<rt>かいわ</rt></ruby>はまだちょっと<ruby>苦手<rt>にがて</rt></ruby>です。",
        modelPlain: "日本語を勉強して1年になりますが、会話はまだちょっと苦手です。",
        requiredGroups: [["にほんご", "日本語"], ["1ねん", "1年", "いちねん"], ["にがて", "苦手", "へた", "下手", "ちょっと"]],
        traps: []
      },
      {
        id: "ar10", round: "Vòng 2 · Đời sống & Công sở Bài 1–2",
        vi: "Xin lỗi, vì mạng Internet hơi chậm nên anh/chị chờ một chút giúp em được không ạ?",
        hint: "Chậm = 遅い (おそい), chờ một chút giúp = 少し待っていただけますか.",
        modelHtml: "すみません、インターネットがちょっと<ruby>遅<rt>おそ</rt></ruby>いので、<ruby>少<rt>すこ</rt></ruby>し<ruby>待<rt>ま</rt></ruby>っていただけますか。",
        modelPlain: "すみません、インターネットがちょっと遅いので、少し待っていただけますか。",
        requiredGroups: [["おそ", "遅", "おも", "重", "わる", "悪"], ["まって", "待って", "おまち", "お待ち"]],
        traps: []
      },
      {
        id: "ar11", round: "Vòng 2 · Đời sống & Công sở Bài 1–2",
        vi: "Mỗi ngày việc học lập trình khá vất vả, nhưng rất thú vị và học hỏi được nhiều điều.",
        hint: "Vất vả = 大変 (たいへん), thú vị = おもしろい, học hỏi được nhiều = 勉強になります.",
        modelHtml: "<ruby>毎日<rt>まいにち</rt></ruby>、プログラミングの<ruby>勉強<rt>べんきょう</rt></ruby>は<ruby>大変<rt>たいへん</rt></ruby>ですが、とてもおもしろくて、<ruby>勉強<rt>べんきょう</rt></ruby>になります。",
        modelPlain: "毎日、プログラミングの勉強は大変ですが、とてもおもしろくて、勉強になります。",
        requiredGroups: [["たいへん", "大変", "むずかし", "難し"], ["おもしろ", "面白", "たのし", "楽し"], ["べんきょうになります", "勉強になります", "べんきょうになる", "勉強になる", "まなべます", "学べます", "まなびます", "学びます", "まなんで", "学んで", "べんきょうできます", "勉強できます"]],
        traps: []
      },
      {
        id: "ar12", round: "Vòng 2 · Đời sống & Công sở Bài 1–2",
        vi: "Đã lâu không gặp ạ. Cuộc sống ở Nhật anh/chị đã quen chưa ạ?",
        hint: "Từ Irodori Bài 1: お久しぶりです + 日本の生活に、もう慣れましたか.",
        modelHtml: "お<ruby>久<rt>ひさ</rt></ruby>しぶりです。<ruby>日本<rt>にほん</rt></ruby>の<ruby>生活<rt>せいかつ</rt></ruby>に、もう<ruby>慣<rt>な</rt></ruby>れましたか。",
        modelPlain: "お久しぶりです。日本の生活に、もう慣れましたか。",
        requiredGroups: [["ひさしぶり", "久しぶり"], ["なれました", "慣れました"]],
        traps: [
          { pattern: "慣れますか", msg: "Sai thì! Câu hỏi là 'đã quen chưa?' nên phải dùng quá khứ「もう慣れましたか」, không dùng hiện tại「慣れますか」." }
        ]
      },
      {
        id: "ar13", round: "Vòng 2 · Đời sống & Công sở Bài 1–2",
        vi: "Sở thích của tôi là nghe nhạc và phát triển ứng dụng Web.",
        hint: "Dùng danh từ hóa: 私の趣味は 音楽を聞くこと と Webアプリを開発すること です.",
        modelHtml: "<ruby>私<rt>わたし</rt></ruby>の<ruby>趣味<rt>しゅみ</rt></ruby>は<ruby>音楽<rt>おんがく</rt></ruby>を<ruby>聞<rt>き</rt></ruby>くことと、Webアプリを<ruby>開発<rt>かいはつ</rt></ruby>することです。",
        modelPlain: "私の趣味は音楽を聞くことと、Webアプリを開発することです。",
        requiredGroups: [["しゅみ", "趣味"], ["きくこと", "聞くこと", "聴くこと", "きくの", "聞くの", "聴くの"], ["かいはつ", "開発", "つくる", "作る"]],
        traps: []
      },
      {
        id: "ar14", round: "Vòng 2 · Đời sống & Công sở Bài 1–2",
        vi: "Vào ngày nghỉ, tôi thường chơi thể thao với bạn ở nhà thể chất, sau đó cùng nhau đi ăn.",
        hint: "Mẫu Bài 2: 休みの日は、たいてい友だちと体育館でスポーツをして、そのあと、みんなでご飯を食べます.",
        modelHtml: "<ruby>休<rt>やす</rt></ruby>みの<ruby>日<rt>ひ</rt></ruby>は、たいてい<ruby>友<rt>とも</rt></ruby>だちと<ruby>体育館<rt>たいいくかん</rt></ruby>でスポーツをして、そのあと、みんなでご飯を<ruby>食<rt>た</rt></ruby>べます。",
        modelPlain: "休みの日は、たいてい友だちと体育館でスポーツをして、そのあと、みんなでご飯を食べます。",
        requiredGroups: [["ともだち", "友だち", "友達"], ["スポーツ", "すぽーつ", "うんどう", "運動"], ["そのあと", "その後", "それから", "あとで", "後で"]],
        traps: []
      },
      {
        id: "ar15", round: "Vòng 2 · Đời sống & Công sở Bài 1–2",
        vi: "Tôi không thích đi ra ngoài cho lắm. Tôi thích nghỉ ngơi thư thả ở nhà.",
        hint: "Mẫu Bài 2: 出かけるのは、あまり好きじゃありません。家でゆっくりするのが好きです.",
        modelHtml: "<ruby>出<rt>で</rt></ruby>かけるのは、あまり<ruby>好<rt>す</rt></ruby>きじゃありません。<ruby>家<rt>いえ</rt></ruby>でゆっくりするのが<ruby>好<rt>す</rt></ruby>きです。",
        modelPlain: "出かけるのは、あまり好きじゃありません。家でゆっくりするのが好きです。",
        requiredGroups: [["でかける", "出かける", "がいしゅつ", "外出"], ["あまり", "あんまり"], ["ゆっくり", "のんびり", "やすむ", "休む"]],
        traps: []
      },
      {
        id: "ar16", round: "Vòng 3 · Mini Phỏng Vấn IT Trực Tiếp",
        vi: "[Phỏng vấn #1 - 自己紹介] Nhà tuyển dụng: '簡単に自己紹介をお願いします。' (Trả lời: Xin chào lần đầu gặp. Em đang học CNTT ở ĐH, hiện đang phát triển Web app học tiếng Nhật. Rất mong được giúp đỡ.)",
        hint: "初めまして + 大学でITを勉強しています + 日本語を勉強するWebアプリを開発しています + よろしくお願いします.",
        modelHtml: "<ruby>初<rt>はじ</rt></ruby>めまして。<ruby>大学<rt>だいがく</rt></ruby>でITを<ruby>勉強<rt>べんきょう</rt></ruby>しています。<ruby>今<rt>いま</rt></ruby>、<ruby>日本語<rt>にほんご</rt></ruby>を<ruby>勉強<rt>べんきょう</rt></ruby>するWebアプリを<ruby>開発<rt>かいはつ</rt></ruby>しています。よろしくお<ruby>願<rt>ねが</rt></ruby>いします。",
        modelPlain: "初めまして。大学でITを勉強しています。今、日本語を勉強するWebアプリを開発しています。よろしくお願いします。",
        requiredGroups: [["はじめまして", "初めまして"], ["だいがく", "大学"], ["かいはつ", "開発", "つくって", "作って", "せいさく", "制作"], ["よろしく"]],
        traps: []
      },
      {
        id: "ar17", round: "Vòng 3 · Mini Phỏng Vấn IT Trực Tiếp",
        vi: "[Phỏng vấn #2 - 学習期間] Nhà tuyển dụng: '日本語を勉強して、どのぐらいになりますか？' (Trả lời: Em học tiếng Nhật được 1 năm rồi. Hiện tại mỗi ngày em đều đang luyện nghe và hội thoại.)",
        hint: "日本語を勉強して、1年になります。今、毎日リスニングと会話を練習しています.",
        modelHtml: "<ruby>日本語<rt>にほんご</rt></ruby>を<ruby>勉強<rt>べんきょう</rt></ruby>して、1<ruby>年<rt>ねん</rt></ruby>になります。<ruby>今<rt>いま</rt></ruby>、<ruby>毎日<rt>まいにち</rt></ruby>リスニングと<ruby>会話<rt>かいわ</rt></ruby>を<ruby>練習<rt>れんしゅう</rt></ruby>しています。",
        modelPlain: "日本語を勉強して、1年になります。今、毎日リスニングと会話を練習しています。",
        requiredGroups: [["1ねん", "1年", "いちねん", "一年", "なります"], ["まいにち", "毎日"], ["れんしゅう", "練習", "べんきょう", "勉強"]],
        traps: []
      },
      {
        id: "ar18", round: "Vòng 3 · Mini Phỏng Vấn IT Trực Tiếp",
        vi: "[Phỏng vấn #3 - チーム開発] Nhà tuyển dụng: 'チーム開発はどうでしたか？' (Trả lời: Việc phát triển theo nhóm 4 người tuy vất vả nhưng rất vui và học hỏi được nhiều điều.)",
        hint: "4人(よにん)のチームでの開発は大変でしたが、とても楽しくて、勉強になりました.",
        modelHtml: "4<ruby>人<rt>にん</rt></ruby>のチームでの<ruby>開発<rt>かいはつ</rt></ruby>は<ruby>大変<rt>たいへん</rt></ruby>でしたが、とても<ruby>楽<rt>たの</rt></ruby>しくて、<ruby>勉強<rt>べんきょう</rt></ruby>になりました。",
        modelPlain: "4人のチームでの開発は大変でしたが、とても楽しくて、勉強になりました。",
        requiredGroups: [["4にん", "4人", "よにん", "四人"], ["たいへん", "大変", "むずかし", "難し"], ["たのし", "楽し", "おもしろ", "面白"], ["べんきょうになりました", "勉強になりました", "べんきょうになった", "勉強になった", "まなべました", "学べました", "まなびました", "学びました", "まなんで", "学んで", "べんきょうできました", "勉強できました"]],
        traps: [
          { pattern: "4ひと", msg: "Nhắc lại bẫy: 4 người là「よにん」!" },
          { pattern: "よんにん", msg: "Nhắc lại bẫy: 4 người là「よにん」!" },
          { pattern: "大変ですが", msg: "Sai thì! Câu hỏi là quá khứ「どうでしたか？」nên phải dùng「大変でしたが」." },
          { pattern: "学べます", msg: "Sai thì! Câu hỏi là quá khứ「どうでしたか？」nên phải dùng「学べました」(hoặc「勉強になりました」)." },
          { pattern: "勉強になります", msg: "Sai thì! Câu hỏi là quá khứ「どうでしたか？」nên phải dùng「勉強になりました」(hoặc「学べました」)." },
          { pattern: "楽しいです", msg: "Sai thì! Câu hỏi là quá khứ「どうでしたか？」nên phải chia quá khứ「楽しくて…／楽しかったです」." }
        ]
      },
      {
        id: "ar19", round: "Vòng 3 · Mini Phỏng Vấn IT Trực Tiếp",
        vi: "[Phỏng vấn #4 - 休日の過ごし方] Nhà tuyển dụng: '休みの日は、いつも何をしていますか？' (Trả lời: Ngày nghỉ em thường đọc blog công nghệ ở nhà và đôi khi nói chuyện với bạn ở quán cà phê.)",
        hint: "休みの日は、たいてい家で技術のブログを読んで、ときどき友だちとカフェで話します (技術 ぎじゅつ = công nghệ).",
        modelHtml: "<ruby>休<rt>やす</rt></ruby>みの<ruby>日<rt>ひ</rt></ruby>は、たいてい<ruby>家<rt>いえ</rt></ruby>で<ruby>技術<rt>ぎじゅつ</rt></ruby>のブログを<ruby>読<rt>よ</rt></ruby>んで、ときどき<ruby>友<rt>とも</rt></ruby>だちとカフェで<ruby>話<rt>はな</rt></ruby>します。",
        modelPlain: "休みの日は、たいてい家で技術のブログを読んで、ときどき友だちとカフェで話します。",
        requiredGroups: [["いえ", "家", "うち", "じたく", "自宅"], ["よんで", "読んで", "よんだり", "読んだり", "よみます", "読みます"], ["はなし", "話し", "はなします", "話します", "おしゃべり"]],
        traps: []
      },
      {
        id: "ar20", round: "Vòng 3 · Mini Phỏng Vấn IT Trực Tiếp",
        vi: "[Phỏng vấn #5 - 逆質問] Nhà tuyển dụng: '最後に、何か質問はありますか？' (Trả lời: Dạ, em xin phép hỏi một câu về việc đào tạo nhân viên mới có được không ạ? — Gợi ý: 研修 けんしゅう = đào tạo).",
        hint: "はい、新入社員(しんにゅうしゃいん)の研修(けんしゅう)について、一つ質問してもよろしいでしょうか.",
        modelHtml: "はい、<ruby>新入社員<rt>しんにゅうしゃいん</rt></ruby>の<ruby>研修<rt>けんしゅう</rt></ruby>について、<ruby>一<rt>ひと</rt></ruby>つ<ruby>質問<rt>しつもん</rt></ruby>してもよろしいでしょうか。",
        modelPlain: "はい、新入社員の研修について、一つ質問してもよろしいでしょうか。",
        requiredGroups: [
          ["しんにゅうしゃいん", "新入社員"],
          ["けんしゅう", "研修", "トレーニング"],
          ["について"],
          ["しつもんしても", "質問しても", "きいても", "聞いても", "おききしても", "お聞きしても", "うかがっても", "伺っても"]
        ],
        traps: [
          { pattern: "研修の新入社員", msg: "Ngược trật tự「AのB」! Phải là「新入社員の研修」(khóa đào tạo của nhân viên mới)." },
          { pattern: "質問がありますか", msg: "Ngược chủ thể!「質問がありますか」= 'Anh/chị có câu hỏi không?'. Xin phép hỏi phải dùng「一つ質問してもよろしいでしょうか」." },
          { pattern: "質問はありますか", msg: "Ngược chủ thể!「質問はありますか」= 'Anh/chị có câu hỏi không?'. Xin phép hỏi phải dùng「一つ質問してもよろしいでしょうか」." },
          { pattern: "質問してもいい", msg: "Phỏng vấn cuối buổi (逆質問): không dùng「いいですか」, bắt buộc dùng「質問してもよろしいでしょうか」." }
        ]
      }
    ]
  }
};
