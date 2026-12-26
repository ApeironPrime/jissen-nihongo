window.JISSEN_DAYS = window.JISSEN_DAYS || {};
window.JISSEN_DAYS[2] = {
  meta: {
    day: 2,
    totalDays: 180,
    dayTitle: "Vá 6 lỗi Ngày 01 · 45 Từ Thời tiết & IT · Irodori Bài 3–4",
    caDurationsMinutes: { 1: 60, 2: 90, 3: 60, 4: 30 },
  },

  roadmapPhases: [
    {
      title: "Giai đoạn 1 (12/2026 – T1/2027): Đập đi xây lại gốc N5–N4 & Xóa mù âm đọc + Hán Việt",
      items: [
        "Vá sạch gốc phát âm, bộ đếm, trợ từ (で/の/について), chủ thể gọi tên (先輩、), thì quá khứ–hiện tại và chia 3 nhóm động từ < 2s/từ.",
        "Nạp 1.500 từ lõi + 350 Kanji (kèm âm Hán Việt & gõ Hiragana thuần); hoàn thành Irodori A1 → Sơ cấp 1 & 2 (A2) với shadowing cắt nhỏ ≤ 20s/câu."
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
        "Nhánh Chắc Chắn: Chốt cứng N3 + Thi 04/07 + PV trong Tháng 7/2027 → Mở khóa Chiến dịch N2 Real từ Tháng 8/2027."
      ]
    }
  ],

  vocabSession: {
    eyebrow: "CA 1 · 60 PHÚT · TỪ VỰNG BÀI 3–4 & IT THỰC CHIẾN",
    title: "45 Từ Thời Tiết, Nối Câu & Công Sở Ngày 02 (Kèm Hán Việt)",
    subtitle:
      "Học chắc âm đọc + Hán Việt của Irodori SC1 Bài 3–4 cùng từ khóa báo cáo IT. Hoàn thành 25 câu Nhớ Từ và 36 thẻ gõ Hiragana thuần.",

    vocabGroups: [
      { id: "g1", label: "Nhóm 1 · Bốn Mùa & Nhiệt Độ" },
      { id: "g2", label: "Nhóm 2 · Thời Tiết & Hiện Tượng" },
      { id: "g3", label: "Nhóm 3 · Thời Gian & Từ Chỉ Lượng" },
      { id: "g4", label: "Nhóm 4 · Động Từ & Từ Nối Ý" },
      { id: "g5", label: "Nhóm 5 · Công Sở IT & Vá Lỗi Ngày 01" }
    ],

    vocabDeck: [
      // Nhóm 1: Bốn mùa & Nhiệt độ
      {
        id: "v1", group: "g1", wordHtml: "<ruby>春<rt>はる</rt></ruby>", kanji: "春", reading: "はる",
        hanViet: "XUÂN", hanVietDetail: "春 XUÂN (mùa xuân)",
        pos: "Danh từ", vi: "Mùa xuân", note: "Thường đi với 桜の花が咲く.",
        exHtml: "<ruby>春<rt>はる</rt></ruby>は<ruby>桜<rt>さくら</rt></ruby>の<ruby>花<rt>はな</rt></ruby>が<ruby>咲<rt>さ</rt></ruby>きます。", exPlain: "春は桜の花が咲きます。", exVi: "Mùa xuân hoa anh đào nở."
      },
      {
        id: "v2", group: "g1", wordHtml: "<ruby>夏<rt>なつ</rt></ruby>", kanji: "夏", reading: "なつ",
        hanViet: "HẠ", hanVietDetail: "夏 HẠ (mùa hè)",
        pos: "Danh từ", vi: "Mùa hè", note: "Đọc âm Kun なつ (không đọc か).",
        exHtml: "<ruby>夏<rt>なつ</rt></ruby>はとても<ruby>暑<rt>あつ</rt></ruby>いです。", exPlain: "夏はとても暑いです。", exVi: "Mùa hè rất nóng."
      },
      {
        id: "v3", group: "g1", wordHtml: "<ruby>秋<rt>あき</rt></ruby>", kanji: "秋", reading: "あき",
        hanViet: "THU", hanVietDetail: "秋 THU (mùa thu)",
        pos: "Danh từ", vi: "Mùa thu", note: "Gắn với もみじ (lá đỏ) và すずしい.",
        exHtml: "<ruby>秋<rt>あき</rt></ruby>はすずしくなります。", exPlain: "秋はすずしくなります。", exVi: "Mùa thu trời trở nên mát mẻ."
      },
      {
        id: "v4", group: "g1", wordHtml: "<ruby>冬<rt>ふゆ</rt></ruby>", kanji: "冬", reading: "ふゆ",
        hanViet: "ĐÔNG", hanVietDetail: "冬 ĐÔNG (mùa đông)",
        pos: "Danh từ", vi: "Mùa đông", note: "Đọc ふゆ (không có trường âm).",
        exHtml: "<ruby>冬<rt>ふゆ</rt></ruby>は<ruby>雪<rt>ゆき</rt></ruby>が<ruby>降<rt>ふ</rt></ruby>ります。", exPlain: "冬は雪が降ります。", exVi: "Mùa đông có tuyết rơi."
      },
      {
        id: "v5", group: "g1", wordHtml: "<ruby>季節<rt>きせつ</rt></ruby>", kanji: "季節", reading: "きせつ",
        hanViet: "QUÝ TIẾT", hanVietDetail: "季 QUÝ (mùa) · 節 TIẾT (tiết khí)",
        pos: "Danh từ", vi: "Mùa (trong năm)", note: "Hỏi mùa thích: 好きな季節はいつですか.",
        exHtml: "<ruby>好<rt>す</rt></ruby>きな<ruby>季節<rt>きせつ</rt></ruby>はいつですか。", exPlain: "好きな季節はいつですか。", exVi: "Bạn thích mùa nào nhất?"
      },
      {
        id: "v6", group: "g1", wordHtml: "<ruby>天気<rt>てんき</rt></ruby>", kanji: "天気", reading: "てんき",
        hanViet: "THIÊN KHÍ", hanVietDetail: "天 THIÊN (trời) · 気 KHÍ (khí hậu)",
        pos: "Danh từ", vi: "Thời tiết", note: "Chào hỏi kinh điển: 今日はいい天気ですね.",
        exHtml: "<ruby>今日<rt>きょう</rt></ruby>はいい<ruby>天気<rt>てんき</rt></ruby>ですね。", exPlain: "今日はいい天気ですね。", exVi: "Hôm nay thời tiết đẹp nhỉ."
      },
      {
        id: "v7", group: "g1", wordHtml: "<ruby>暑<rt>あつ</rt></ruby>い", kanji: "暑い", reading: "あつい",
        hanViet: "THỬ", hanVietDetail: "暑 THỬ (nóng bức - thời tiết)",
        pos: "Tính từ い", vi: "Nóng (thời tiết)", note: "Phân biệt 暑い (thời tiết) với 熱い (đồ vật nóng).",
        exHtml: "<ruby>朝<rt>あさ</rt></ruby>から<ruby>暑<rt>あつ</rt></ruby>いですね。", exPlain: "朝から暑いですね。", exVi: "Từ sáng trời đã nóng rồi nhỉ."
      },
      {
        id: "v8", group: "g1", wordHtml: "<ruby>寒<rt>さむ</rt></ruby>い", kanji: "寒い", reading: "さむい",
        hanViet: "HÀN", hanVietDetail: "寒 HÀN (lạnh lẽo - thời tiết)",
        pos: "Tính từ い", vi: "Lạnh (thời tiết)", note: "Quá khứ: 寒かったです (さむかったです).",
        exHtml: "<ruby>昨日<rt>きのう</rt></ruby>は<ruby>寒<rt>さむ</rt></ruby>かったです。", exPlain: "昨日は寒かったです。", exVi: "Hôm qua trời đã lạnh."
      },
      {
        id: "v9", group: "g1", wordHtml: "<ruby>涼<rt>すず</rt></ruby>しい", kanji: "涼しい", reading: "すずしい",
        hanViet: "LƯƠNG", hanVietDetail: "涼 LƯƠNG (mát mẻ)",
        pos: "Tính từ い", vi: "Mát mẻ", note: "Chuyển biến: 涼しくなります (trở nên mát).",
        exHtml: "<ruby>秋<rt>あき</rt></ruby>は<ruby>涼<rt>すず</rt></ruby>しくなります。", exPlain: "秋は涼しくなります。", exVi: "Mùa thu trời trở nên mát mẻ."
      },

      // Nhóm 2: Thời tiết & Hiện tượng
      {
        id: "v10", group: "g2", wordHtml: "<ruby>暖<rt>あたた</rt></ruby>かい", kanji: "暖かい", reading: "あたたかい",
        hanViet: "NOÃN", hanVietDetail: "暖 NOÃN (ấm áp - khí hậu)",
        pos: "Tính từ い", vi: "Ấm áp (thời tiết)", note: "Đồ ăn/nước ấm viết 温かい (cùng đọc あたたかい).",
        exHtml: "だいぶ<ruby>暖<rt>あたた</rt></ruby>かくなりましたね。", exPlain: "だいぶ暖かくなりましたね。", exVi: "Trời ấm lên đáng kể rồi nhỉ."
      },
      {
        id: "v11", group: "g2", wordHtml: "<ruby>雨<rt>あめ</rt></ruby>", kanji: "雨", reading: "あめ",
        hanViet: "VŨ", hanVietDetail: "雨 VŨ (mưa)",
        pos: "Danh từ", vi: "Cơn mưa", note: "Cụm động từ: 雨が降る (あめがふる).",
        exHtml: "<ruby>昨日<rt>きのう</rt></ruby>はすごい<ruby>雨<rt>あめ</rt></ruby>でしたね。", exPlain: "昨日はすごい雨でしたね。", exVi: "Hôm qua mưa to quá nhỉ."
      },
      {
        id: "v12", group: "g2", wordHtml: "<ruby>雪<rt>ゆき</rt></ruby>", kanji: "雪", reading: "ゆき",
        hanViet: "TUYẾT", hanVietDetail: "雪 TUYẾT (tuyết rơi)",
        pos: "Danh từ", vi: "Tuyết", note: "Đi với が降ります (がふります).",
        exHtml: "<ruby>雪<rt>ゆき</rt></ruby>がたくさん<ruby>降<rt>ふ</rt></ruby>ります。", exPlain: "雪がたくさん降ります。", exVi: "Tuyết rơi rất nhiều."
      },
      {
        id: "v13", group: "g2", wordHtml: "<ruby>風<rt>かぜ</rt></ruby>", kanji: "風", reading: "かぜ",
        hanViet: "PHONG", hanVietDetail: "風 PHONG (gió)",
        pos: "Danh từ", vi: "Gió", note: "Đồng âm với 風邪 (cảm cúm). Gió thổi: 風が吹く.",
        exHtml: "<ruby>明日<rt>あした</rt></ruby>は<ruby>風<rt>かぜ</rt></ruby>が<ruby>強<rt>つよ</rt></ruby>くなります。", exPlain: "明日は風が強くなります。", exVi: "Ngày mai gió sẽ mạnh lên."
      },
      {
        id: "v14", group: "g2", wordHtml: "<ruby>晴<rt>は</rt></ruby>れ", kanji: "晴れ", reading: "はれ",
        hanViet: "TÌNH", hanVietDetail: "晴 TÌNH (trời quang đãng, nắng)",
        pos: "Danh từ", vi: "Trời nắng, quang đãng", note: "Động từ nhóm 2: 晴れる (はれる).",
        exHtml: "<ruby>朝<rt>あさ</rt></ruby>は<ruby>晴<rt>は</rt></ruby>れでした。", exPlain: "朝は晴れでした。", exVi: "Buổi sáng trời đã nắng."
      },
      {
        id: "v15", group: "g2", wordHtml: "<ruby>曇<rt>くも</rt></ruby>り", kanji: "曇り", reading: "くもり",
        hanViet: "ĐÀM", hanVietDetail: "曇 ĐÀM (nhiều mây, âm u)",
        pos: "Danh từ", vi: "Trời nhiều mây, âm u", note: "Động từ nhóm 1: 曇る (くもる).",
        exHtml: "<ruby>今日<rt>きょう</rt></ruby>は<ruby>曇<rt>くも</rt></ruby>りです。", exPlain: "今日は曇りです。", exVi: "Hôm nay trời âm u nhiều mây."
      },
      {
        id: "v16", group: "g2", wordHtml: "<ruby>降<rt>ふ</rt></ruby>る", kanji: "降る", reading: "ふる",
        hanViet: "GIÁNG", hanVietDetail: "降 GIÁNG (rơi xuống từ trời)",
        pos: "Động từ Nhóm 1", vi: "Rơi (mưa, tuyết)", note: "Thể て: 降って (ふって). KHÔNG nhầm với 落ちる.",
        exHtml: "<ruby>今<rt>いま</rt></ruby>も<ruby>少<rt>すこ</rt></ruby>し<ruby>降<rt>ふ</rt></ruby>っています。", exPlain: "今も少し降っています。", exVi: "Bây giờ mưa vẫn đang rơi nhẹ."
      },
      {
        id: "v17", group: "g2", wordHtml: "<ruby>吹<rt>ふ</rt></ruby>く", kanji: "吹く", reading: "ふく",
        hanViet: "XÚY", hanVietDetail: "吹 XÚY (thổi)",
        pos: "Động từ Nhóm 1", vi: "Thổi (gió)", note: "Thể て: 吹いて (ふいて). Đi với trợ từ が.",
        exHtml: "<ruby>強<rt>つよ</rt></ruby>い<ruby>風<rt>かぜ</rt></ruby>が<ruby>吹<rt>ふ</rt></ruby>いています。", exPlain: "強い風が吹いています。", exVi: "Gió mạnh đang thổi."
      },
      {
        id: "v18", group: "g2", wordHtml: "<ruby>強<rt>つよ</rt></ruby>い", kanji: "強い", reading: "つよい",
        hanViet: "CƯỜNG", hanVietDetail: "強 CƯỜNG (mạnh mẽ)",
        pos: "Tính từ い", vi: "Mạnh (gió, ý chí)", note: "Quá khứ: 強かったです (つよかったです).",
        exHtml: "<ruby>昨日<rt>きのう</rt></ruby>は<ruby>風<rt>かぜ</rt></ruby>が<ruby>強<rt>つよ</rt></ruby>かったです。", exPlain: "昨日は風が強かったです。", exVi: "Hôm qua gió rất mạnh."
      },

      // Nhóm 3: Thời gian & Lượng từ
      {
        id: "v19", group: "g3", wordHtml: "<ruby>一年中<rt>いちねんじゅう</rt></ruby>", kanji: "一年中", reading: "いちねんじゅう",
        hanViet: "NHẤT NIÊN TRUNG", hanVietDetail: "一 NHẤT · 年 NIÊN · 中 TRUNG (suốt cả năm)",
        pos: "Danh từ / Phó từ", vi: "Suốt cả năm, quanh năm", note: "Chữ 中 đọc biến âm じゅう.",
        exHtml: "<ruby>一年中<rt>いちねんじゅう</rt></ruby>、<ruby>夏<rt>なつ</rt></ruby>です。", exPlain: "一年中、夏です。", exVi: "Quanh năm đều là mùa hè."
      },
      {
        id: "v20", group: "g3", wordHtml: "<ruby>梅雨<rt>つゆ</rt></ruby>", kanji: "梅雨", reading: "つゆ",
        hanViet: "MAI VŨ", hanVietDetail: "梅 MAI (quả mơ) · 雨 VŨ (mưa)",
        pos: "Danh từ", vi: "Mùa mưa phùn Nhật (T6–T7)", note: "Đọc đặc biệt つゆ (KHÔNG đọc ばいう trong giao tiếp thường).",
        exHtml: "<ruby>梅雨<rt>つゆ</rt></ruby>は<ruby>雨<rt>あめ</rt></ruby>がたくさん<ruby>降<rt>ふ</rt></ruby>ります。", exPlain: "梅雨は雨がたくさん降ります。", exVi: "Vào mùa mưa phùn trời mưa rất nhiều."
      },
      {
        id: "v21", group: "g3", wordHtml: "<ruby>雨季<rt>うき</rt></ruby>", kanji: "雨季", reading: "うき",
        hanViet: "VŨ QUÝ", hanVietDetail: "雨 VŨ (mưa) · 季 QUÝ (mùa)",
        pos: "Danh từ", vi: "Mùa mưa (khí hậu nhiệt đới)", note: "Dùng miêu tả Việt Nam với người Nhật.",
        exHtml: "ベトナムには<ruby>雨季<rt>うき</rt></ruby>と<ruby>乾季<rt>かんき</rt></ruby>があります。", exPlain: "ベトナムには雨季と乾季があります。", exVi: "Việt Nam có mùa mưa và mùa khô."
      },
      {
        id: "v22", group: "g3", wordHtml: "<ruby>乾季<rt>かんき</rt></ruby>", kanji: "乾季", reading: "かんき",
        hanViet: "CAN QUÝ", hanVietDetail: "乾 CAN (khô ráo) · 季 QUÝ (mùa)",
        pos: "Danh từ", vi: "Mùa khô", note: "Đi cặp với 雨季 (うき).",
        exHtml: "<ruby>乾季<rt>かんき</rt></ruby>はとても<ruby>暑<rt>あつ</rt></ruby>いです。", exPlain: "乾季はとても暑いです。", exVi: "Mùa khô trời rất nóng."
      },
      {
        id: "v23", group: "g3", wordHtml: "ゆうべ", kanji: "ゆうべ", reading: "ゆうべ",
        hanViet: "KHÔNG KANJI (tối qua)", hanVietDetail: "Thường viết Hiragana (Kanji: 昨夜)",
        pos: "Danh từ thời gian", vi: "Tối qua", note: "Đồng nghĩa thân mật với 昨日の夜.",
        exHtml: "ゆうべも<ruby>暑<rt>あつ</rt></ruby>かったですね。", exPlain: "ゆうべも暑かったですね。", exVi: "Tối qua trời cũng nóng nhỉ."
      },
      {
        id: "v24", group: "g3", wordHtml: "<ruby>夜中<rt>よなか</rt></ruby>", kanji: "夜中", reading: "よなか",
        hanViet: "DẠ TRUNG", hanVietDetail: "夜 DẠ (đêm) · 中 TRUNG (giữa đêm)",
        pos: "Danh từ thời gian", vi: "Nửa đêm, trong đêm", note: "Đọc よなか (KHÔNG đọc やちゅう trong văn nói này).",
        exHtml: "<ruby>雨<rt>あめ</rt></ruby>は<ruby>夜中<rt>よなか</rt></ruby>にやみます。", exPlain: "雨は夜中にやみます。", exVi: "Mưa sẽ tạnh vào giữa đêm."
      },
      {
        id: "v25", group: "g3", wordHtml: "<ruby>明日<rt>あした</rt></ruby>", kanji: "明日", reading: "あした",
        hanViet: "MINH NHẬT", hanVietDetail: "明 MINH (sáng/ngày mai) · 日 NHẬT (ngày)",
        pos: "Danh từ thời gian", vi: "Ngày mai", note: "Văn nói: あした. Văn trang trọng/bản tin: あす.",
        exHtml: "<ruby>明日<rt>あした</rt></ruby>は<ruby>晴<rt>は</rt></ruby>れるでしょう。", exPlain: "明日は晴れるでしょう。", exVi: "Ngày mai có lẽ trời sẽ nắng."
      },
      {
        id: "v26", group: "g3", wordHtml: "<ruby>毎日<rt>まいにち</rt></ruby>", kanji: "毎日", reading: "まいにち",
        hanViet: "MỖI NHẬT", hanVietDetail: "毎 MỖI (mỗi) · 日 NHẬT (ngày)",
        pos: "Danh từ / Phó từ", vi: "Mỗi ngày", note: "KHÔNG cần trợ từ に sau 毎日.",
        exHtml: "<ruby>毎日<rt>まいにち</rt></ruby>、<ruby>日本語<rt>にほんご</rt></ruby>を<ruby>練習<rt>れんしゅう</rt></ruby>します。", exPlain: "毎日、日本語を練習します。", exVi: "Mỗi ngày tôi đều luyện tiếng Nhật."
      },
      {
        id: "v27", group: "g3", wordHtml: "たくさん", kanji: "たくさん", reading: "たくさん",
        hanViet: "KHÔNG KANJI (nhiều)", hanVietDetail: "Dạng thường dùng Hiragana",
        pos: "Phó từ / Danh từ", vi: "Nhiều", note: "Đứng trước động từ không cần trợ từ.",
        exHtml: "<ruby>雨<rt>あめ</rt></ruby>がたくさん<ruby>降<rt>ふ</rt></ruby>ります。", exPlain: "雨がたくさん降ります。", exVi: "Mưa rơi rất nhiều."
      },

      // Nhóm 4: Động từ & Từ nối ý
      {
        id: "v28", group: "g4", wordHtml: "<ruby>咲<rt>さ</rt></ruby>く", kanji: "咲く", reading: "さく",
        hanViet: "TIẾU", hanVietDetail: "咲 TIẾU (nở hoa)",
        pos: "Động từ Nhóm 1", vi: "Nở (hoa)", note: "Thể て: 咲いて (さいて). Đi với が.",
        exHtml: "<ruby>桜<rt>さくら</rt></ruby>の<ruby>花<rt>はな</rt></ruby>が<ruby>咲<rt>さ</rt></ruby>きます。", exPlain: "桜の花が咲きます。", exVi: "Hoa anh đào nở."
      },
      {
        id: "v29", group: "g4", wordHtml: "<ruby>鳴<rt>な</rt></ruby>く", kanji: "鳴く", reading: "なく",
        hanViet: "MINH", hanVietDetail: "鳴 MINH (tiếng kêu động vật/côn trùng)",
        pos: "Động từ Nhóm 1", vi: "Kêu, hót (chim, ve sầu)", note: "Khác 泣く (người khóc).",
        exHtml: "<ruby>夏<rt>なつ</rt></ruby>はセミが<ruby>鳴<rt>な</rt></ruby>きます。", exPlain: "夏はセミが鳴きます。", exVi: "Mùa hè ve sầu kêu."
      },
      {
        id: "v30", group: "g4", wordHtml: "<ruby>遊<rt>あそ</rt></ruby>ぶ", kanji: "遊ぶ", reading: "あそぶ",
        hanViet: "DU", hanVietDetail: "遊 DU (vui chơi)",
        pos: "Động từ Nhóm 1", vi: "Chơi, đi chơi", note: "Thể て: 遊んで (あそんで) — có 濁音 で!",
        exHtml: "<ruby>海<rt>うみ</rt></ruby>や<ruby>山<rt>やま</rt></ruby>で<ruby>遊<rt>あそ</rt></ruby>ぶのが<ruby>好<rt>す</rt></ruby>きです。", exPlain: "海や山で遊ぶのが好きです。", exVi: "Tôi thích đi chơi ở biển và núi."
      },
      {
        id: "v31", group: "g4", wordHtml: "<ruby>始<rt>はじ</rt></ruby>める", kanji: "始める", reading: "はじめる",
        hanViet: "THỦY", hanVietDetail: "始 THỦY (bắt đầu làm gì đó)",
        pos: "Động từ Nhóm 2", vi: "Bắt đầu (tha động từ)", note: "Sửa lỗi Câu 2 Ngày 01: 勉強し始めてから1年.",
        exHtml: "1<ruby>年前<rt>ねんまえ</rt></ruby>に<ruby>勉強<rt>べんきょう</rt></ruby>し<ruby>始<rt>はじ</rt></ruby>めました。", exPlain: "1年前に勉強し始めました。", exVi: "Tôi bắt đầu học từ 1 năm trước."
      },
      {
        id: "v32", group: "g4", wordHtml: "なる", kanji: "なる", reading: "なる",
        hanViet: "THÀNH (viết Hiragana)", hanVietDetail: "変 thành/trở nên: い→く / な・N→に + なる",
        pos: "Động từ Nhóm 1", vi: "Trở nên, thành", note: "Thể て: なって. Dùng cho 1年になります, 寒くなります.",
        exHtml: "<ruby>冬<rt>ふゆ</rt></ruby>はとても<ruby>寒<rt>さむ</rt></ruby>くなります。", exPlain: "冬はとても寒くなります。", exVi: "Mùa đông trời trở nên rất lạnh."
      },
      {
        id: "v33", group: "g4", wordHtml: "〜について", kanji: "〜について", reading: "について",
        hanViet: "CẤU TRÚC TRỢ TỪ", hanVietDetail: "N + について + V (hỏi/nói VỀ chủ đề N)",
        pos: "Cụm trợ từ", vi: "Về (một chủ đề)", note: "Vá lỗi ar20 Ngày 01: KHÔNG dùng の trước động từ 質問する!",
        exHtml: "<ruby>研修<rt>けんしゅう</rt></ruby>について、<ruby>質問<rt>しつもん</rt></ruby>してもよろしいでしょうか。", exPlain: "研修について、質問してもよろしいでしょうか。", exVi: "Em xin phép hỏi về việc đào tạo có được không ạ?"
      },
      {
        id: "v34", group: "g4", wordHtml: "〜ですから", kanji: "〜ですから", reading: "ですから",
        hanViet: "CẤU TRÚC LÝ DO", hanVietDetail: "Trả lời câu hỏi どうしてですか？",
        pos: "Liên kết", vi: "Vì là... (nên...)", note: "Hay đứng cuối câu trả lời phỏng vấn: 好きですから。",
        exHtml: "<ruby>暑<rt>あつ</rt></ruby>いのが<ruby>苦手<rt>にがて</rt></ruby>ですから。", exPlain: "暑いのが苦手ですから。", exVi: "Vì tôi không chịu được nóng ạ."
      },
      {
        id: "v35", group: "g4", wordHtml: "それに", kanji: "それに", reading: "それに",
        hanViet: "LIÊN TỪ BỔ SUNG", hanVietDetail: "Hơn nữa / Thêm vào đó",
        pos: "Liên từ", vi: "Hơn nữa, thêm vào đó", note: "Nối lý do thứ 2 rất tự nhiên trong Kaiwa & phỏng vấn.",
        exHtml: "それに、<ruby>果物<rt>くだもの</rt></ruby>もおいしいです。", exPlain: "それに、果物もおいしいです。", exVi: "Hơn nữa, trái cây cũng rất ngon."
      },
      {
        id: "v36", group: "g4", wordHtml: "<ruby>短<rt>みじか</rt></ruby>い / <ruby>長<rt>なが</rt></ruby>い", kanji: "短い / 長い", reading: "みじかい",
        hanViet: "ĐOẢN / TRƯỜNG", hanVietDetail: "短 ĐOẢN (ngắn) · 長 TRƯỜNG (dài)",
        pos: "Tính từ い", vi: "Ngắn / Dài", note: "Cặp trái nghĩa hay xuất hiện khi miêu tả mùa/code/họp.",
        exHtml: "<ruby>夏<rt>なつ</rt></ruby>は<ruby>短<rt>みじか</rt></ruby>くて、<ruby>冬<rt>ふゆ</rt></ruby>は<ruby>長<rt>なが</rt></ruby>いです。", exPlain: "夏は短くて、冬は長いです。", exVi: "Mùa hè thì ngắn, mùa đông thì dài."
      },

      // Nhóm 5: Công sở IT & Vá lỗi Ngày 01
      {
        id: "v37", group: "g5", wordHtml: "<ruby>技術<rt>ぎじゅつ</rt></ruby>ブログ", kanji: "技術ブログ", reading: "ぎじゅつぶろぐ",
        hanViet: "KỸ THUẬT", hanVietDetail: "技 KỸ · 術 THUẬT (công nghệ/kỹ thuật)",
        pos: "Danh từ IT", vi: "Blog công nghệ (Qiita/Zenn)", note: "Chú ý KHÔNG có trường âm sau じゅ: ぎ・じゅ・つ.",
        exHtml: "<ruby>休<rt>やす</rt></ruby>みの<ruby>日<rt>ひ</rt></ruby>に<ruby>技術<rt>ぎじゅつ</rt></ruby>ブログを<ruby>読<rt>よ</rt></ruby>みます。", exPlain: "休みの日に技術ブログを読みます。", exVi: "Ngày nghỉ tôi đọc blog công nghệ."
      },
      {
        id: "v38", group: "g5", wordHtml: "<ruby>新入社員<rt>しんにゅうしゃいん</rt></ruby>", kanji: "新入社員", reading: "しんにゅうしゃいん",
        hanViet: "TÂN NHẬP XÃ VIÊN", hanVietDetail: "新 TÂN · 入 NHẬP · 社 XÃ · 員 VIÊN",
        pos: "Danh từ công sở", vi: "Nhân viên mới", note: "Khóa đào tạo nhân viên mới = 新入社員の研修 (đừng đảo ngược!).",
        exHtml: "<ruby>新入社員<rt>しんにゅうしゃいん</rt></ruby>の<ruby>研修<rt>けんしゅう</rt></ruby>は3か月です。", exPlain: "新入社員の研修は3か月です。", exVi: "Khóa đào tạo nhân viên mới kéo dài 3 tháng."
      },
      {
        id: "v39", group: "g5", wordHtml: "<ruby>研修<rt>けんしゅう</rt></ruby>", kanji: "研修", reading: "けんしゅう",
        hanViet: "NGHIÊN TU", hanVietDetail: "研 NGHIÊN (nghiên cứu) · 修 TU (tu dưỡng/rèn)",
        pos: "Danh từ công sở", vi: "Đào tạo, training", note: "Chú ý trường âm しゅう.",
        exHtml: "<ruby>研修<rt>けんしゅう</rt></ruby>について<ruby>質問<rt>しつもん</rt></ruby>してもよろしいでしょうか。", exPlain: "研修について質問してもよろしいでしょうか。", exVi: "Em xin phép hỏi về việc đào tạo có được không ạ?"
      },
      {
        id: "v40", group: "g5", wordHtml: "<ruby>進捗<rt>しんちょく</rt></ruby>", kanji: "進捗", reading: "しんちょく",
        hanViet: "TIẾN CHẬP", hanVietDetail: "進 TIẾN · 捗 CHẬP (tiến triển công việc)",
        pos: "Danh từ IT/PM", vi: "Tiến độ công việc", note: "Từ sống còn trong Daily Standup: 進捗を報告する.",
        exHtml: "<ruby>先輩<rt>せんぱい</rt></ruby>、<ruby>進捗<rt>しんちょく</rt></ruby>を<ruby>報告<rt>ほうこく</rt></ruby>します。", exPlain: "先輩、進捗を報告します。", exVi: "Anh/chị ơi, em xin báo cáo tiến độ ạ."
      },
      {
        id: "v41", group: "g5", wordHtml: "<ruby>報告<rt>ほうこく</rt></ruby>する", kanji: "報告する", reading: "ほうこくする",
        hanViet: "BÁO CÁO", hanVietDetail: "報 BÁO (thông báo) · 告 CÁO (báo cho biết)",
        pos: "Động từ Nhóm 3", vi: "Báo cáo (chữ 報 trong 報連相)", note: "Chú ý trường âm ほう.",
        exHtml: "エラーについて<ruby>報告<rt>ほうこく</rt></ruby>します。", exPlain: "エラーについて報告します。", exVi: "Em xin báo cáo về lỗi ạ."
      },
      {
        id: "v42", group: "g5", wordHtml: "<ruby>修正<rt>しゅうせい</rt></ruby>する", kanji: "修正する", reading: "しゅうせいする",
        hanViet: "TU CHÍNH", hanVietDetail: "修 TU (sửa chữa) · 正 CHÍNH (đúng lại)",
        pos: "Động từ Nhóm 3", vi: "Sửa lỗi, chỉnh sửa (code/tài liệu)", note: "Cả 2 âm đều có trường âm: しゅう・せい.",
        exHtml: "バグを<ruby>修正<rt>しゅうせい</rt></ruby>しました。", exPlain: "バグを修正しました。", exVi: "Tôi đã sửa xong bug."
      },
      {
        id: "v43", group: "g5", wordHtml: "<ruby>予定<rt>よてい</rt></ruby>", kanji: "予定", reading: "よてい",
        hanViet: "DỰ ĐỊNH", hanVietDetail: "予 DỰ (trước) · 定 ĐỊNH (quy định/lịch)",
        pos: "Danh từ", vi: "Kế hoạch, lịch trình dự kiến", note: "Báo dự kiến hoàn thành: 明日終わる予定です.",
        exHtml: "<ruby>明日<rt>あした</rt></ruby>、<ruby>修正<rt>しゅうせい</rt></ruby>が<ruby>終<rt>お</rt></ruby>わる<ruby>予定<rt>よてい</rt></ruby>です。", exPlain: "明日、修正が終わる予定です。", exVi: "Dự kiến ngày mai sẽ sửa xong ạ."
      },
      {
        id: "v44", group: "g5", wordHtml: "<ruby>同<rt>おな</rt></ruby>じ", kanji: "同じ", reading: "おなじ",
        hanViet: "ĐỒNG", hanVietDetail: "同 ĐỒNG (giống nhau)",
        pos: "Danh từ / Tính từ đặc biệt", vi: "Giống, cùng một", note: "KHÔNG thêm な khi bổ nghĩa danh từ (同じ国).",
        exHtml: "<ruby>日本<rt>にほん</rt></ruby>と<ruby>同<rt>おな</rt></ruby>じです。", exPlain: "日本と同じです。", exVi: "Giống với Nhật Bản ạ."
      },
      {
        id: "v45", group: "g5", wordHtml: "<ruby>特<rt>とく</rt></ruby>に", kanji: "特に", reading: "とくに",
        hanViet: "ĐẶC", hanVietDetail: "特 ĐẶC (đặc biệt)",
        pos: "Phó từ", vi: "Đặc biệt là", note: "Dùng thu hẹp ý tránh trả lời chung chung kiểu いろいろ.",
        exHtml: "<ruby>特<rt>とく</rt></ruby>に、AIの<ruby>開発<rt>かいはつ</rt></ruby>に<ruby>力<rt>ちから</rt></ruby>を<ruby>入<rt>い</rt></ruby>れました。", exPlain: "特に、AIの開発に力を入れました。", exVi: "Đặc biệt là tôi đã dồn tâm huyết vào phát triển AI."
      }
    ],

    meaningRecallQuiz: [
      { id: "mq1", viPrompt: "Mùa xuân", posHint: "Danh từ", contextClue: "[ ___ ] は桜の花が咲きます。", accepted: ["はる", "春"], hanViet: "XUÂN", display: "<ruby>春<rt>はる</rt></ruby> (はる)", reading: "はる" },
      { id: "mq2", viPrompt: "Mùa thu", posHint: "Danh từ", contextClue: "[ ___ ] は涼しくなります。", accepted: ["あき", "秋"], hanViet: "THU", display: "<ruby>秋<rt>あき</rt></ruby> (あき)", reading: "あき" },
      { id: "mq3", viPrompt: "Mùa (trong năm)", posHint: "Danh từ", contextClue: "好きな [ ___ ] はいつですか。", accepted: ["きせつ", "季節"], hanViet: "QUÝ TIẾT", display: "<ruby>季節<rt>きせつ</rt></ruby> (きせつ)", reading: "きせつ" },
      { id: "mq4", viPrompt: "Thời tiết", posHint: "Danh từ", contextClue: "今日はいい [ ___ ] ですね。", accepted: ["てんき", "天気"], hanViet: "THIÊN KHÍ", display: "<ruby>天気<rt>てんき</rt></ruby> (てんき)", reading: "てんき" },
      { id: "mq5", viPrompt: "Mát mẻ", posHint: "Tính từ い", contextClue: "秋は [ ___ ] なります。", accepted: ["すずしい", "涼しい"], hanViet: "LƯƠNG", display: "<ruby>涼<rt>すず</rt></ruby>しい (すずしい)", reading: "すずしい" },
      { id: "mq6", viPrompt: "Ấm áp (thời tiết)", posHint: "Tính từ い", contextClue: "だいぶ [ ___ ] なりましたね。", accepted: ["あたたかい", "暖かい"], hanViet: "NOÃN", display: "<ruby>暖<rt>あたた</rt></ruby>かい (あたたかい)", reading: "あたたかい" },
      { id: "mq7", viPrompt: "Trời nắng / quang đãng", posHint: "Danh từ", contextClue: "朝は [ ___ ] でした。", accepted: ["はれ", "晴れ"], hanViet: "TÌNH", display: "<ruby>晴<rt>は</rt></ruby>れ (はれ)", reading: "はれ" },
      { id: "mq8", viPrompt: "Trời nhiều mây, âm u", posHint: "Danh từ", contextClue: "今日は [ ___ ] です。", accepted: ["くもり", "曇り"], hanViet: "ĐÀM", display: "<ruby>曇<rt>くも</rt></ruby>り (くもり)", reading: "くもり" },
      { id: "mq9", viPrompt: "Rơi (mưa, tuyết - thể từ điển)", posHint: "Động từ Nhóm 1", contextClue: "明日は雨が [ ___ ] でしょう。", accepted: ["ふる", "降る"], hanViet: "GIÁNG", display: "<ruby>降<rt>ふ</rt></ruby>る (ふる)", reading: "ふる" },
      { id: "mq10", viPrompt: "Gió", posHint: "Danh từ", contextClue: "明日は [ ___ ] が強くなります。", accepted: ["かぜ", "風"], hanViet: "PHONG", display: "<ruby>風<rt>かぜ</rt></ruby> (かぜ)", reading: "かぜ" },
      { id: "mq11", viPrompt: "Suốt cả năm", posHint: "Danh từ / Phó từ", contextClue: "[ ___ ]、夏です。", accepted: ["いちねんじゅう", "一年中"], hanViet: "NHẤT NIÊN TRUNG", display: "<ruby>一年中<rt>いちねんじゅう</rt></ruby> (いちねんじゅう)", reading: "いちねんじゅう" },
      { id: "mq12", viPrompt: "Mùa mưa phùn Nhật (T6–T7)", posHint: "Danh từ", contextClue: "[ ___ ] は雨がたくさん降ります。", accepted: ["つゆ", "梅雨"], hanViet: "MAI VŨ", display: "<ruby>梅雨<rt>つゆ</rt></ruby> (つゆ)", reading: "つゆ" },
      { id: "mq13", viPrompt: "Mùa mưa (nhiệt đới)", posHint: "Danh từ", contextClue: "ベトナムには [ ___ ] と乾季があります。", accepted: ["うき", "雨季"], hanViet: "VŨ QUÝ", display: "<ruby>雨季<rt>うき</rt></ruby> (うき)", reading: "うき" },
      { id: "mq14", viPrompt: "Mùa khô", posHint: "Danh từ", contextClue: "[ ___ ] はとても暑いです。", accepted: ["かんき", "乾季"], hanViet: "CAN QUÝ", display: "<ruby>乾季<rt>かんき</rt></ruby> (かんき)", reading: "かんき" },
      { id: "mq15", viPrompt: "Nửa đêm / trong đêm", posHint: "Danh từ thời gian", contextClue: "雨は [ ___ ] にやみます。", accepted: ["よなか", "夜中"], hanViet: "DẠ TRUNG", display: "<ruby>夜中<rt>よなか</rt></ruby> (よなか)", reading: "よなか" },
      { id: "mq16", viPrompt: "Ngày mai", posHint: "Danh từ thời gian", contextClue: "[ ___ ] は晴れるでしょう。", accepted: ["あした", "明日", "あす"], hanViet: "MINH NHẬT", display: "<ruby>明日<rt>あした</rt></ruby> (あした)", reading: "あした" },
      { id: "mq17", viPrompt: "Nở (hoa - thể từ điển)", posHint: "Động từ Nhóm 1", contextClue: "桜の花が [ ___ ]。", accepted: ["さく", "咲く"], hanViet: "TIẾU", display: "<ruby>咲<rt>さ</rt></ruby>く (さく)", reading: "さく" },
      { id: "mq18", viPrompt: "Chơi (thể từ điển)", posHint: "Động từ Nhóm 1", contextClue: "海や山で [ ___ ] のが好きです。", accepted: ["あそぶ", "遊ぶ"], hanViet: "DU", display: "<ruby>遊<rt>あそ</rt></ruby>ぶ (あそぶ)", reading: "あそぶ" },
      { id: "mq19", viPrompt: "Bắt đầu (tha động từ - thể từ điển)", posHint: "Động từ Nhóm 2", contextClue: "勉強し [ ___ ] てから1年になります。", accepted: ["はじめる", "始める"], hanViet: "THỦY", display: "<ruby>始<rt>はじ</rt></ruby>める (はじめる)", reading: "はじめる" },
      { id: "mq20", viPrompt: "Về (một chủ đề trước động từ)", posHint: "Cụm trợ từ (vá lỗi ar20)", contextClue: "研修 [ ___ ] 質問してもよろしいでしょうか。", accepted: ["について"], hanViet: "N + について + V", display: "〜について", reading: "について" },
      { id: "mq21", viPrompt: "Blog công nghệ", posHint: "Danh từ IT", contextClue: "休みの日に [ ___ ] を読みます。", accepted: ["ぎじゅつぶろぐ", "技術ブログ"], hanViet: "KỸ THUẬT", display: "<ruby>技術<rt>ぎじゅつ</rt></ruby>ブログ", reading: "ぎじゅつぶろぐ" },
      { id: "mq22", viPrompt: "Nhân viên mới", posHint: "Danh từ công sở", contextClue: "[ ___ ] の研修について質問します。", accepted: ["しんにゅうしゃいん", "新入社員"], hanViet: "TÂN NHẬP XÃ VIÊN", display: "<ruby>新入社員<rt>しんにゅうしゃいん</rt></ruby>", reading: "しんにゅうしゃいん" },
      { id: "mq23", viPrompt: "Tiến độ công việc", posHint: "Danh từ IT/PM", contextClue: "先輩、[ ___ ] を報告します。", accepted: ["しんちょく", "進捗"], hanViet: "TIẾN CHẬP", display: "<ruby>進捗<rt>しんちょく</rt></ruby> (しんちょく)", reading: "しんちょく" },
      { id: "mq24", viPrompt: "Báo cáo (bỏ する)", posHint: "Danh từ / Nhóm 3", contextClue: "エラーを [ ___ ] します。", accepted: ["ほうこく", "報告", "ほうこくする", "報告する"], hanViet: "BÁO CÁO", display: "<ruby>報告<rt>ほうこく</rt></ruby>(する)", reading: "ほうこくする" },
      { id: "mq25", viPrompt: "Chỉnh sửa / fix lỗi (bỏ する)", posHint: "Danh từ / Nhóm 3", contextClue: "バグを [ ___ ] しました。", accepted: ["しゅうせい", "修正", "しゅうせいする", "修正する"], hanViet: "TU CHÍNH", display: "<ruby>修正<rt>しゅうせい</rt></ruby>(する)", reading: "しゅうせいする" }
    ],

    counterStations: [
      {
        id: "st_seasons_audio",
        title: "Trạm A · Từ Vựng Mùa & Hiện Tượng (Băng Gốc Bài 3)",
        desc: "Nghe băng gốc Irodori SC1 Bài 3 để bắt đúng trường âm và trọng âm.",
        audioFile: "Y_[03-01]_kotoba1.mp3",
        items: [
          { jp: "春 / 夏 / 秋 / 冬", reading: "はる / なつ / あき / ふゆ", vi: "Xuân / Hạ / Thu / Đông", trap: false },
          { jp: "涼しい", reading: "すずしい", vi: "Mát mẻ", trap: false },
          { jp: "暖かい", reading: "あたたかい", vi: "Ấm áp", trap: false },
          { jp: "梅雨", reading: "つゆ", vi: "Mùa mưa phùn (≠ ばいう)", trap: true },
          { jp: "雨季 / 乾季", reading: "うき / かんき", vi: "Mùa mưa / Mùa khô", trap: true }
        ]
      },
      {
        id: "st_weather_audio",
        title: "Trạm B · Từ Vựng Thời Tiết (Băng Gốc Bài 4)",
        desc: "Nghe băng gốc Irodori SC1 Bài 4. Chú ý phân biệt 降る (ふる) và 吹く (ふく).",
        audioFile: "Y_[04-01]_kotoba1.mp3",
        items: [
          { jp: "晴れ", reading: "はれ", vi: "Trời nắng", trap: false },
          { jp: "曇り", reading: "くもり", vi: "Trời nhiều mây", trap: false },
          { jp: "雨が降る", reading: "あめがふる", vi: "Mưa rơi", trap: true },
          { jp: "風が吹く", reading: "かぜがふく", vi: "Gió thổi", trap: true },
          { jp: "夜中", reading: "よなか", vi: "Nửa đêm", trap: true }
        ]
      },
      {
        id: "st_months_jp",
        title: "Trạm C · Bẫy Đọc 12 Tháng Trong Năm",
        desc: "Cấm đọc nhầm 4月 / 7月 / 9月 (xuất hiện ngay trong Bài 3).",
        audioFile: null,
        items: [
          { jp: "4月", reading: "しがつ", vi: "Tháng 4 (KHÔNG よんがつ)", trap: true },
          { jp: "7月", reading: "しちがつ", vi: "Tháng 7 (KHÔNG なながつ)", trap: true },
          { jp: "9月", reading: "くがつ", vi: "Tháng 9 (KHÔNG きゅうがつ)", trap: true },
          { jp: "10月", reading: "じゅうがつ", vi: "Tháng 10", trap: false },
          { jp: "一年中", reading: "いちねんじゅう", vi: "Suốt cả năm", trap: true }
        ]
      },
      {
        id: "st_it_day2",
        title: "Trạm D · Từ Vựng Công Sở IT Ngày 02",
        desc: "Bấm từng thẻ nghe & đọc to cho chuẩn trường âm trước khi vào Ca 2–4.",
        audioFile: null,
        items: [
          { jp: "技術ブログ", reading: "ぎじゅつぶろぐ", vi: "Blog công nghệ (ngắn じゅ)", trap: true },
          { jp: "新入社員", reading: "しんにゅうしゃいん", vi: "Nhân viên mới", trap: true },
          { jp: "研修", reading: "けんしゅう", vi: "Đào tạo", trap: false },
          { jp: "進捗", reading: "しんちょく", vi: "Tiến độ", trap: true },
          { jp: "報告", reading: "ほうこく", vi: "Báo cáo", trap: false },
          { jp: "修正", reading: "しゅうせい", vi: "Chỉnh sửa / fix lỗi", trap: true }
        ]
      }
    ],

    readingQuiz: [
      { id: "rq1", prompt: "春", hint: "Mùa xuân", hanViet: "XUÂN", answer: "はる", explain: "春 = はる." },
      { id: "rq2", prompt: "夏", hint: "Mùa hè", hanViet: "HẠ", answer: "なつ", explain: "夏 = なつ." },
      { id: "rq3", prompt: "秋", hint: "Mùa thu", hanViet: "THU", answer: "あき", explain: "秋 = あき." },
      { id: "rq4", prompt: "冬", hint: "Mùa đông", hanViet: "ĐÔNG", answer: "ふゆ", explain: "冬 = ふゆ." },
      { id: "rq5", prompt: "季節", hint: "Mùa (trong năm)", hanViet: "QUÝ TIẾT", answer: "きせつ", explain: "季節 = きせつ." },
      { id: "rq6", prompt: "四季", hint: "Bốn mùa", hanViet: "TỨ QUÝ", answer: "しき", explain: "四季 = しき (không đọc よんき)." },
      { id: "rq7", prompt: "天気", hint: "Thời tiết", hanViet: "THIÊN KHÍ", answer: "てんき", explain: "天気 = てんき." },
      { id: "rq8", prompt: "暑い", hint: "Nóng (thời tiết)", hanViet: "THỬ", answer: "あつい", explain: "暑い = あつい." },
      { id: "rq9", prompt: "寒い", hint: "Lạnh (thời tiết)", hanViet: "HÀN", answer: "さむい", explain: "寒い = さむい." },
      { id: "rq10", prompt: "涼しい", hint: "Mát mẻ", hanViet: "LƯƠNG", answer: "すずしい", explain: "涼しい = すずしい." },
      { id: "rq11", prompt: "暖かい", hint: "Ấm áp", hanViet: "NOÃN", answer: "あたたかい", explain: "暖かい = あたたかい." },
      { id: "rq12", prompt: "梅雨", hint: "Mùa mưa phùn Nhật", hanViet: "MAI VŨ", answer: "つゆ", explain: "梅雨 đọc đặc biệt là つゆ." },
      { id: "rq13", prompt: "雨季", hint: "Mùa mưa", hanViet: "VŨ QUÝ", answer: "うき", explain: "雨季 = うき." },
      { id: "rq14", prompt: "乾季", hint: "Mùa khô", hanViet: "CAN QUÝ", answer: "かんき", explain: "乾季 = かんき." },
      { id: "rq15", prompt: "一年中", hint: "Suốt cả năm", hanViet: "NHẤT NIÊN TRUNG", answer: "いちねんじゅう", explain: "一年中 có biến âm じゅう → いちねんじゅう." },
      { id: "rq16", prompt: "桜の花が咲く", hint: "Hoa anh đào nở", hanViet: "ANH HOA · TIẾU", answer: "さくらのはながさく", explain: "桜 = さくら, 咲く = さく." },
      { id: "rq17", prompt: "雪が降る", hint: "Tuyết rơi", hanViet: "TUYẾT · GIÁNG", answer: "ゆきがふる", explain: "雪 = ゆき, 降る = ふる." },
      { id: "rq18", prompt: "風が吹く", hint: "Gió thổi", hanViet: "PHONG · XÚY", answer: "かぜがふく", explain: "風 = かぜ, 吹く = ふく." },
      { id: "rq19", prompt: "風が強い", hint: "Gió mạnh", hanViet: "PHONG · CƯỜNG", answer: "かぜがつよい", explain: "強い = つよい." },
      { id: "rq20", prompt: "晴れ", hint: "Trời nắng", hanViet: "TÌNH", answer: "はれ", explain: "晴れ = はれ." },
      { id: "rq21", prompt: "曇り", hint: "Trời nhiều mây", hanViet: "ĐÀM", answer: "くもり", explain: "曇り = くもり." },
      { id: "rq22", prompt: "夜中", hint: "Nửa đêm", hanViet: "DẠ TRUNG", answer: "よなか", explain: "夜中 = よなか." },
      { id: "rq23", prompt: "明日", hint: "Ngày mai", hanViet: "MINH NHẬT", answer: "あした", alts: ["あす"], explain: "明日 = あした (văn trang trọng: あす)." },
      { id: "rq24", prompt: "4月", hint: "Tháng 4", hanViet: "TỨ NGUYỆT", answer: "しがつ", explain: "4月 đọc là しがつ (cấm よんがつ)." },
      { id: "rq25", prompt: "7月", hint: "Tháng 7", hanViet: "THẤT NGUYỆT", answer: "しちがつ", explain: "7月 đọc là しちがつ." },
      { id: "rq26", prompt: "9月", hint: "Tháng 9", hanViet: "CỬU NGUYỆT", answer: "くがつ", explain: "9月 đọc là くがつ." },
      { id: "rq27", prompt: "技術", hint: "Công nghệ, kỹ thuật", hanViet: "KỸ THUẬT", answer: "ぎじゅつ", explain: "技術 = ぎじゅつ (không có trường âm sau じゅ)." },
      { id: "rq28", prompt: "新入社員", hint: "Nhân viên mới", hanViet: "TÂN NHẬP XÃ VIÊN", answer: "しんにゅうしゃいん", explain: "新入社員 = しんにゅうしゃいん." },
      { id: "rq29", prompt: "研修", hint: "Đào tạo", hanViet: "NGHIÊN TU", answer: "けんしゅう", explain: "研修 = けんしゅう." },
      { id: "rq30", prompt: "進捗", hint: "Tiến độ", hanViet: "TIẾN CHẬP", answer: "しんちょく", explain: "進捗 = しんちょく." },
      { id: "rq31", prompt: "報告", hint: "Báo cáo", hanViet: "BÁO CÁO", answer: "ほうこく", explain: "報告 = ほうこく." },
      { id: "rq32", prompt: "修正", hint: "Chỉnh sửa / fix lỗi", hanViet: "TU CHÍNH", answer: "しゅうせい", explain: "修正 = しゅうせい." },
      { id: "rq33", prompt: "予定", hint: "Dự kiến, kế hoạch", hanViet: "DỰ ĐỊNH", answer: "よてい", explain: "予定 = よてい." },
      { id: "rq34", prompt: "同じ", hint: "Giống nhau", hanViet: "ĐỒNG", answer: "おなじ", explain: "同じ = おなじ." },
      { id: "rq35", prompt: "特に", hint: "Đặc biệt là", hanViet: "ĐẶC", answer: "とくに", explain: "特に = とくに." },
      { id: "rq36", prompt: "勉強し始める", hint: "Bắt đầu học", hanViet: "MIỄN CƯỜNG · THỦY", answer: "べんきょうしはじめる", explain: "始める = はじめる." }
    ]
  },

  grammarSession: {
    eyebrow: "CA 2 · 90 PHÚT · VÁ 6 LỖI NGÀY 01 & NGỮ PHÁP BÀI 3–4",
    title: "Khắc Phục Lỗi Thật Ngày 01 + Biến Đổi ～くなる / になる",
    subtitle:
      "Chữa dứt điểm 5 lỗi thực tế trong bài tự viết Ngày 01, sau đó luyện 30 câu biến đổi trạng thái, lý do và suy đoán (Bài 3–4).",

    spineNodes: [
      { label: "Gọi người nghe", particle: "先輩、", example: "KHÔNG thêm は!" },
      { label: "Nơi diễn ra", particle: "で", example: "大学で ITを" },
      { label: "Chủ đề động từ", particle: "について", example: "研修について" },
      { label: "Trật tự AのB", particle: "B của A", example: "新入社員の研修" },
      { label: "KHỚP THÌ CUỐI CÂU", particle: "でした / ました", example: "大変でしたが、学べました。", anchor: true }
    ],

    autopsies: [
      {
        bad: "先輩はログイン機能が終わりましたので、確認していただけますか",
        good: "<ruby>先輩<rt>せんぱい</rt></ruby>、ログイン<ruby>機能<rt>きのう</rt></ruby>が<ruby>終<rt>お</rt></ruby>わりましたので、<ruby>確認<rt>かくにん</rt></ruby>していただけますか。",
        goodPlain: "先輩、ログイン機能が終わりましたので、確認していただけますか。",
        explain:
          "Lỗi nặng chủ thể:「先輩は」biến tiền bối thành chủ đề câu. Khi gọi tên để báo cáo chỉ dùng「先輩、」không có は, và thêm「。」cuối câu."
      },
      {
        bad: "大学のITを勉強しています。今、日本語のWebを開発しています。",
        good: "<ruby>大学<rt>だいがく</rt></ruby>でITを<ruby>勉強<rt>べんきょう</rt></ruby>しています。<ruby>今<rt>いま</rt></ruby>、<ruby>日本語<rt>にほんご</rt></ruby>を<ruby>勉強<rt>べんきょう</rt></ruby>するWebアプリを<ruby>開発<rt>かいはつ</rt></ruby>しています。",
        goodPlain: "大学でITを勉強しています。今、日本語を勉強するWebアプリを開発しています。",
        explain:
          "2 lỗi: (1) Học tại đại học dùng「で」, không dùng「の」. (2) Không nói trơ「Web」, phải nói「Webアプリ」;「日本語のWebアプリ」= app bằng tiếng Nhật, khác「日本語を勉強するWebアプリ」."
      },
      {
        bad: "日本語を勉強してから1年になります。",
        good: "<ruby>日本語<rt>にほんご</rt></ruby>を<ruby>勉強<rt>べんきょう</rt></ruby>して、1<ruby>年<rt>ねん</rt></ruby>になります。",
        goodPlain: "日本語を勉強して、1年になります。",
        explain:
          "「V-てから」chỉ dùng cho mốc ĐÃ XONG (卒業してから / 日本に来てから). Với việc học đang kéo dài liên tục, bỏ「から」hoặc dùng「勉強し始めてから」."
      },
      {
        bad: "はい、研修の新入社員の質問がありますか",
        good: "はい、<ruby>新入社員<rt>しんにゅうしゃいん</rt></ruby>の<ruby>研修<rt>けんしゅう</rt></ruby>について、<ruby>一<rt>ひと</rt></ruby>つ<ruby>質問<rt>しつもん</rt></ruby>してもよろしいでしょうか。",
        goodPlain: "はい、新入社員の研修について、一つ質問してもよろしいでしょうか。",
        explain:
          "3 lỗi: (1) Ngược「AのB」→ phải là「新入社員の研修」. (2) Trước động từ「質問する」dùng「について」chứ không dùng「の」. (3)「質問がありますか」= hỏi ngược anh/chị có câu hỏi không; xin phép hỏi dùng「～てもよろしいでしょうか」."
      }
    ],

    particlesTitle: "3. Trợ Từ Vá Lỗi Ngày 01 & Hiện Tượng Tự Nhiên (6 Quy Tắc)",
    particles: [
      { p: "～で vs ～の", role: "Nơi hành động diễn ra vs sở hữu", ex: "大学で勉強する (≠ 大学の勉強する)." },
      { p: "Nについて + V", role: "Nói / hỏi / báo cáo VỀ chủ đề N", ex: "研修について質問します (≠ 研修の質問します)." },
      { p: "A の B", role: "B của A (danh từ chính nằm SAU)", ex: "新入社員の研修 (đào tạo của nhân viên mới)." },
      { p: "呼びかけ、", role: "Gọi tên người nghe (tuyệt đối KHÔNG は)", ex: "先輩、進捗を報告します。" },
      { p: "V-て、Nになる", role: "Quá trình kéo dài liên tục được N thời gian", ex: "日本語を勉強して、1年になります。" },
      { p: "V-てから、Nになる", role: "Từ khi mốc V hoàn tất đến nay được N thời gian", ex: "日本に来てから、半年になります。" }
    ],

    adjTableTitle: "4. Phân Biệt CỨNG: 「〜でした / 〜かったです」 vs 「〜になりました / 〜くなりました」",
    contrastGuide: [
      {
        badge: "TRẠNG THÁI TĨNH · QUÁ KHỨ",
        formula: "い-Adj: bỏ い + かったです · な-Adj / N: + でした",
        when: "Chỉ kể sự việc ĐÃ ở trạng thái đó trong quá khứ (KHÔNG có ý 'chuyển từ A sang B'). Dấu hiệu đề: 'hôm qua đã nóng', 'sáng trời nắng', 'dự án đã vất vả'.",
        examples: [
          "昨日は暑かったです。(Hôm qua trời đã nóng.)",
          "朝は晴れでした。(Buổi sáng trời nắng.)",
          "開発は大変でした。(Dự án đã vất vả.)"
        ]
      },
      {
        badge: "BIẾN ĐỔI · TRỞ NÊN (ĐÃ / SẼ)",
        formula: "い-Adj: bỏ い + く + なる · な-Adj / N: + に + なる",
        when: "Có sự THAY ĐỔI từ trạng thái cũ sang trạng thái mới. Có chữ 'TRỞ NÊN / LÊN / THÀNH': đang/sẽ đổi → なります; ĐÃ đổi xong → なりました.",
        examples: [
          "冬は寒くなります。(Mùa đông trời trở nên lạnh.)",
          "だいぶ暖かくなりました。(Đã trở nên ấm hẳn rồi.)",
          "きれいになりました。(Đã trở nên sạch đẹp rồi.)"
        ]
      }
    ],
    adjTable: [
      { type: "Tính từ い (vd: 寒い)", present: "Đang/sẽ đổi: 寒くなります", past: "Tĩnh: 寒かったです · Đã đổi: 寒くなりました", note: "Bỏ い trước khi thêm く hoặc かった! (Cấm 寒いくなる)" },
      { type: "Bất quy tắc: いい (tốt)", present: "Đang/sẽ đổi: よくなります", past: "Tĩnh: よかったです · Đã đổi: よくなりました", note: "Đổi gốc いい → よ rồi mới thêm く / かった. (Cấm いくなる!)" },
      { type: "Tính từ な (vd: きれい)", present: "Đang/sẽ đổi: きれいになります", past: "Tĩnh: きれいでした · Đã đổi: きれいになりました", note: "Bỏ な (nếu có) + に + なる. Tĩnh quá khứ dùng でした." },
      { type: "Danh từ (vd: 晴れ / 休み)", present: "Đang/sẽ đổi: 休みになります", past: "Tĩnh: 晴れでした · Đã đổi: 休みになりました", note: "Danh từ + に + なる. Tĩnh quá khứ dùng でした." },
      { type: "Khớp thì câu hỏi phỏng vấn", present: "どうですか？ → 大変です / 学べます", past: "どうでしたか？ → 大変でした / 学べました", note: "Đề hỏi quá khứ thì chốt quá khứ ở CẢ 2 vế câu." }
    ],

    verbGroupsTitle: "5. Bảng Công Thức: Biến Đổi · Chia Thể て (3 Nhóm) · Lý Do · Dự Đoán",
    verbGroups: [
      { group: "Thể て · Nhóm 1 (đuôi う・つ・る)", rule: "Bỏ う/つ/る → thêm って", examples: ["降る → 降って", "会う → 会って", "待つ → 待って"] },
      { group: "Thể て · Nhóm 1 (đuôi む・ぶ・ぬ)", rule: "Bỏ む/ぶ/ぬ → thêm んで", examples: ["遊ぶ → 遊んで", "読む → 読んで", "飲む → 飲んで"] },
      { group: "Thể て · Nhóm 1 (đuôi く・ぐ・す)", rule: "く→いて (riêng 行く→行って) · ぐ→いで · す→して", examples: ["吹く → 吹いて", "泳ぐ → 泳いで", "話す → 話して"] },
      { group: "Thể て · Nhóm 2 & Nhóm 3", rule: "Nhóm 2: bỏ る + て · Nhóm 3: する→して, 来る→きて", examples: ["食べる → 食べて", "見る → 見て", "勉強する → 勉強して"] },
      { group: "Biến đổi trạng thái", rule: "い-Adj bỏ い + く / な-Adj & N + に + なります (đã đổi: なりました)", examples: ["暑くなります", "きれいになります", "1年になります"] },
      { group: "Nêu lý do lịch sự", rule: "Câu lịch sự (〜です / 〜ます) + から", examples: ["暑いですから", "苦手ですから", "休みですから"] },
      { group: "Dự đoán thời tiết", rule: "Động từ / い-Adj (thể thường) + でしょう", examples: ["晴れるでしょう", "降るでしょう", "寒いでしょう"] }
    ],

    corePatterns: [
      {
        formula: "A-くなる / N・な-になる",
        meaning: "Trở nên... (BIẾN ĐỔI thời tiết/trạng thái — hiện tại: なります, đã đổi: なりました)",
        ex: "<ruby>冬<rt>ふゆ</rt></ruby>はとても<ruby>寒<rt>さむ</rt></ruby>くなります。",
        exPlain: "冬はとても寒くなります。"
      },
      {
        formula: "～ですから。それに、～",
        meaning: "Vì... hơn nữa... (lý do + bổ sung ý thứ 2)",
        ex: "<ruby>涼<rt>すず</rt></ruby>しいですから。それに、<ruby>果物<rt>くだもの</rt></ruby>もおいしいです。",
        exPlain: "涼しいですから。それに、果物もおいしいです。"
      },
      {
        formula: "Nについて、～てもよろしいでしょうか。",
        meaning: "Em xin phép làm ~ về chủ đề N được không ạ?",
        ex: "<ruby>仕様書<rt>しようしょ</rt></ruby>について、<ruby>一<rt>ひと</rt></ruby>つ<ruby>質問<rt>しつもん</rt></ruby>してもよろしいでしょうか。",
        exPlain: "仕様書について、一つ質問してもよろしいでしょうか。"
      }
    ],

    verbDrills: [
      { id: "vd1", kind: "BIẾN ĐỔI · HIỆN TẠI", stage: "Cấp 1 · ～くなる / になる", prompt: "暑い (nóng — い-Adj)", target: "Nói 'trở nên nóng' (HIỆN TẠI, chưa phải quá khứ)", formula: "い-Adj: bỏ い → thêm く + なります", accepted: ["あつくなります", "暑くなります"], reading: "あつくなります", display: "<ruby>暑<rt>あつ</rt></ruby>くなります", note: "Cách chia: 暑い → bỏ い = 暑 + く + なります = 暑くなります (あつくなります)." },
      { id: "vd2", kind: "BIẾN ĐỔI · HIỆN TẠI", stage: "Cấp 1 · ～くなる / になる", prompt: "寒い (lạnh — い-Adj)", target: "Nói 'trở nên lạnh' (HIỆN TẠI)", formula: "い-Adj: bỏ い → thêm く + なります", accepted: ["さむくなります", "寒くなります"], reading: "さむくなります", display: "<ruby>寒<rt>さむ</rt></ruby>くなります", note: "Cách chia: 寒い → bỏ い = 寒 + く + なります = 寒くなります (さむくなります)." },
      { id: "vd3", kind: "BIẾN ĐỔI · HIỆN TẠI", stage: "Cấp 1 · ～くなる / になる", prompt: "涼しい (mát — い-Adj)", target: "Nói 'trở nên mát' (HIỆN TẠI)", formula: "い-Adj: bỏ い → thêm く + なります", accepted: ["すずしくなります", "涼しくなります"], reading: "すずしくなります", display: "<ruby>涼<rt>すず</rt></ruby>しくなります", note: "Cách chia: 涼しい → bỏ い = 涼し + く + なります = 涼しくなります (すずしくなります)." },
      { id: "vd4", kind: "BIẾN ĐỔI · ĐÃ ĐỔI", stage: "Cấp 1 · ～くなる / になる", prompt: "暖かい (ấm — い-Adj)", target: "Nói 'ĐÃ TRỞ NÊN ấm' (có sự thay đổi từ lạnh sang ấm — KHÔNG phải 'đã ấm' 暖かかったです)", formula: "い-Adj: bỏ い → thêm く + なりました", accepted: ["あたたかくなりました", "暖かくなりました"], reading: "あたたかくなりました", display: "<ruby>暖<rt>あたた</rt></ruby>かくなりました", note: "Cách chia: 暖かい → bỏ い = 暖か + く + なりました = 暖かくなりました. (Vì có ý 'trở nên', KHÔNG dùng 暖かかったです.)" },
      { id: "vd5", kind: "BIẾN ĐỔI · SẼ ĐỔI", stage: "Cấp 1 · ～くなる / になる", prompt: "強い (mạnh — い-Adj)", target: "Nói 'sẽ trở nên mạnh' (tương lai / quy luật dùng thể lịch sự)", formula: "い-Adj: bỏ い → thêm く + なります", accepted: ["つよくなります", "強くなります"], reading: "つよくなります", display: "<ruby>強<rt>つよ</rt></ruby>くなります", note: "Cách chia: 強い → bỏ い = 強 + く + なります = 強くなります (tiếng Nhật dùng なります cho cả hiện tại và tương lai)." },
      { id: "vd6", kind: "BIẾN ĐỔI · HIỆN TẠI", stage: "Cấp 1 · ～くなる / になる", prompt: "短い (ngắn — い-Adj)", target: "Nói 'trở nên ngắn' (HIỆN TẠI)", formula: "い-Adj: bỏ い → thêm く + なります", accepted: ["みじかくなります", "短くなります"], reading: "みじかくなります", display: "<ruby>短<rt>みじか</rt></ruby>くなります", note: "Cách chia: 短い → bỏ い = 短か + く + なります = 短くなります (みじかくなります)." },
      { id: "vd7", kind: "BẤT QUY TẮC · BIẾN ĐỔI", stage: "Cấp 1 · ～くなる / になる", prompt: "いい (tốt — ngoại lệ!)", target: "Nói 'trở nên tốt' (HIỆN TẠI)", formula: "いい đổi thành よ trước rồi thêm く + なります (CẤM いくなる!)", accepted: ["よくなります", "良くなります"], reading: "よくなります", display: "よくなります", note: "Ngoại lệ bắt buộc nhớ: いい → よ + く + なります = よくなります (không bao giờ chia いくなります)." },
      { id: "vd8", kind: "BIẾN ĐỔI · ĐÃ ĐỔI", stage: "Cấp 1 · ～くなる / になる", prompt: "きれい (đẹp — な-Adj)", target: "Nói 'ĐÃ TRỞ NÊN đẹp' (có thay đổi từ bẩn sang đẹp — KHÔNG phải きれいでした)", formula: "な-Adj (bỏ な) + に + なりました", accepted: ["きれいになりました", "綺麗になりました"], reading: "きれいになりました", display: "きれいになりました", note: "Cách chia: きれい (đuôi な dù kết thúc bằng い!) + に + なりました = きれいになりました." },
      { id: "vd9", kind: "BIẾN ĐỔI · HIỆN TẠI", stage: "Cấp 1 · ～くなる / になる", prompt: "休み (ngày nghỉ — Danh từ)", target: "Nói 'trở thành ngày nghỉ' (HIỆN TẠI)", formula: "Danh từ + に + なります", accepted: ["やすみになります", "休みになります"], reading: "やすみになります", display: "<ruby>休<rt>やす</rt></ruby>みになります", note: "Cách chia: Danh từ 休み + に + なります = 休みになります." },
      { id: "vd10", kind: "BIẾN ĐỔI · ĐÃ ĐỔI", stage: "Cấp 1 · ～くなる / になる", prompt: "大変 (vất vả — な-Adj)", target: "Nói 'ĐÃ TRỞ NÊN vất vả' (có thay đổi — KHÔNG phải 'đã vất vả' 大変でした)", formula: "な-Adj + に + なりました", accepted: ["たいへんになりました", "大変になりました"], reading: "たいへんになりました", display: "<ruby>大変<rt>たいへん</rt></ruby>になりました", note: "Cách chia: 大変 (tính từ な) + に + なりました = 大変になりました. Khi chỉ kể 'dự án đã vất vả' mới dùng 大変でした." },

      { id: "vd11", kind: "TRỢ TỪ", stage: "Cấp 2 · Vá lỗi trợ từ Ngày 01", prompt: "大学 [ ? ] ITを勉強しています", target: "Điền 1 trợ từ chỉ NƠI hành động diễn ra", formula: "Nơi làm việc/học tập + で + V", accepted: ["で"], reading: "で", display: "で", note: "Học TẠI trường đại học → で (KHÔNG dùng の vì の là sở hữu 'IT của trường')." },
      { id: "vd12", kind: "TRỢ TỪ", stage: "Cấp 2 · Vá lỗi trợ từ Ngày 01", prompt: "研修 [ ? ] 質問してもよろしいでしょうか", target: "Điền cụm trợ từ nghĩa 'về (chủ đề)' đứng trước động từ", formula: "N + について + V", accepted: ["について"], reading: "について", display: "について", note: "Trước động từ 質問する bắt buộc dùng について (không dùng の)." },
      { id: "vd13", kind: "VÁ LỖI CHỦ THỂ", stage: "Cấp 2 · Vá lỗi trợ từ Ngày 01", prompt: "[ ? ]、ログイン機能が終わりました", target: "Gọi tên tiền bối (senpai) để báo cáo — gõ cách gọi đúng (có は không?)", formula: "Gọi trực tiếp người nghe: chỉ tên + 、(KHÔNG thêm は)", accepted: ["せんぱい", "先輩"], reading: "せんぱい", display: "先輩、", note: "Khi gọi người đối diện chỉ nói「先輩、」— thêm「は」sẽ thành nói về người thứ 3." },
      { id: "vd14", kind: "TRẬT TỰ AのB", stage: "Cấp 2 · Vá lỗi trợ từ Ngày 01", prompt: "khóa đào tạo của nhân viên mới", target: "Ghép đúng trật tự tiếng Nhật (danh từ chính đứng SAU)", formula: "Tiếng Việt 'B của A' → Tiếng Nhật 'A の B'", accepted: ["しんにゅうしゃいんのけんしゅう", "新入社員の研修"], reading: "しんにゅうしゃいんのけんしゅう", display: "<ruby>新入社員<rt>しんにゅうしゃいん</rt></ruby>の<ruby>研修<rt>けんしゅう</rt></ruby>", note: "Chính = đào tạo (研修) → nằm SAU の: 新入社員の研修. Đảo lại thành 'nhân viên mới của khóa đào tạo' là sai." },
      { id: "vd15", kind: "TRỢ TỪ", stage: "Cấp 2 · Vá lỗi trợ từ Ngày 01", prompt: "雨 [ ? ] 降ります", target: "Điền 1 trợ từ chủ thể hiện tượng tự nhiên", formula: "Hiện tượng thời tiết (雨・雪・風・桜) + が + V", accepted: ["が"], reading: "が", display: "が", note: "Mưa rơi / tuyết rơi / gió thổi / hoa nở đều đi với が." },
      { id: "vd16", kind: "TRỢ TỪ", stage: "Cấp 2 · Vá lỗi trợ từ Ngày 01", prompt: "風 [ ? ] 強いです", target: "Điền 1 trợ từ đi với 強い miêu tả thời tiết", formula: "Hiện tượng thời tiết + が + Adj", accepted: ["が"], reading: "が", display: "が", note: "Tính chất hiện tượng thời tiết (gió mạnh) dùng が." },
      { id: "vd17", kind: "TRỢ TỪ", stage: "Cấp 2 · Vá lỗi trợ từ Ngày 01", prompt: "桜の花 [ ? ] 咲きます", target: "Điền 1 trợ từ chủ thể", formula: "Chủ thể hành động tự nhiên + が + 咲く", accepted: ["が"], reading: "が", display: "が", note: "Hoa anh đào nở là hiện tượng tự nhiên → dùng が." },
      { id: "vd18", kind: "TRỢ TỪ", stage: "Cấp 2 · Vá lỗi trợ từ Ngày 01", prompt: "仕様書 [ ? ] 確認します", target: "Điền 1 trợ từ tân ngữ chịu tác động", formula: "Tân ngữ + を + 確認する", accepted: ["を"], reading: "を", display: "を", note: "Xác nhận cái gì (tài liệu đặc tả) → dùng を." },
      { id: "vd19", kind: "TRỢ TỪ", stage: "Cấp 2 · Vá lỗi trợ từ Ngày 01", prompt: "日本 [ ? ] 来てから半年です", target: "Điền 1 trợ từ chỉ đích đến của 来る", formula: "Địa điểm + に + 来る", accepted: ["に"], reading: "に", display: "に", note: "Đích đến của động từ di chuyển 来る / 行く → dùng に (hoặc へ)." },
      { id: "vd20", kind: "VÁ LỖI ～てから", stage: "Cấp 2 · Vá lỗi trợ từ Ngày 01", prompt: "日本語を勉強 [ ? ]、1年になります", target: "Học tiếng Nhật ĐANG kéo dài (chưa kết thúc) — chia 勉強する ở chỗ trống (KHÔNG gắn から!)", formula: "Việc đang kéo dài liên tục: V-て、N になります", accepted: ["して", "べんきょうして", "勉強して"], reading: "して", display: "勉強して、1年になります", note: "「てから」chỉ dùng cho mốc ĐÃ KẾT THÚC (vd: 日本に来てから). Việc học đang tiếp diễn → bỏ から, dùng 勉強して、1年になります." },

      { id: "vd21", kind: "QUÁ KHỨ TĨNH · い-Adj", stage: "Cấp 3 · Quá khứ & Chia thể", prompt: "昨日は暑いです (sai thì!)", target: "Sửa thành câu kể 'hôm qua ĐÃ nóng' (KHÔNG có 'trở nên' → dùng かったです)", formula: "い-Adj: bỏ い → thêm かったです", accepted: ["あつかったです", "暑かったです"], reading: "あつかったです", display: "<ruby>暑<rt>あつ</rt></ruby>かったです", note: "Cách chia: 暑い → bỏ い = 暑 + かったです = 暑かったです. (Trạng thái tĩnh quá khứ, KHÔNG dùng 暑くなりました.)" },
      { id: "vd22", kind: "QUÁ KHỨ TĨNH · い-Adj", stage: "Cấp 3 · Quá khứ & Chia thể", prompt: "昨日の風はすごいです (sai thì!)", target: "Đổi 'すごいです' thành 'ĐÃ rất mạnh / kinh khủng' (trạng thái tĩnh)", formula: "い-Adj: bỏ い → thêm かったです", accepted: ["すごかったです"], reading: "すごかったです", display: "すごかったです", note: "Cách chia: すごい → bỏ い = すご + かったです = すごかったです." },
      { id: "vd23", kind: "QUÁ KHỨ TĨNH · Danh từ", stage: "Cấp 3 · Quá khứ & Chia thể", prompt: "朝は晴れです (sai thì!)", target: "Đổi '晴れです' thành 'buổi sáng trời ĐÃ nắng' (Danh từ quá khứ tĩnh)", formula: "Danh từ / な-Adj: bỏ です → thêm でした", accepted: ["はれでした", "晴れでした"], reading: "はれでした", display: "<ruby>晴<rt>は</rt></ruby>れでした", note: "Cách chia: 晴れ là Danh từ → 晴れ + でした = 晴れでした. (KHÔNG phải 晴れになりました.)" },
      { id: "vd24", kind: "QUÁ KHỨ TĨNH · な-Adj", stage: "Cấp 3 · Quá khứ & Chia thể", prompt: "開発は大変です + が (nối 'nhưng')", target: "Sửa cả cụm thành 'đã vất vả nhưng...' để trả lời câu hỏi quá khứ どうでしたか？", formula: "な-Adj (大変) → 大変でした + が", accepted: ["たいへんでしたが", "大変でしたが"], reading: "たいへんでしたが", display: "<ruby>大変<rt>たいへん</rt></ruby>でしたが", note: "Câu hỏi quá khứ (どうでしたか？) → chốt 大変でしたが (chứ KHÔNG dùng 大変ですが)." },
      { id: "vd25", kind: "QUÁ KHỨ TĨNH · Động từ", stage: "Cấp 3 · Quá khứ & Chia thể", prompt: "学べます (hiện tại — học được)", target: "Đổi sang quá khứ 'ĐÃ học được' để khớp với câu hỏi quá khứ どうでしたか？", formula: "V-ます → bỏ ます + ました", accepted: ["まなべました", "学べました"], reading: "まなべました", display: "<ruby>学<rt>まな</rt></ruby>べました", note: "Cách chia: 学べます → bỏ す/ます → thêm ました = 学べました." },
      { id: "vd26", kind: "THỂ て · NHÓM 1", stage: "Cấp 3 · Quá khứ & Chia thể", prompt: "遊ぶ (chơi — đuôi ぶ, Nhóm 1)", target: "Chia sang thể て (xem Bảng 5 bên trái)", formula: "Nhóm 1 đuôi む・ぶ・ぬ → bỏ đuôi + んで", accepted: ["あそんで", "遊んで"], reading: "あそんで", display: "<ruby>遊<rt>あそ</rt></ruby>んで", note: "Cách chia: 遊ぶ có đuôi ぶ (nhóm 1) → bỏ ぶ + んで = 遊んで (あそんで)." },
      { id: "vd27", kind: "THỂ て · NHÓM 1", stage: "Cấp 3 · Quá khứ & Chia thể", prompt: "降る (rơi — Nhóm 1)", target: "Chia sang thể て (xem Bảng 5 bên trái)", formula: "Nhóm 1 đuôi う・つ・る → bỏ đuôi + って", accepted: ["ふって", "降って"], reading: "ふって", display: "<ruby>降<rt>ふ</rt></ruby>って", note: "Cách chia: 降る (ふ-る, âm trước る là う → Nhóm 1!) → bỏ る + って = 降って (ふって)." },
      { id: "vd28", kind: "THỂ て · NHÓM 1", stage: "Cấp 3 · Quá khứ & Chia thể", prompt: "吹く (thổi — đuôi く, Nhóm 1)", target: "Chia sang thể て (xem Bảng 5 bên trái)", formula: "Nhóm 1 đuôi く → bỏ く + いて (trừ 行く→行って)", accepted: ["ふいて", "吹いて"], reading: "ふいて", display: "<ruby>吹<rt>ふ</rt></ruby>いて", note: "Cách chia: 吹く có đuôi く (nhóm 1) → bỏ く + いて = 吹いて (ふいて)." },
      { id: "vd29", kind: "DỰ ĐOÁN · ～でしょう", stage: "Cấp 3 · Quá khứ & Chia thể", prompt: "晴れる (trời nắng — V-る)", target: "Nói 'có lẽ trời sẽ nắng' bằng mẫu dự báo thời tiết", formula: "Động từ thể từ điển (晴れる) + でしょう", accepted: ["はれるでしょう", "晴れるでしょう"], reading: "はれるでしょう", display: "<ruby>晴<rt>は</rt></ruby>れるでしょう", note: "Cách ghép: giữ nguyên thể thường 晴れる + でしょう (KHÔNG chia 晴れますでしょう)." },
      { id: "vd30", kind: "XIN PHÉP CÔNG SỞ", stage: "Cấp 3 · Quá khứ & Chia thể", prompt: "質問する (đặt câu hỏi)", target: "Nói trọn cụm 'em xin phép hỏi có được không ạ?' (kính ngữ phỏng vấn)", formula: "V-て + もよろしいでしょうか (する → して)", accepted: ["しつもんしてもよろしいでしょうか", "質問してもよろしいでしょうか"], reading: "しつもんしてもよろしいでしょうか", display: "<ruby>質問<rt>しつもん</rt></ruby>してもよろしいでしょうか", note: "Cách chia: 質問する → thể て là 質問して + もよろしいでしょうか (lịch sự cao hơn ～てもいいですか)." }
    ],

    personalOutputs: [
      {
        id: "p1", label: "Câu 1 · Thời tiết quê bạn (雨季 / 乾季 / 暑い)",
        guide: "Dùng thông tin thật về mùa nơi bạn đang sống. Chốt「。」cuối câu.",
        sample: "例: ベトナムの夏はとても暑いです。雨季には雨がたくさん降ります。"
      },
      {
        id: "p2", label: "Câu 2 · Mùa bạn thích nhất & lý do (～ですから。それに、～)",
        guide: "Trả lời câu hỏi 好きな季節はいつですか。Nêu 2 lý do nối bằng それに.",
        sample: "例: 秋がいちばん好きです。涼しいですから。それに、勉強しやすいですから。"
      },
      {
        id: "p3", label: "Câu 3 · Báo tiến độ dự án thật cho senpai (KHÔNG dùng 先輩は!)",
        guide: "Bắt đầu bằng「先輩、」+ nêu tên phần việc + 終わりましたので + 確認していただけますか。",
        sample: "例: 先輩、AIモデルの修正が終わりましたので、確認していただけますか。"
      },
      {
        id: "p4", label: "Câu 4 · Xin phép hỏi về 1 chủ đề IT (Nについて、～てもよろしいでしょうか)",
        guide: "Bắt buộc dùng「について」(KHÔNG dùng の trước 質問しても).",
        sample: "例: 仕様書の修正について、一つ質問してもよろしいでしょうか。"
      },
      {
        id: "p5", label: "Câu 5 · Kể lại 1 dự án ĐÃ làm (ĐÚNG THÌ QUÁ KHỨ cả 2 vế!)",
        guide: "Trả lời「どうでしたか？」→ bắt buộc có でした và ました / 学べました.",
        sample: "例: Webアプリの開発は大変でしたが、いろいろなことが学べました。"
      }
    ]
  },

  listeningSession: {
    eyebrow: "CA 3 · 60 PHÚT · PHÒNG THU IRODORI BÀI 3 & BÀI 4",
    title: "12 Track Chính Hãng (Đã Cắt Nhỏ Shadowing ≤ 20 Giây)",
    subtitle:
      "Mở Script là có nút Nghe Từng Câu riêng để nhại không bị đuối hơi. Track dài đã có khung hướng dẫn đúng đoạn cần Shadowing.",

    tracks: [
      {
        id: "tr1",
        group: "Bài 3 · Video Bốn Mùa Nhật Bản",
        title: "Track 03-03 · Đặc trưng 4 mùa & mùa mưa phùn Nhật",
        context: "Đoạn video ngắn giới thiệu mùa xuân, mùa mưa phùn, hạ, thu, đông.",
        file: "Y_[03-03]_kiku.mp3",
        shadowFocus: "Track dài ~45s: chỉ cần bật 0.8x và nhại đúng 2 câu đầu (春・梅雨) hoặc 2 câu cuối (秋・冬).",
        blindQuestion: "Mùa nào ở Nhật trời mát mẻ và có lá đỏ (もみじ) đẹp?",
        blindChoices: [
          { label: "Mùa thu (秋)", correct: true },
          { label: "Mùa mưa phùn (梅雨)", correct: false },
          { label: "Mùa đông (冬)", correct: false }
        ],
        dictationPrompt: "Nghe và gõ câu ('Mùa thu trời trở nên mát mẻ'):",
        dictationAccepted: ["あきはすずしくなります", "秋はすずしくなります", "秋は涼しくなります"],
        dictationDisplay: "秋はすずしくなります。",
        lines: [
          { speaker: "解説", jp: "<ruby>春<rt>はる</rt></ruby>は<ruby>桜<rt>さくら</rt></ruby>の<ruby>花<rt>はな</rt></ruby>が<ruby>咲<rt>さ</rt></ruby>きます。<ruby>暖<rt>あたた</rt></ruby>かくなります。", vi: "Mùa xuân hoa anh đào nở. Trời trở nên ấm áp." },
          { speaker: "解説", jp: "<ruby>梅雨<rt>つゆ</rt></ruby>は<ruby>雨<rt>あめ</rt></ruby>がたくさん<ruby>降<rt>ふ</rt></ruby>ります。じめじめしています。", vi: "Mùa mưa phùn mưa rơi rất nhiều. Trời ẩm ướt khó chịu." },
          { speaker: "解説", jp: "<ruby>夏<rt>なつ</rt></ruby>は<ruby>暑<rt>あつ</rt></ruby>いです。セミが<ruby>鳴<rt>な</rt></ruby>きます。<ruby>学校<rt>がっこう</rt></ruby>が<ruby>休<rt>やす</rt></ruby>みになります。", vi: "Mùa hè nóng. Ve kêu. Trường học nghỉ hè." },
          { speaker: "解説", jp: "<ruby>秋<rt>あき</rt></ruby>はすずしくなります。もみじがきれいです。", vi: "Mùa thu trời mát mẻ. Lá đỏ rất đẹp." },
          { speaker: "解説", jp: "<ruby>冬<rt>ふゆ</rt></ruby>は<ruby>寒<rt>さむ</rt></ruby>いです。<ruby>雪<rt>ゆき</rt></ruby>が<ruby>降<rt>ふ</rt></ruby>ります。", vi: "Mùa đông lạnh. Tuyết rơi." }
        ],
        note: "Để ý toàn bộ mẫu biến đổi trạng thái: 暖かくなります / 休みになります / すずしくなります."
      },
      {
        id: "tr2",
        group: "Bài 3 · Mùa Ở Các Nước",
        title: "Track 03-05 · Joey nói về khí hậu quê nhà",
        context: "Đoạn ngắn 10 giây — luyện nghe tròn chữ.",
        file: "Y_[03-05]_kiku1.mp3",
        blindQuestion: "Khí hậu nước anh Joey như thế nào?",
        blindChoices: [
          { label: "Quanh năm mùa hè, lúc nào cũng nóng", correct: true },
          { label: "Có mùa mưa và mùa khô", correct: false },
          { label: "Có 4 mùa rõ rệt", correct: false }
        ],
        dictationPrompt: "Gõ lại câu trả lời của Joey ('Quanh năm là mùa hè'):",
        dictationAccepted: ["いちねんじゅうなつです", "一年中夏です"],
        dictationDisplay: "一年中夏です。",
        lines: [
          { speaker: "A", jp: "ジョーイさんの<ruby>国<rt>くに</rt></ruby>には、どんな<ruby>季節<rt>きせつ</rt></ruby>がありますか？", vi: "Ở nước anh Joey có những mùa nào?" },
          { speaker: "Joey", jp: "<ruby>一年中<rt>いちねんじゅう</rt></ruby><ruby>夏<rt>なつ</rt></ruby>です。ずっと<ruby>暑<rt>あつ</rt></ruby>いです。", vi: "Quanh năm là mùa hè. Lúc nào cũng nóng." },
          { speaker: "A", jp: "そうですか。", vi: "Vậy à." }
        ],
        note: "Chú ý biến âm 一年中 (いちねんじゅう)."
      },
      {
        id: "tr3",
        group: "Bài 3 · Mùa Ở Các Nước",
        title: "Track 03-06 · Tam nói về mùa mưa và mùa khô",
        context: "Hội thoại ngắn gần giống khí hậu Việt Nam.",
        file: "Y_[03-06]_kiku2.mp3",
        blindQuestion: "Mùa mưa ở nước Tam như thế nào?",
        blindChoices: [
          { label: "Mát hơn một chút và mưa rất nhiều", correct: true },
          { label: "Rất nóng và không có mưa", correct: false },
          { label: "Có tuyết rơi", correct: false }
        ],
        dictationPrompt: "Gõ câu ('Có mùa mưa và mùa khô'):",
        dictationAccepted: ["うきとかんきがあります", "雨季と乾季があります"],
        dictationDisplay: "雨季と乾季があります。",
        lines: [
          { speaker: "A", jp: "タムさんの<ruby>国<rt>くに</rt></ruby>には、どんな<ruby>季節<rt>きせつ</rt></ruby>がありますか？", vi: "Ở nước chị Tam có những mùa nào?" },
          { speaker: "Tam", jp: "<ruby>雨季<rt>うき</rt></ruby>と<ruby>乾季<rt>かんき</rt></ruby>があります。", vi: "Có mùa mưa và mùa khô ạ." },
          { speaker: "Tam", jp: "<ruby>乾季<rt>かんき</rt></ruby>はとても<ruby>暑<rt>あつ</rt></ruby>いです。", vi: "Mùa khô rất nóng." },
          { speaker: "Tam", jp: "でも、<ruby>雨季<rt>うき</rt></ruby>は<ruby>少<rt>すこ</rt></ruby>しすずしくなります。<ruby>雨<rt>あめ</rt></ruby>がたくさん<ruby>降<rt>ふ</rt></ruby>ります。", vi: "Nhưng mùa mưa trời mát hơn một chút. Mưa rất nhiều." }
        ],
        note: "Đây là câu mẫu để bạn tự tả khí hậu Việt Nam khi giao tiếp với người Nhật."
      },
      {
        id: "tr4",
        group: "Bài 3 · Mùa Ở Các Nước",
        title: "Track 03-07 · Bayar: Hè +40℃, Đông -40℃",
        context: "Chú ý cách đọc nhiệt độ (～度) và マイナス.",
        file: "Y_[03-07]_kiku3.mp3",
        blindQuestion: "Mùa đông ở nước Bayar xuống bao nhiêu độ?",
        blindChoices: [
          { label: "Âm 40 độ (-40℃)", correct: true },
          { label: "Âm 10 độ (-10℃)", correct: false },
          { label: "0 độ (0℃)", correct: false }
        ],
        dictationPrompt: "Gõ lại câu ('Mùa đông rất lạnh'):",
        dictationAccepted: ["ふゆはとてもさむいです", "冬はとても寒いです"],
        dictationDisplay: "冬はとても寒いです。",
        lines: [
          { speaker: "A", jp: "バヤルさんの<ruby>国<rt>くに</rt></ruby>には、どんな<ruby>季節<rt>きせつ</rt></ruby>がありますか？", vi: "Ở nước anh Bayar có những mùa nào?" },
          { speaker: "Bayar", jp: "<ruby>日本<rt>にほん</rt></ruby>と<ruby>同<rt>おな</rt></ruby>じです。<ruby>四季<rt>しき</rt></ruby>があります。", vi: "Giống Nhật Bản. Có 4 mùa." },
          { speaker: "Bayar", jp: "でも、<ruby>夏<rt>なつ</rt></ruby>はとても<ruby>暑<rt>あつ</rt></ruby>いです。<ruby>冬<rt>ふゆ</rt></ruby>はとても<ruby>寒<rt>さむ</rt></ruby>いです。", vi: "Nhưng mùa hè rất nóng, mùa đông rất lạnh." },
          { speaker: "Bayar", jp: "<ruby>夏<rt>なつ</rt></ruby>は40<ruby>度<rt>ど</rt></ruby>、<ruby>冬<rt>ふゆ</rt></ruby>はマイナス40<ruby>度<rt>ど</rt></ruby>になります。", vi: "Hè 40 độ, đông âm 40 độ." }
        ],
        note: "Chú ý cách dùng 日本と同じです (giống Nhật Bản)."
      },
      {
        id: "tr5",
        group: "Bài 3 · Mùa Ở Các Nước",
        title: "Track 03-08 · Chen: Mùa đông từ tháng 10 đến tháng 5",
        context: "Kiểm tra khả năng bắt mốc tháng nhanh bằng tai.",
        file: "Y_[03-08]_kiku4.mp3",
        blindQuestion: "Mùa đông ở quê Chen kéo dài khoảng thời gian nào?",
        blindChoices: [
          { label: "Khoảng từ tháng 10 đến tháng 5", correct: true },
          { label: "Từ tháng 12 đến tháng 2", correct: false },
          { label: "Từ tháng 4 đến tháng 9", correct: false }
        ],
        dictationPrompt: "Gõ lại câu ('Mùa đông rất dài'):",
        dictationAccepted: ["ふゆがとてもながいです", "冬がとても長いです", "ふゆはながいです"],
        dictationDisplay: "冬がとても長いです。",
        lines: [
          { speaker: "A", jp: "<ruby>陳<rt>ちん</rt></ruby>さんの<ruby>国<rt>くに</rt></ruby>には、どんな<ruby>季節<rt>きせつ</rt></ruby>がありますか？", vi: "Ở nước chị Chen có những mùa nào?" },
          { speaker: "Chen", jp: "<ruby>私<rt>わたし</rt></ruby>の<ruby>国<rt>くに</rt></ruby>にも<ruby>四季<rt>しき</rt></ruby>があります。でも、<ruby>夏<rt>なつ</rt></ruby>はとても<ruby>短<rt>みじか</rt></ruby>いです。", vi: "Nước tôi cũng có 4 mùa. Nhưng mùa hè rất ngắn." },
          { speaker: "Chen", jp: "<ruby>冬<rt>ふゆ</rt></ruby>がとても<ruby>長<rt>なが</rt></ruby>いです。10<ruby>月<rt>がつ</rt></ruby>ごろから5<ruby>月<rt>がつ</rt></ruby>ごろまで<ruby>冬<rt>ふゆ</rt></ruby>です。", vi: "Mùa đông rất dài, từ khoảng tháng 10 đến khoảng tháng 5." },
          { speaker: "Chen", jp: "<ruby>雪<rt>ゆき</rt></ruby>がたくさん<ruby>降<rt>ふ</rt></ruby>ります。とても<ruby>寒<rt>さむ</rt></ruby>いです。", vi: "Tuyết rơi nhiều lắm, rất lạnh." }
        ],
        note: "Nắm mốc ～ごろから～ごろまで (từ khoảng... đến khoảng...)."
      },
      {
        id: "tr6",
        group: "Bài 3 · Hội Thoại 3 Người (Cắt Nhỏ Shadowing)",
        title: "Track 03-12 · Lý do thích mùa thu & mùa hè (Aram, Meri, Kawano)",
        context: "Hội thoại tự nhiên ở nơi làm việc giữa 3 người.",
        file: "Y_[03-12]_kaiwa.mp3",
        shadowFocus: "Track dài ~1p: KHÔNG nhại cả bài! Mở Script, bấm loa nghe rồi chỉ nhại đúng 2 câu của Aram (~10 giây): 'そうですね。秋がいちばん好きです。…'",
        blindQuestion: "Vì sao anh Aram thích mùa thu nhất?",
        blindChoices: [
          { label: "Vì không chịu được nóng và mùa thu mát mẻ", correct: true },
          { label: "Vì thích đi chơi biển và núi", correct: false },
          { label: "Vì cảnh lá đỏ đẹp và có nho ngon", correct: false }
        ],
        dictationPrompt: "Gõ câu Aram nói ('Vì tôi kém/không chịu được nóng'):",
        dictationAccepted: ["わたしはあついのがにがてですから", "私は暑いのが苦手ですから", "あついのがにがてですから"],
        dictationDisplay: "私は暑いのが苦手ですから。",
        lines: [
          { speaker: "川野", jp: "アラムさん、<ruby>好<rt>す</rt></ruby>きな<ruby>季節<rt>きせつ</rt></ruby>はいつですか？", vi: "Aram ơi, mùa bạn thích là khi nào?" },
          { speaker: "アラム", jp: "そうですね。<ruby>秋<rt>あき</rt></ruby>がいちばん<ruby>好<rt>す</rt></ruby>きです。<ruby>私<rt>わたし</rt></ruby>は<ruby>暑<rt>あつ</rt></ruby>いのが<ruby>苦手<rt>にがて</rt></ruby>ですから。<ruby>秋<rt>あき</rt></ruby>はすずしいですから<ruby>好<rt>す</rt></ruby>きです。", vi: "Ừm, tôi thích mùa thu nhất. Vì tôi không chịu được nóng. Mùa thu mát nên tôi thích." },
          { speaker: "メリ", jp: "<ruby>私<rt>わたし</rt></ruby>は<ruby>暑<rt>あつ</rt></ruby>いのが<ruby>大好<rt>だいす</rt></ruby>きですから、<ruby>夏<rt>なつ</rt></ruby>が<ruby>好<rt>す</rt></ruby>きです。", vi: "Tôi rất thích nóng nên thích mùa hè." },
          { speaker: "川野", jp: "<ruby>私<rt>わたし</rt></ruby>も<ruby>秋<rt>あき</rt></ruby>が<ruby>好<rt>す</rt></ruby>きですね。もみじの<ruby>景色<rt>けしき</rt></ruby>がきれいですから。それに、<ruby>果物<rt>くだもの</rt></ruby>もおいしいですよね。", vi: "Tôi cũng thích mùa thu. Vì cảnh lá đỏ đẹp. Hơn nữa trái cây cũng ngon nhỉ." }
        ],
        note: "Ôn lại mẫu danh từ hóa「暑いのが苦手」(từ Ngày 01) và nối thêm lý do bằng「それに」."
      },
      {
        id: "tr7",
        group: "Bài 3 · Phản Xạ Mẫu Nói",
        title: "Track 03-14 · Mẫu trả lời ngắn lý do thích mùa thu",
        context: "Track ngắn cực dễ nhại trọn 100%.",
        file: "Y_[03-14]_hanasu.mp3",
        blindQuestion: "Câu nào dùng để thêm lý do thứ hai trong đoạn hội thoại?",
        blindChoices: [
          { label: "それに、果物がおいしいですから。", correct: true },
          { label: "だから、秋が苦手です。", correct: false },
          { label: "ところで、今日は雨ですね。", correct: false }
        ],
        dictationPrompt: "Gõ lại câu ('Hơn nữa, vì trái cây ngon'):",
        dictationAccepted: ["それにくだものがおいしいですから", "それに果物がおいしいですから"],
        dictationDisplay: "それに、果物がおいしいですから。",
        lines: [
          { speaker: "A", jp: "アラムさん、<ruby>好<rt>す</rt></ruby>きな<ruby>季節<rt>きせつ</rt></ruby>はいつですか？", vi: "Mùa bạn thích là khi nào?" },
          { speaker: "B", jp: "そうですね。<ruby>秋<rt>あき</rt></ruby>がいちばん<ruby>好<rt>す</rt></ruby>きです。", vi: "À, tôi thích mùa thu nhất." },
          { speaker: "A", jp: "どうしてですか？", vi: "Tại sao vậy?" },
          { speaker: "B", jp: "<ruby>暑<rt>あつ</rt></ruby>いのが<ruby>苦手<rt>にがて</rt></ruby>ですから。それに、<ruby>果物<rt>くだもの</rt></ruby>がおいしいですから。", vi: "Vì tôi không chịu được nóng. Hơn nữa, vì trái cây ngon ạ." }
        ],
        note: "Thuộc khung trả lời 2 ý: Lý do 1 + から。それに、Lý do 2 + から。"
      },
      {
        id: "tr8",
        group: "Bài 4 · Chào Hỏi Thời Tiết (Ngắn)",
        title: "Track 04-03 · Chào buổi sáng trời ấm lên",
        context: "Small talk công sở Nhật điển hình khi bước vào văn phòng.",
        file: "Y_[04-03]_kiku1.mp3",
        blindQuestion: "Hai người đang nói về thời tiết thế nào?",
        blindChoices: [
          { label: "Hôm nay trời đẹp và ấm lên đáng kể", correct: true },
          { label: "Hôm qua trời lạnh buốt", correct: false },
          { label: "Ngày nào trời cũng mưa", correct: false }
        ],
        dictationPrompt: "Gõ lại câu ('Đã ấm lên đáng kể rồi nhỉ'):",
        dictationAccepted: ["だいぶあたたかくなりましたね", "だいぶ暖かくなりましたね"],
        dictationDisplay: "だいぶ暖かくなりましたね。",
        lines: [
          { speaker: "A", jp: "おはようございます。<ruby>今日<rt>きょう</rt></ruby>はいい<ruby>天気<rt>てんき</rt></ruby>ですね。", vi: "Chào buổi sáng. Hôm nay thời tiết đẹp nhỉ." },
          { speaker: "B", jp: "そうですね。いい<ruby>天気<rt>てんき</rt></ruby>ですね。", vi: "Đúng vậy nhỉ. Thời tiết đẹp thật." },
          { speaker: "A", jp: "だいぶ<ruby>暖<rt>あたた</rt></ruby>かくなりましたね。", vi: "Ấm lên đáng kể rồi nhỉ." },
          { speaker: "B", jp: "<ruby>本当<rt>ほんとう</rt></ruby>ですね。", vi: "Thật vậy nhỉ." }
        ],
        note: "Câu mở lời vàng trong thang máy / công ty Nhật: だいぶ暖かくなりましたね."
      },
      {
        id: "tr9",
        group: "Bài 4 · Chào Hỏi Thời Tiết (Ngắn)",
        title: "Track 04-04 · Mưa mãi phát ngán",
        context: "Nghe cách than phiền nhẹ lịch sự bằng ～ね.",
        file: "Y_[04-04]_kiku2.mp3",
        blindQuestion: "Hai người đang nói về điều gì?",
        blindChoices: [
          { label: "Mưa suốt ngày, thật khó chịu", correct: true },
          { label: "Nắng quá mức", correct: false },
          { label: "Gió thổi bay ô", correct: false }
        ],
        dictationPrompt: "Gõ lại câu ('Ngày nào cũng mưa nhiều nhỉ'):",
        dictationAccepted: ["まいにちよくふりますね", "毎日よく降りますね"],
        dictationDisplay: "毎日、よく降りますね。",
        lines: [
          { speaker: "A", jp: "<ruby>毎日<rt>まいにち</rt></ruby>、よく<ruby>降<rt>ふ</rt></ruby>りますね。", vi: "Ngày nào cũng mưa nhiều nhỉ." },
          { speaker: "B", jp: "<ruby>本当<rt>ほんとう</rt></ruby>ですね。", vi: "Thật vậy nhỉ." },
          { speaker: "A", jp: "<ruby>嫌<rt>いや</rt></ruby>になりますね。", vi: "Ngán thật sự nhỉ." },
          { speaker: "B", jp: "そうですね。", vi: "Đúng thế." }
        ],
        note: "Từ 嫌になりますね = 'chán/ngán ghê nhỉ' (cảm xúc tự nhiên khi mưa liên tục)."
      },
      {
        id: "tr10",
        group: "Bài 4 · Chào Hỏi Thời Tiết (Ngắn)",
        title: "Track 04-05 · Sáng nay nóng, tối qua cũng nóng",
        context: "Chú ý chuyển thì giữa 暑いですね (hiện tại) và 暑かったですね (quá khứ)!",
        file: "Y_[04-05]_kiku3.mp3",
        blindQuestion: "Người B nhắc thêm thời điểm nào cũng nóng?",
        blindChoices: [
          { label: "Tối hôm qua (ゆうべ)", correct: true },
          { label: "Tuần trước (先週)", correct: false },
          { label: "Mùa đông năm ngoái", correct: false }
        ],
        dictationPrompt: "Gõ lại câu của B ('Đúng rồi. Tối qua cũng nóng nhỉ'):",
        dictationAccepted: ["そうですねゆうべもあつかったですね", "ゆうべもあつかったですね", "ゆうべも暑かったですね"],
        dictationDisplay: "そうですね。ゆうべも暑かったですね。",
        lines: [
          { speaker: "A", jp: "おはようございます。<ruby>朝<rt>あさ</rt></ruby>から<ruby>暑<rt>あつ</rt></ruby>いですね。", vi: "Chào buổi sáng. Từ sáng đã nóng rồi nhỉ." },
          { speaker: "B", jp: "そうですね。ゆうべも<ruby>暑<rt>あつ</rt></ruby>かったですね。", vi: "Đúng vậy. Tối qua cũng nóng quá nhỉ." },
          { speaker: "A", jp: "そうですね。", vi: "Đúng thật." }
        ],
        note: "Luyện tai bắt đúng thì: hiện tại 暑い ≠ quá khứ 暑かった."
      },
      {
        id: "tr11",
        group: "Bài 4 · Chào Hỏi Thời Tiết (Ngắn)",
        title: "Track 04-06 · Hôm qua mưa to gió lớn",
        context: "Toàn bộ câu ở thì QUÁ KHỨ (～でしたね / ～かったですね).",
        file: "Y_[04-06]_kiku4.mp3",
        blindQuestion: "Hôm qua ngoài mưa to còn có hiện tượng gì?",
        blindChoices: [
          { label: "Gió cũng rất mạnh/dữ dội", correct: true },
          { label: "Có tuyết rơi", correct: false },
          { label: "Trời rất mát và đẹp", correct: false }
        ],
        dictationPrompt: "Gõ lại câu của A ('Vất vả quá nhỉ' — QUÁ KHỨ!):",
        dictationAccepted: ["たいへんでしたね", "大変でしたね"],
        dictationDisplay: "大変でしたね。",
        lines: [
          { speaker: "A", jp: "<ruby>昨日<rt>きのう</rt></ruby>はすごい<ruby>雨<rt>あめ</rt></ruby>でしたね。", vi: "Hôm qua mưa dữ dội quá nhỉ." },
          { speaker: "B", jp: "ええ、<ruby>風<rt>かぜ</rt></ruby>もすごかったですね。", vi: "Vâng, gió cũng ghê gớm lắm." },
          { speaker: "A", jp: "<ruby>大変<rt>たいへん</rt></ruby>でしたね。", vi: "Vất vả quá nhỉ." },
          { speaker: "B", jp: "<ruby>本当<rt>ほんとう</rt></ruby>ですね。", vi: "Thật vậy nhỉ." }
        ],
        note: "Lưu ý cách nối đúng thì quá khứ: 大変でしたね (không dùng 大変ですね khi nói về hôm qua)."
      },
      {
        id: "tr12",
        group: "Bài 4 · Bản Tin Dự Báo Thời Tiết",
        title: "Track 04-11 · Dự báo thời tiết đêm nay & ngày mai",
        context: "Nghe tốc độ phát thanh viên tự nhiên.",
        file: "Y_[04-11]_kiku.mp3",
        shadowFocus: "Chỉ nhại đúng 2 câu cuối (~10s): '明日は1日、風が強くなります。寒い1日になります。'",
        blindQuestion: "Thời tiết ngày mai được dự báo thế nào?",
        blindChoices: [
          { label: "Trời nắng nhưng gió mạnh và lạnh cả ngày", correct: true },
          { label: "Mưa bão suốt cả ngày mai", correct: false },
          { label: "Trời nóng bức 40 độ", correct: false }
        ],
        dictationPrompt: "Gõ lại câu ('Ngày mai sẽ nắng nhỉ / có lẽ sẽ nắng'):",
        dictationAccepted: ["あしたははれるでしょう", "明日は晴れるでしょう", "あすははれるでしょう"],
        dictationDisplay: "明日は晴れるでしょう。",
        lines: [
          { speaker: "予報", jp: "<ruby>今日<rt>きょう</rt></ruby>は<ruby>雨<rt>あめ</rt></ruby>の1<ruby>日<rt>にち</rt></ruby>でした。<ruby>今<rt>いま</rt></ruby>も<ruby>少<rt>すこ</rt></ruby>し<ruby>降<rt>ふ</rt></ruby>っています。", vi: "Hôm nay là một ngày mưa. Hiện tại vẫn còn rơi nhẹ." },
          { speaker: "予報", jp: "でも、この<ruby>雨<rt>あめ</rt></ruby>は<ruby>夜中<rt>よなか</rt></ruby>にはやんで、<ruby>明日<rt>あした</rt></ruby>は<ruby>晴<rt>は</rt></ruby>れるでしょう。", vi: "Nhưng cơn mưa này sẽ tạnh trong đêm, ngày mai có lẽ trời sẽ nắng." },
          { speaker: "予報", jp: "ただ、<ruby>明日<rt>あした</rt></ruby>は1<ruby>日<rt>にち</rt></ruby>、<ruby>風<rt>かぜ</rt></ruby>が<ruby>強<rt>つよ</rt></ruby>くなります。", vi: "Chỉ có điều ngày mai cả ngày gió sẽ mạnh lên." },
          { speaker: "予報", jp: "<ruby>寒<rt>さむ</rt></ruby>い1<ruby>日<rt>にち</rt></ruby>になります。<ruby>暖<rt>あたた</rt></ruby>かい<ruby>服装<rt>ふくそう</rt></ruby>でお<ruby>出<rt>で</rt></ruby>かけください。", vi: "Sẽ là một ngày lạnh. Xin vui lòng mặc ấm khi ra ngoài." }
        ],
        note: "Chú ý từ nối「ただ、」= 'tuy nhiên / chỉ có điều' (rất hay gặp trong N3)."
      }
    ]
  },

  reflexSession: {
    eyebrow: "CA 4 · 30 PHÚT · ĐẤU TRƯỜNG PHẢN XẠ NGHIÊM NGẶT",
    title: "20 Câu Vá 6 Lỗi Ngày 01 + Thời Tiết & IT Công Sở",
    subtitle:
      "Khóa chặt mọi bẫy trợ từ (で/の/について), chủ thể (先輩、), trật tự AのB và khớp thì quá khứ–hiện tại.",

    drills: [
      {
        id: "ar1", round: "Vòng 1 · Vá 6 lỗi thật Ngày 01",
        vi: "Tôi đang học CNTT tại trường đại học. Hiện tại tôi đang phát triển Web app để học tiếng Nhật.",
        hint: "Học TẠI ĐH dùng で (≠ の). Phải ghi rõ Webアプリ (không ghi trơ Web). Dùng 日本語を勉強するWebアプリ.",
        modelHtml: "<ruby>大学<rt>だいがく</rt></ruby>でITを<ruby>勉強<rt>べんきょう</rt></ruby>しています。<ruby>今<rt>いま</rt></ruby>、<ruby>日本語<rt>にほんご</rt></ruby>を<ruby>勉強<rt>べんきょう</rt></ruby>するWebアプリを<ruby>開発<rt>かいはつ</rt></ruby>しています。",
        modelPlain: "大学でITを勉強しています。今、日本語を勉強するWebアプリを開発しています。",
        requiredGroups: [["だいがくで", "大学で"], ["webアプリ", "ウェブアプリ", "webあぷり"], ["べんきょう", "勉強"], ["かいはつ", "開発"]],
        traps: [
          { pattern: "大学のIT", msg: "Lỗi Ngày 01 lặp lại! Học tại đại học dùng「大学でIT」, KHÔNG dùng「大学のIT」." },
          { pattern: "日本語のWeb", msg: "Sai nghĩa & thiếu danh từ! Phải là「日本語を勉強するWebアプリ」." }
        ]
      },
      {
        id: "ar2", round: "Vòng 1 · Vá 6 lỗi thật Ngày 01",
        vi: "Anh/chị tiền bối ơi, vì chức năng đăng nhập đã xong rồi nên anh/chị kiểm tra giúp em có được không ạ?",
        hint: "Gọi tên: 先輩、(KHÔNG có は). Đã xong: 終わりましたので. Nhờ kiểm tra: 確認していただけますか。",
        modelHtml: "<ruby>先輩<rt>せんぱい</rt></ruby>、ログイン<ruby>機能<rt>きのう</rt></ruby>が<ruby>終<rt>お</rt></ruby>わりましたので、<ruby>確認<rt>かくにん</rt></ruby>していただけますか。",
        modelPlain: "先輩、ログイン機能が終わりましたので、確認していただけますか。",
        requiredGroups: [["せんぱい", "先輩"], ["おわり", "終わり"], ["かくにん", "確認"], ["いただけますか", "いただけませんか", "もらえますか"]],
        traps: [
          { pattern: "先輩は", msg: "Lỗi nặng chủ thể Ngày 01! Gọi người nghe dùng「先輩、」, TUYỆT ĐỐI không gắn「は」." },
          { pattern: "ましょう", msg: "Không dùng「～ましょう」để nhờ sếp kiểm tra." }
        ]
      },
      {
        id: "ar3", round: "Vòng 1 · Vá 6 lỗi thật Ngày 01",
        vi: "Tôi học tiếng Nhật được 1 năm rồi. (việc học đang kéo dài liên tục)",
        hint: "KHÔNG dùng から sau て với việc đang kéo dài: 日本語を勉強して、1年になります。",
        modelHtml: "<ruby>日本語<rt>にほんご</rt></ruby>を<ruby>勉強<rt>べんきょう</rt></ruby>して、1<ruby>年<rt>ねん</rt></ruby>になります。",
        modelPlain: "日本語を勉強して、1年になります。",
        requiredGroups: [["にほんご", "日本語"], ["べんきょうして", "勉強して", "べんきょうしはじめてから", "勉強し始めてから"], ["1ねん", "1年", "いちねん", "一年"], ["なります"]],
        traps: [
          { pattern: "勉強してから", msg: "Lệch sắc thái Ngày 01! Việc học chưa kết thúc → bỏ「から」(「勉強して、1年になります」) hoặc dùng「勉強し始めてから」." }
        ]
      },
      {
        id: "ar4", round: "Vòng 1 · Vá 6 lỗi thật Ngày 01",
        vi: "Dạ, em xin phép hỏi một câu về khóa đào tạo của nhân viên mới có được không ạ?",
        hint: "AのB: 新入社員の研修. Chủ đề động từ: について. Xin phép: 一つ質問してもよろしいでしょうか。",
        modelHtml: "はい、<ruby>新入社員<rt>しんにゅうしゃいん</rt></ruby>の<ruby>研修<rt>けんしゅう</rt></ruby>について、<ruby>一<rt>ひと</rt></ruby>つ<ruby>質問<rt>しつもん</rt></ruby>してもよろしいでしょうか。",
        modelPlain: "はい、新入社員の研修について、一つ質問してもよろしいでしょうか。",
        requiredGroups: [["しんにゅうしゃいん", "新入社員"], ["けんしゅう", "研修"], ["について"], ["しつもんしても", "質問しても", "きいても", "聞いても", "うかがっても", "伺っても"]],
        traps: [
          { pattern: "研修の新入社員", msg: "Ngược AのB! Phải là「新入社員の研修」." },
          { pattern: "研修の質問", msg: "Sai trợ từ! Trước động từ「質問する」phải dùng「研修について」." },
          { pattern: "質問がありますか", msg: "Ngược chủ thể! Dùng「質問してもよろしいでしょうか」." },
          { pattern: "質問してもいい", msg: "Phỏng vấn/công sở phải nâng lên「～てもよろしいでしょうか」." }
        ]
      },
      {
        id: "ar5", round: "Vòng 1 · Vá 6 lỗi thật Ngày 01",
        vi: "Trả lời câu hỏi quá khứ 'チーム開発はどうでしたか？': Phát triển nhóm 4 người tuy đã vất vả nhưng đã rất vui và đã học hỏi được nhiều điều.",
        hint: "KHỚP THÌ QUÁ KHỨ ở cả 2 vế: 大変でしたが + 勉強になりました / 学べました。",
        modelHtml: "4<ruby>人<rt>にん</rt></ruby>のチーム<ruby>開発<rt>かいはつ</rt></ruby>は<ruby>大変<rt>たいへん</rt></ruby>でしたが、とても<ruby>楽<rt>たの</rt></ruby>しくて、<ruby>勉強<rt>べんきょう</rt></ruby>になりました。",
        modelPlain: "4人のチーム開発は大変でしたが、とても楽しくて、勉強になりました。",
        requiredGroups: [["4にん", "4人", "よにん", "四人"], ["たいへんでした", "大変でした"], ["たのしく", "楽しく"], ["べんきょうになりました", "勉強になりました", "まなべました", "学べました"]],
        traps: [
          { pattern: "大変ですが", msg: "Sai thì! Câu hỏi là quá khứ「どうでしたか？」→ dùng「大変でしたが」." },
          { pattern: "学べます", msg: "Sai thì! Phải dùng quá khứ「学べました」hoặc「勉強になりました」." },
          { pattern: "勉強になります", msg: "Sai thì! Phải dùng quá khứ「勉強になりました」." },
          { pattern: "4ひと", msg: "4 người đọc là「よにん」!" },
          { pattern: "よんにん", msg: "4 người đọc là「よにん」!" }
        ]
      },
      {
        id: "ar6", round: "Vòng 1 · Vá 6 lỗi thật Ngày 01",
        vi: "Vào ngày nghỉ, tôi thường đọc blog công nghệ ở nhà.",
        hint: "Blog công nghệ = 技術ブログ (ぎじゅつぶろぐ) hoặc 技術のブログ.",
        modelHtml: "<ruby>休<rt>やす</rt></ruby>みの<ruby>日<rt>ひ</rt></ruby>は、たいてい<ruby>家<rt>いえ</rt></ruby>で<ruby>技術<rt>ぎじゅつ</rt></ruby>ブログを<ruby>読<rt>よ</rt></ruby>みます。",
        modelPlain: "休みの日は、たいてい家で技術ブログを読みます。",
        requiredGroups: [["やすみのひ", "休みの日"], ["いえで", "家で"], ["ぎじゅつ", "技術", "テック", "IT"], ["よみます", "読みます"]],
        traps: [
          { pattern: "家の", msg: "Đọc TẠI nhà dùng「家で」, không dùng「家の」." }
        ]
      },

      {
        id: "ar7", round: "Vòng 2 · Thời tiết & Mùa (Bài 3–4)",
        vi: "Mùa xuân hoa anh đào nở và trời trở nên ấm áp.",
        hint: "桜の花が咲きます + 暖かくなります (hoặc 咲いて、暖かくなります).",
        modelHtml: "<ruby>春<rt>はる</rt></ruby>は<ruby>桜<rt>さくら</rt></ruby>の<ruby>花<rt>はな</rt></ruby>が<ruby>咲<rt>さ</rt></ruby>いて、<ruby>暖<rt>あたた</rt></ruby>かくなります。",
        modelPlain: "春は桜の花が咲いて、暖かくなります。",
        requiredGroups: [["はる", "春"], ["さくら", "桜"], ["あたたかく", "暖かく"], ["なります"]],
        traps: []
      },
      {
        id: "ar8", round: "Vòng 2 · Thời tiết & Mùa (Bài 3–4)",
        vi: "Mùa thu trời trở nên mát mẻ.",
        hint: "涼しい → 涼しくなります.",
        modelHtml: "<ruby>秋<rt>あき</rt></ruby>は<ruby>涼<rt>すず</rt></ruby>しくなります。",
        modelPlain: "秋は涼しくなります。",
        requiredGroups: [["あき", "秋"], ["すずしく", "涼しく"], ["なります"]],
        traps: [
          { pattern: "すずしいになります", msg: "Sai chia tính từ い! Bỏ い thêm く →「涼しくなります」." },
          { pattern: "涼しいになります", msg: "Sai chia tính từ い! Bỏ い thêm く →「涼しくなります」." }
        ]
      },
      {
        id: "ar9", round: "Vòng 2 · Thời tiết & Mùa (Bài 3–4)",
        vi: "Ở Việt Nam có mùa mưa và mùa khô.",
        hint: "雨季 (うき) と 乾季 (かんき) があります.",
        modelHtml: "ベトナムには<ruby>雨季<rt>うき</rt></ruby>と<ruby>乾季<rt>かんき</rt></ruby>があります。",
        modelPlain: "ベトナムには雨季と乾季があります。",
        requiredGroups: [["ベトナム", "べとなむ"], ["うき", "雨季"], ["かんき", "乾季"], ["あります"]],
        traps: []
      },
      {
        id: "ar10", round: "Vòng 2 · Thời tiết & Mùa (Bài 3–4)",
        vi: "Mùa hè rất nóng, nhưng mùa đông rất lạnh.",
        hint: "Dùng が nối tương phản: 夏はとても暑いですが、冬はとても寒いです。",
        modelHtml: "<ruby>夏<rt>なつ</rt></ruby>はとても<ruby>暑<rt>あつ</rt></ruby>いですが、<ruby>冬<rt>ふゆ</rt></ruby>はとても<ruby>寒<rt>さむ</rt></ruby>いです。",
        modelPlain: "夏はとても暑いですが、冬はとても寒いです。",
        requiredGroups: [["なつ", "夏"], ["あつい", "暑い"], ["ふゆ", "冬"], ["さむい", "寒い"]],
        traps: [
          { pattern: "熱い", msg: "Thời tiết nóng dùng chữ「暑い」, không dùng「熱い」(đồ vật nóng)." }
        ]
      },
      {
        id: "ar11", round: "Vòng 2 · Thời tiết & Mùa (Bài 3–4)",
        vi: "Tôi thích mùa thu nhất vì tôi không chịu được nóng. Hơn nữa, trời mát mẻ.",
        hint: "秋がいちばん好きです + 暑いのが苦手ですから + それに、涼しいですから。",
        modelHtml: "<ruby>秋<rt>あき</rt></ruby>がいちばん<ruby>好<rt>す</rt></ruby>きです。<ruby>暑<rt>あつ</rt></ruby>いのが<ruby>苦手<rt>にがて</rt></ruby>ですから。それに、<ruby>涼<rt>すず</rt></ruby>しいです。",
        modelPlain: "秋がいちばん好きです。暑いのが苦手ですから。それに、涼しいです。",
        requiredGroups: [["あき", "秋"], ["すき", "好き"], ["にがて", "苦手"], ["それに"]],
        traps: []
      },
      {
        id: "ar12", round: "Vòng 2 · Thời tiết & Mùa (Bài 3–4)",
        vi: "Hôm qua mưa to và gió cũng rất mạnh (dùng QUÁ KHỨ!).",
        hint: "昨日はすごい雨でした。風も強かったです。",
        modelHtml: "<ruby>昨日<rt>きのう</rt></ruby>はすごい<ruby>雨<rt>あめ</rt></ruby>でした。<ruby>風<rt>かぜ</rt></ruby>も<ruby>強<rt>つよ</rt></ruby>かったです。",
        modelPlain: "昨日はすごい雨でした。風も強かったです。",
        requiredGroups: [["きのう", "昨日"], ["あめ", "雨"], ["かぜ", "風"], ["つよかったです", "強かったです", "すごかったです"]],
        traps: [
          { pattern: "強いです", msg: "Sai thì! Câu nói về hôm qua (昨日) → dùng quá khứ「強かったです」." },
          { pattern: "雨です", msg: "Sai thì! Câu nói về hôm qua (昨日) → phải là「雨でした」." }
        ]
      },
      {
        id: "ar13", round: "Vòng 2 · Thời tiết & Mùa (Bài 3–4)",
        vi: "Ngày mai có lẽ trời sẽ nắng, nhưng gió sẽ mạnh lên.",
        hint: "明日は晴れるでしょうが、風が強くなります。",
        modelHtml: "<ruby>明日<rt>あした</rt></ruby>は<ruby>晴<rt>は</rt></ruby>れるでしょうが、<ruby>風<rt>かぜ</rt></ruby>が<ruby>強<rt>つよ</rt></ruby>くなります。",
        modelPlain: "明日は晴れるでしょうが、風が強くなります。",
        requiredGroups: [["あした", "明日", "あす"], ["はれる", "晴れる"], ["かぜ", "風"], ["つよく", "強く"]],
        traps: []
      },
      {
        id: "ar14", round: "Vòng 2 · Thời tiết & Mùa (Bài 3–4)",
        vi: "Ấm lên đáng kể rồi nhỉ.",
        hint: "だいぶ暖かくなりましたね。",
        modelHtml: "だいぶ<ruby>暖<rt>あたた</rt></ruby>かくなりましたね。",
        modelPlain: "だいぶ暖かくなりましたね。",
        requiredGroups: [["だいぶ"], ["あたたかく", "暖かく"], ["なりました"]],
        traps: [
          { pattern: "なりますね", msg: "Đã ấm lên so với trước → dùng quá khứ「なりましたね」." }
        ]
      },

      {
        id: "ar15", round: "Vòng 3 · Công sở IT & Phỏng vấn",
        vi: "Anh/chị ơi (senpai), em xin báo cáo tiến độ công việc ạ.",
        hint: "先輩、進捗を報告します。(tuyệt đối không gắn は!)",
        modelHtml: "<ruby>先輩<rt>せんぱい</rt></ruby>、<ruby>進捗<rt>しんちょく</rt></ruby>を<ruby>報告<rt>ほうこく</rt></ruby>します。",
        modelPlain: "先輩、進捗を報告します。",
        requiredGroups: [["せんぱい", "先輩"], ["しんちょく", "進捗"], ["ほうこく", "報告"]],
        traps: [
          { pattern: "先輩は", msg: "Gọi người nghe chỉ dùng「先輩、」, cấm thêm「は」!" }
        ]
      },
      {
        id: "ar16", round: "Vòng 3 · Công sở IT & Phỏng vấn",
        vi: "Tôi đã sửa xong lỗi (bug), dự kiến ngày mai sẽ xong tài liệu đặc tả.",
        hint: "バグを修正しました。明日、仕様書が終わる予定です。",
        modelHtml: "バグを<ruby>修正<rt>しゅうせい</rt></ruby>しました。<ruby>明日<rt>あした</rt></ruby>、<ruby>仕様書<rt>しようしょ</rt></ruby>が<ruby>終<rt>お</rt></ruby>わる<ruby>予定<rt>よてい</rt></ruby>です。",
        modelPlain: "バグを修正しました。明日、仕様書が終わる予定です。",
        requiredGroups: [["しゅうせい", "修正"], ["あした", "明日"], ["しようしょ", "仕様書"], ["よてい", "予定"]],
        traps: [
          { pattern: "修正します", msg: "Đã sửa xong → bắt buộc dùng quá khứ「修正しました」." }
        ]
      },
      {
        id: "ar17", round: "Vòng 3 · Công sở IT & Phỏng vấn",
        vi: "Em xin phép báo cáo về lỗi (error) có được không ạ?",
        hint: "エラーについて、報告してもよろしいでしょうか。",
        modelHtml: "エラーについて、<ruby>報告<rt>ほうこく</rt></ruby>してもよろしいでしょうか。",
        modelPlain: "エラーについて、報告してもよろしいでしょうか。",
        requiredGroups: [["エラー", "えらー", "バグ"], ["について"], ["ほうこくしても", "報告しても"]],
        traps: [
          { pattern: "エラーの報告しても", msg: "Sai trợ từ! Trước động từ phải dùng「について」." },
          { pattern: "報告してもいい", msg: "Công sở nâng lên「～てもよろしいでしょうか」." }
        ]
      },
      {
        id: "ar18", round: "Vòng 3 · Công sở IT & Phỏng vấn",
        vi: "Em xin phép hỏi về việc chỉnh sửa tài liệu đặc tả có được không ạ?",
        hint: "AのB: 仕様書の修正 (KHÔNG đảo!). Chủ đề: について. Xin phép: 質問してもよろしいでしょうか.",
        modelHtml: "<ruby>仕様書<rt>しようしょ</rt></ruby>の<ruby>修正<rt>しゅうせい</rt></ruby>について、<ruby>質問<rt>しつもん</rt></ruby>してもよろしいでしょうか。",
        modelPlain: "仕様書の修正について、質問してもよろしいでしょうか。",
        requiredGroups: [["しようしょ", "仕様書"], ["しゅうせい", "修正"], ["について"], ["しつもんしても", "質問しても", "きいても", "聞いても"]],
        traps: [
          { pattern: "修正の仕様書", msg: "Ngược AのB! Việc sửa của spec là「仕様書の修正」." },
          { pattern: "質問がありますか", msg: "Ngược chủ thể! Dùng「質問してもよろしいでしょうか」." },
          { pattern: "修正の質問しても", msg: "Sai trợ từ! Dùng「について」trước động từ." }
        ]
      },
      {
        id: "ar19", round: "Vòng 3 · Công sở IT & Phỏng vấn",
        vi: "[Phỏng vấn] Ở trường em học gì? Đặc biệt em dồn tâm huyết vào việc gì?",
        hint: "大学でITを勉強しています。特に、AIの開発に力を入れました。",
        modelHtml: "<ruby>大学<rt>だいがく</rt></ruby>でITを<ruby>勉強<rt>べんきょう</rt></ruby>しています。<ruby>特<rt>とく</rt></ruby>に、AIの<ruby>開発<rt>かいはつ</rt></ruby>に<ruby>力<rt>ちから</rt></ruby>を<ruby>入<rt>い</rt></ruby>れました。",
        modelPlain: "大学でITを勉強しています。特に、AIの開発に力を入れました。",
        requiredGroups: [["だいがくで", "大学で"], ["とくに", "特に"], ["かいはつ", "開発"], ["ちから", "力"]],
        traps: [
          { pattern: "大学のIT", msg: "Học tại trường ĐH dùng「大学でIT」, không dùng「大学のIT」." },
          { pattern: "力に入れました", msg: "Đúng trợ từ cụm này là「力を入れました」(を, không phải に)." }
        ]
      },
      {
        id: "ar20", round: "Vòng 3 · Công sở IT & Phỏng vấn",
        vi: "[Phỏng vấn] Khóa học tiếng Nhật của bạn đã kéo dài bao lâu rồi?",
        hint: "Trả lời dùng 勉強して、1年になります (hoặc 勉強し始めてから1年になります).",
        modelHtml: "<ruby>日本語<rt>にほんご</rt></ruby>を<ruby>勉強<rt>べんきょう</rt></ruby>して、1<ruby>年<rt>ねん</rt></ruby>になります。",
        modelPlain: "日本語を勉強して、1年になります。",
        requiredGroups: [["にほんご", "日本語"], ["べんきょうして", "勉強して", "べんきょうしはじめてから", "勉強し始めてから"], ["なります"]],
        traps: [
          { pattern: "勉強してから", msg: "Việc học chưa kết thúc! Bỏ「から」hoặc dùng「勉強し始めてから」." }
        ]
      }
    ]
  }
};
