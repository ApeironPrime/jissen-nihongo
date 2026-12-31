window.JISSEN_DAYS = window.JISSEN_DAYS || {};
window.JISSEN_DAYS[3] = {
  meta: {
    day: 3,
    totalDays: 180,
    dayTitle: "Vá 4 lỗi Ngày 02 · 45 Từ Khu Phố, Chỉ Đường & IT · Irodori Bài 5–6",
    caDurationsMinutes: { 1: 60, 2: 90, 3: 60, 4: 30 },
  },

  roadmapPhases: [
    {
      title: "Giai đoạn 1 (12/2026 – T1/2027): Đập đi xây lại gốc N5–N4 & Xóa mù âm đọc + Hán Việt",
      items: [
        "Vá sạch gốc phát âm, bộ đếm, trợ từ (で/の/について/を/に), chủ thể gọi tên (先輩、), nối thuận–ngược và chia 3 nhóm động từ < 2s/từ.",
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
    eyebrow: "CA 1 · 60 PHÚT · TỪ VỰNG BÀI 5–6 & IT THỰC CHIẾN",
    title: "45 Từ Khu Phố, Chỉ Đường & Công Sở IT Ngày 03 (Kèm Hán Việt)",
    subtitle:
      "Làm chủ từ vựng mô tả khu phố, hỏi–chỉ đường (Irodori SC1 Bài 5–6) và cặp từ IT dễ nhầm. Hoàn thành 25 câu Nhớ Từ và 36 thẻ gõ Hiragana thuần.",
    stationsTitle: "4 Trạm Âm Thanh Khu Phố, Chỉ Đường & Bẫy Âm Đọc Bài 5–6",

    vocabGroups: [
      { id: "g1", label: "Nhóm 1 · Khu Phố & Đời Sống (Bài 5)" },
      { id: "g2", label: "Nhóm 2 · Cảnh Quan & Tính Chất (Bài 5)" },
      { id: "g3", label: "Nhóm 3 · Đường Xá & Mốc Giao Thông (Bài 6)" },
      { id: "g4", label: "Nhóm 4 · Động Từ Chỉ Đường & Địa Điểm (Bài 6)" },
      { id: "g5", label: "Nhóm 5 · Công Sở IT & Vá Lỗi Ngày 02" }
    ],

    vocabDeck: [
      // Nhóm 1: Khu Phố & Đời Sống
      {
        id: "v1", group: "g1", wordHtml: "<ruby>町<rt>まち</rt></ruby>", kanji: "町", reading: "まち",
        hanViet: "ĐINH", hanVietDetail: "町 ĐINH (khu phố, thị trấn)",
        pos: "Danh từ", vi: "Khu phố, thị trấn", note: "Cũng dùng để hỏi nơi đang sống: この町はどうですか。",
        exHtml: "この<ruby>町<rt>まち</rt></ruby>には<ruby>慣<rt>な</rt></ruby>れましたか。", exPlain: "この町には慣れましたか。", exVi: "Bạn đã quen với khu phố này chưa?"
      },
      {
        id: "v2", group: "g1", wordHtml: "<ruby>便利<rt>べんり</rt></ruby>", kanji: "便利", reading: "べんり",
        hanViet: "TIỆN LỢI", hanVietDetail: "便 TIỆN (thuận tiện) · 利 LỢI (có ích)",
        pos: "Tính từ な", vi: "Tiện lợi", note: "Nối thuận: 便利で. Nối ngược: 便利だけど.",
        exHtml: "<ruby>店<rt>みせ</rt></ruby>が<ruby>多<rt>おお</rt></ruby>くて、<ruby>便利<rt>べんり</rt></ruby>なところです。", exPlain: "店が多くて、便利なところです。", exVi: "Đây là nơi nhiều cửa hàng và tiện lợi."
      },
      {
        id: "v3", group: "g1", wordHtml: "<ruby>不便<rt>ふべん</rt></ruby>", kanji: "不便", reading: "ふべん",
        hanViet: "BẤT TIỆN", hanVietDetail: "不 BẤT (không) · 便 TIỆN (thuận tiện)",
        pos: "Tính từ な", vi: "Bất tiện", note: "Trái nghĩa với 便利. Nối ngược bắt buộc có だ: 不便だけど.",
        exHtml: "<ruby>場所<rt>ばしょ</rt></ruby>は<ruby>不便<rt>ふべん</rt></ruby>だけど、きれいですよ。", exPlain: "場所は不便だけど、きれいですよ。", exVi: "Địa điểm hơi bất tiện nhưng đẹp đấy."
      },
      {
        id: "v4", group: "g1", wordHtml: "<ruby>静<rt>しず</rt></ruby>か", kanji: "静か", reading: "しずか",
        hanViet: "TĨNH", hanVietDetail: "静 TĨNH (yên lặng, tĩnh mịch)",
        pos: "Tính từ な", vi: "Yên tĩnh", note: "Nối thuận: 静かで. Bổ nghĩa danh từ: 静かな町.",
        exHtml: "<ruby>緑<rt>みどり</rt></ruby>が<ruby>多<rt>おお</rt></ruby>くて、<ruby>静<rt>しず</rt></ruby>かでいいですね。", exPlain: "緑が多くて、静かでいいですね。", exVi: "Nhiều cây xanh và yên tĩnh, thích nhỉ."
      },
      {
        id: "v5", group: "g1", wordHtml: "にぎやか", kanji: "にぎやか", reading: "にぎやか",
        hanViet: "CHẨN (viết Hiragana)", hanVietDetail: "賑 CHẨN (đông vui, náo nhiệt) — thường viết Hiragana",
        pos: "Tính từ な", vi: "Náo nhiệt, đông vui", note: "Hay viết bằng Hiragana. Nối thuận: にぎやかで.",
        exHtml: "とてもにぎやかで、<ruby>便利<rt>べんり</rt></ruby>です。", exPlain: "とてもにぎやかで、便利です。", exVi: "Rất náo nhiệt và tiện lợi."
      },
      {
        id: "v6", group: "g1", wordHtml: "<ruby>有名<rt>ゆうめい</rt></ruby>", kanji: "有名", reading: "ゆうめい",
        hanViet: "HỮU DANH", hanVietDetail: "有 HỮU (có) · 名 DANH (tiếng tăm)",
        pos: "Tính từ な", vi: "Nổi tiếng", note: "Trường âm ゆう — đừng gõ ゆめい (nhầm với 夢).",
        exHtml: "この<ruby>食堂<rt>しょくどう</rt></ruby>は<ruby>有名<rt>ゆうめい</rt></ruby>です。", exPlain: "この食堂は有名です。", exVi: "Quán ăn này rất nổi tiếng."
      },
      {
        id: "v7", group: "g1", wordHtml: "<ruby>都会<rt>とかい</rt></ruby>", kanji: "都会", reading: "とかい",
        hanViet: "ĐÔ HỘI", hanVietDetail: "都 ĐÔ (đô thị) · 会 HỘI (tụ họp)",
        pos: "Danh từ", vi: "Thành phố lớn, đô thị", note: "Nối ngược là danh từ + だけど: 都会だけど.",
        exHtml: "<ruby>都会<rt>とかい</rt></ruby>だけど、<ruby>緑<rt>みどり</rt></ruby>が<ruby>多<rt>おお</rt></ruby>いですね。", exPlain: "都会だけど、緑が多いですね。", exVi: "Là thành phố lớn nhưng nhiều cây xanh nhỉ."
      },
      {
        id: "v8", group: "g1", wordHtml: "<ruby>田舎<rt>いなか</rt></ruby>", kanji: "田舎", reading: "いなか",
        hanViet: "ĐIỀN XÁ", hanVietDetail: "田 ĐIỀN (ruộng) · 舎 XÁ (nhà) — âm đặc biệt いなか!",
        pos: "Danh từ", vi: "Nông thôn, miền quê", note: "Bẫy Jukujikun: cả cụm đọc là いなか (KHÔNG đọc でんしゃ!).",
        exHtml: "ここは<ruby>田舎<rt>いなか</rt></ruby>で、のんびりしています。", exPlain: "ここは田舎で、のんびりしています。", exVi: "Ở đây là nông thôn, cuộc sống thong thả."
      },
      {
        id: "v9", group: "g1", wordHtml: "<ruby>住<rt>す</rt></ruby>みやすい", kanji: "住みやすい", reading: "すみやすい",
        hanViet: "TRÚ · DỊ", hanVietDetail: "住 TRÚ (cư trú, sống) + やすい (dễ làm ~)",
        pos: "Tính từ い", vi: "Dễ sống", note: "Mẫu V-ます(bỏ ます) + やすい. Trái nghĩa: 住みにくい.",
        exHtml: "<ruby>人<rt>ひと</rt></ruby>がやさしくて、<ruby>住<rt>す</rt></ruby>みやすいです。", exPlain: "人がやさしくて、住みやすいです。", exVi: "Con người thân thiện và nơi đây dễ sống."
      },

      // Nhóm 2: Cảnh Quan & Tính Chất
      {
        id: "v10", group: "g2", wordHtml: "<ruby>緑<rt>みどり</rt></ruby>", kanji: "緑", reading: "みどり",
        hanViet: "LỤC", hanVietDetail: "緑 LỤC (màu xanh lá, cây xanh)",
        pos: "Danh từ", vi: "Cây xanh, màu xanh lá", note: "Trong mô tả khu phố: 緑が多い / 緑が少ない.",
        exHtml: "でも、<ruby>緑<rt>みどり</rt></ruby>がちょっと<ruby>少<rt>すく</rt></ruby>ないですね。", exPlain: "でも、緑がちょっと少ないですね。", exVi: "Nhưng cây xanh hơi ít nhỉ."
      },
      {
        id: "v11", group: "g2", wordHtml: "<ruby>景色<rt>けしき</rt></ruby>", kanji: "景色", reading: "けしき",
        hanViet: "CẢNH SẮC", hanVietDetail: "景 CẢNH (quang cảnh) · 色 SẮC (màu sắc)",
        pos: "Danh từ", vi: "Phong cảnh", note: "Âm ngắn けしき (CẤM gõ trường âm けいしき = 形式 hình thức!).",
        exHtml: "それに、<ruby>景色<rt>けしき</rt></ruby>がきれいです。", exPlain: "それに、景色がきれいです。", exVi: "Hơn nữa, phong cảnh rất đẹp."
      },
      {
        id: "v12", group: "g2", wordHtml: "<ruby>多<rt>おお</rt></ruby>い", kanji: "多い", reading: "おおい",
        hanViet: "ĐA", hanVietDetail: "多 ĐA (nhiều)",
        pos: "Tính từ い", vi: "Nhiều", note: "KHÔNG đứng trực tiếp trước danh từ (trừ trường hợp đặc biệt): dùng Nが多い.",
        exHtml: "<ruby>日曜日<rt>にちようび</rt></ruby>は<ruby>人<rt>ひと</rt></ruby>が<ruby>多<rt>おお</rt></ruby>いかな。", exPlain: "日曜日は人が多いかな。", exVi: "Chủ nhật chắc sẽ đông người đấy."
      },
      {
        id: "v13", group: "g2", wordHtml: "<ruby>少<rt>すく</rt></ruby>ない", kanji: "少ない", reading: "すくない",
        hanViet: "THIỂU", hanVietDetail: "少 THIỂU (ít)",
        pos: "Tính từ い", vi: "Ít", note: "Phân biệt với 少し (すこし = một chút, phó từ).",
        exHtml: "バスが<ruby>少<rt>すく</rt></ruby>なくて、ちょっと<ruby>不便<rt>ふべん</rt></ruby>です。", exPlain: "バスが少なくて、ちょっと不便です。", exVi: "Xe buýt ít nên hơi bất tiện."
      },
      {
        id: "v14", group: "g2", wordHtml: "<ruby>遠<rt>とお</rt></ruby>い", kanji: "遠い", reading: "とおい",
        hanViet: "VIỄN", hanVietDetail: "遠 VIỄN (xa xôi)",
        pos: "Tính từ い", vi: "Xa", note: "Trường âm とお — KHÔNG viết とうい.",
        exHtml: "ここからちょっと<ruby>遠<rt>とお</rt></ruby>いけど、バスがあります。", exPlain: "ここからちょっと遠いけど、バスがあります。", exVi: "Từ đây hơi xa nhưng có xe buýt."
      },
      {
        id: "v15", group: "g2", wordHtml: "<ruby>近<rt>ちか</rt></ruby>く", kanji: "近く", reading: "ちかく",
        hanViet: "CẬN", hanVietDetail: "近 CẬN (gần)",
        pos: "Danh từ", vi: "Vùng gần, lân cận", note: "Dùng với の: 学校の近く (gần trường).",
        exHtml: "<ruby>公園<rt>こうえん</rt></ruby>の<ruby>近<rt>ちか</rt></ruby>くです。", exPlain: "公園の近くです。", exVi: "Ở gần công viên ạ."
      },
      {
        id: "v16", group: "g2", wordHtml: "<ruby>広<rt>ひろ</rt></ruby>い", kanji: "広い", reading: "ひろい",
        hanViet: "QUẢNG", hanVietDetail: "広 QUẢNG (rộng lớn)",
        pos: "Tính từ い", vi: "Rộng rãi", note: "Nối thuận: 広くておすすめです.",
        exHtml: "この<ruby>公園<rt>こうえん</rt></ruby>は<ruby>広<rt>ひろ</rt></ruby>くてきれいですね。", exPlain: "この公園は広くてきれいですね。", exVi: "Công viên này rộng và đẹp nhỉ."
      },
      {
        id: "v17", group: "g2", wordHtml: "<ruby>古<rt>ふる</rt></ruby>い", kanji: "古い", reading: "ふるい",
        hanViet: "CỔ", hanVietDetail: "古 CỔ (cũ, lâu đời)",
        pos: "Tính từ い", vi: "Cũ (đồ vật, tòa nhà)", note: "KHÔNG dùng cho người lớn tuổi (tuổi người dùng 年上 / 高齢).",
        exHtml: "<ruby>建物<rt>たてもの</rt></ruby>は<ruby>古<rt>ふる</rt></ruby>いけど、<ruby>安<rt>やす</rt></ruby>くていいわよ。", exPlain: "建物は古いけど、安くていいわよ。", exVi: "Tòa nhà cũ nhưng rẻ và ổn lắm."
      },
      {
        id: "v18", group: "g2", wordHtml: "<ruby>建物<rt>たてもの</rt></ruby>", kanji: "建物", reading: "たてもの",
        hanViet: "KIẾN VẬT", hanVietDetail: "建 KIẾN (xây dựng) · 物 VẬT (đồ vật)",
        pos: "Danh từ", vi: "Tòa nhà, công trình", note: "Âm Kun たてもの (KHÔNG đọc けんぶつ — けんぶつ là tham quan 見物!).",
        exHtml: "<ruby>駅<rt>えき</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>に<ruby>大<rt>おお</rt></ruby>きい<ruby>建物<rt>たてもの</rt></ruby>があります。", exPlain: "駅の前に大きい建物があります。", exVi: "Trước nhà ga có một tòa nhà lớn."
      },

      // Nhóm 3: Đường Xá & Mốc Giao Thông
      {
        id: "v19", group: "g3", wordHtml: "<ruby>道<rt>みち</rt></ruby>", kanji: "道", reading: "みち",
        hanViet: "ĐẠO", hanVietDetail: "道 ĐẠO (con đường)",
        pos: "Danh từ", vi: "Con đường", note: "Đi thẳng / băng qua đường dùng を: 道をまっすぐ行く / 道を渡る.",
        exHtml: "この<ruby>道<rt>みち</rt></ruby>をまっすぐ<ruby>行<rt>い</rt></ruby>ってください。", exPlain: "この道をまっすぐ行ってください。", exVi: "Xin hãy đi thẳng con đường này."
      },
      {
        id: "v20", group: "g3", wordHtml: "<ruby>信号<rt>しんごう</rt></ruby>", kanji: "信号", reading: "しんごう",
        hanViet: "TÍN HIỆU", hanVietDetail: "信 TÍN (tín hiệu) · 号 HIỆU (dấu hiệu)",
        pos: "Danh từ", vi: "Đèn giao thông", note: "Đèn xanh lá ở Nhật gọi là 青信号 (あおしんごう).",
        exHtml: "<ruby>次<rt>つぎ</rt></ruby>の<ruby>信号<rt>しんごう</rt></ruby>を<ruby>左<rt>ひだり</rt></ruby>に<ruby>曲<rt>ま</rt></ruby>がってください。", exPlain: "次の信号を左に曲がってください。", exVi: "Hãy rẽ trái ở đèn giao thông tiếp theo."
      },
      {
        id: "v21", group: "g3", wordHtml: "<ruby>交差点<rt>こうさてん</rt></ruby>", kanji: "交差点", reading: "こうさてん",
        hanViet: "GIAO SAI ĐIỂM", hanVietDetail: "交 GIAO (giao nhau) · 差 SAI (đan chéo) · 点 ĐIỂM (điểm)",
        pos: "Danh từ", vi: "Ngã tư, giao lộ", note: "Trường âm こう ở đầu — dễ gõ nhầm thành こさてん.",
        exHtml: "あの<ruby>交差点<rt>こうさてん</rt></ruby>を<ruby>右<rt>みぎ</rt></ruby>に<ruby>曲<rt>ま</rt></ruby>がります。", exPlain: "あの交差点を右に曲がります。", exVi: "Rẽ phải ở giao lộ kia."
      },
      {
        id: "v22", group: "g3", wordHtml: "<ruby>横断歩道<rt>おうだんほどう</rt></ruby>", kanji: "横断歩道", reading: "おうだんほどう",
        hanViet: "HOÀNH ĐOẠN BỘ ĐẠO", hanVietDetail: "横 HOÀNH (ngang) · 断 ĐOẠN (cắt qua) · 歩 BỘ (đi bộ) · 道 ĐẠO (đường)",
        pos: "Danh từ", vi: "Vạch sang đường", note: "Có 2 trường âm: おう và どう.",
        exHtml: "<ruby>横断歩道<rt>おうだんほどう</rt></ruby>を<ruby>渡<rt>わた</rt></ruby>ってください。", exPlain: "横断歩道を渡ってください。", exVi: "Hãy băng qua vạch sang đường."
      },
      {
        id: "v23", group: "g3", wordHtml: "<ruby>角<rt>かど</rt></ruby>", kanji: "角", reading: "かど",
        hanViet: "GIÁC", hanVietDetail: "角 GIÁC (góc đường)",
        pos: "Danh từ", vi: "Góc đường", note: "Góc đường dùng を: 角を右に曲がる (KHÔNG dùng 角に曲がる!).",
        exHtml: "その<ruby>角<rt>かど</rt></ruby>を<ruby>右<rt>みぎ</rt></ruby>に<ruby>入<rt>はい</rt></ruby>ってください。", exPlain: "その角を右に入ってください。", exVi: "Hãy rẽ phải vào góc đường đó."
      },
      {
        id: "v24", group: "g3", wordHtml: "<ruby>橋<rt>はし</rt></ruby>", kanji: "橋", reading: "はし",
        hanViet: "KIỀU", hanVietDetail: "橋 KIỀU (cây cầu)",
        pos: "Danh từ", vi: "Cây cầu", note: "Đồng âm khác trọng âm với 箸 (đũa). Đi qua cầu: 橋を渡る.",
        exHtml: "<ruby>橋<rt>はし</rt></ruby>を<ruby>渡<rt>わた</rt></ruby>って、すぐ<ruby>右<rt>みぎ</rt></ruby>です。", exPlain: "橋を渡って、すぐ右です。", exVi: "Băng qua cầu rồi rẽ phải ngay là tới."
      },
      {
        id: "v25", group: "g3", wordHtml: "バス<ruby>停<rt>てい</rt></ruby>", kanji: "バス停", reading: "ばすてい",
        hanViet: "ĐÌNH", hanVietDetail: "停 ĐÌNH (dừng đỗ — trạm xe buýt)",
        pos: "Danh từ", vi: "Trạm xe buýt", note: "Viết tắt của バス停留所.",
        exHtml: "すみません。バス<ruby>停<rt>てい</rt></ruby>はどこですか。", exPlain: "すみません。バス停はどこですか。", exVi: "Xin lỗi, trạm xe buýt ở đâu ạ?"
      },
      {
        id: "v26", group: "g3", wordHtml: "<ruby>北口<rt>きたぐち</rt></ruby>", kanji: "北口", reading: "きたぐち",
        hanViet: "BẮC KHẨU", hanVietDetail: "北 BẮC (phía bắc) · 口 KHẨU (cửa, lối ra)",
        pos: "Danh từ", vi: "Cửa Bắc (nhà ga)", note: "Biến âm ぐち (rendaku): 東口 ひがしぐち / 南口 みなみぐち / 西口 にしぐち.",
        exHtml: "<ruby>今<rt>いま</rt></ruby>、さくら<ruby>駅<rt>えき</rt></ruby>の<ruby>北口<rt>きたぐち</rt></ruby>にいます。", exPlain: "今、さくら駅の北口にいます。", exVi: "Bây giờ tôi đang ở cửa Bắc ga Sakura."
      },
      {
        id: "v27", group: "g3", wordHtml: "<ruby>隣<rt>となり</rt></ruby>", kanji: "隣", reading: "となり",
        hanViet: "LÂN", hanVietDetail: "隣 LÂN (bên cạnh, liền kề)",
        pos: "Danh từ", vi: "Bên cạnh (liền kề)", note: "Chỉ nhà/vật sát bên cùng loại; 近く = gần chung chung.",
        exHtml: "<ruby>黒<rt>くろ</rt></ruby>いビルの<ruby>隣<rt>となり</rt></ruby>です。", exPlain: "黒いビルの隣です。", exVi: "Ở ngay sát tòa nhà màu đen ạ."
      },

      // Nhóm 4: Động Từ Chỉ Đường & Địa Điểm
      {
        id: "v28", group: "g4", wordHtml: "<ruby>曲<rt>ま</rt></ruby>がる", kanji: "曲がる", reading: "まがる",
        hanViet: "KHÚC", hanVietDetail: "曲 KHÚC (uốn cong, rẽ)",
        pos: "Động từ Nhóm 1", vi: "Rẽ, quẹo", note: "Thể て: 曲がって. [mốc]を [hướng]に曲がる.",
        exHtml: "2つ<ruby>目<rt>め</rt></ruby>の<ruby>信号<rt>しんごう</rt></ruby>を<ruby>左<rt>ひだり</rt></ruby>に<ruby>曲<rt>ま</rt></ruby>がってください。", exPlain: "2つ目の信号を左に曲がってください。", exVi: "Hãy rẽ trái ở đèn giao thông thứ 2."
      },
      {
        id: "v29", group: "g4", wordHtml: "<ruby>渡<rt>わた</rt></ruby>る", kanji: "渡る", reading: "わたる",
        hanViet: "ĐỘ", hanVietDetail: "渡 ĐỘ (băng qua, vượt sang)",
        pos: "Động từ Nhóm 1", vi: "Băng qua (đường, cầu)", note: "Thể て: 渡って. Dùng を (KHÔNG dùng に): 道を渡る / 橋を渡る.",
        exHtml: "<ruby>駅<rt>えき</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>の<ruby>道<rt>みち</rt></ruby>を<ruby>渡<rt>わた</rt></ruby>ってください。", exPlain: "駅の前の道を渡ってください。", exVi: "Hãy băng qua con đường trước nhà ga."
      },
      {
        id: "v30", group: "g4", wordHtml: "<ruby>送<rt>おく</rt></ruby>る", kanji: "送る", reading: "おくる",
        hanViet: "TỐNG", hanVietDetail: "送 TỐNG (gửi, tiễn, đưa về)",
        pos: "Động từ Nhóm 1", vi: "Đưa về, gửi (mail/file)", note: "Thể て: 送って. Dùng cả khi chở người về lẫn gửi mail IT (メールを送る).",
        exHtml: "<ruby>車<rt>くるま</rt></ruby>で<ruby>家<rt>いえ</rt></ruby>まで<ruby>送<rt>おく</rt></ruby>りますよ。", exPlain: "車で家まで送りますよ。", exVi: "Tôi chở bạn về tận nhà bằng ô tô nhé."
      },
      {
        id: "v31", group: "g4", wordHtml: "<ruby>見<rt>み</rt></ruby>える", kanji: "見える", reading: "みえる",
        hanViet: "KIẾN", hanVietDetail: "見 KIẾN (nhìn thấy tự nhiên)",
        pos: "Động từ Nhóm 2", vi: "Nhìn thấy (tự đập vào mắt)", note: "Đi với が: 黒いビルが見える (khác 見ることができる = chủ động xem được).",
        exHtml: "そうすると、<ruby>黒<rt>くろ</rt></ruby>いビルが<ruby>見<rt>み</rt></ruby>えます。", exPlain: "そうすると、黒いビルが見えます。", exVi: "Đi như vậy thì sẽ thấy tòa nhà màu đen."
      },
      {
        id: "v32", group: "g4", wordHtml: "<ruby>右<rt>みぎ</rt></ruby>", kanji: "右", reading: "みぎ",
        hanViet: "HỮU", hanVietDetail: "右 HỮU (bên phải)",
        pos: "Danh từ", vi: "Bên phải", note: "Chỉ hướng rẽ dùng に: 右に曲がる.",
        exHtml: "<ruby>次<rt>つぎ</rt></ruby>の<ruby>角<rt>かど</rt></ruby>を<ruby>右<rt>みぎ</rt></ruby>ですね。", exPlain: "次の角を右ですね。", exVi: "Rẽ phải ở góc tiếp theo đúng không ạ?"
      },
      {
        id: "v33", group: "g4", wordHtml: "<ruby>左<rt>ひだり</rt></ruby>", kanji: "左", reading: "ひだり",
        hanViet: "TẢ", hanVietDetail: "左 TẢ (bên trái)",
        pos: "Danh từ", vi: "Bên trái", note: "Đọc ひだり — đừng nhầm với みぎ khi nghe nhanh!",
        exHtml: "<ruby>信号<rt>しんごう</rt></ruby>を<ruby>左<rt>ひだり</rt></ruby>に<ruby>曲<rt>ま</rt></ruby>がってください。", exPlain: "信号を左に曲がってください。", exVi: "Hãy rẽ trái ở đèn giao thông."
      },
      {
        id: "v34", group: "g4", wordHtml: "<ruby>二<rt>ふた</rt></ruby>つ<ruby>目<rt>め</rt></ruby>", kanji: "二つ目", reading: "ふたつめ",
        hanViet: "NHỊ · MỤC", hanVietDetail: "二 NHỊ (hai) · 目 MỤC (thứ tự thứ ~)",
        pos: "Danh từ", vi: "Cái thứ hai", note: "1つ目 = ひとつめ, 2つ目 = ふたつめ, 3つ目 = みっつめ (xúc âm!).",
        exHtml: "1つ<ruby>目<rt>め</rt></ruby>じゃなくて、2つ<ruby>目<rt>め</rt></ruby>です。", exPlain: "1つ目じゃなくて、2つ目です。", exVi: "Không phải cái thứ nhất mà là cái thứ hai."
      },
      {
        id: "v35", group: "g4", wordHtml: "<ruby>郵便局<rt>ゆうびんきょく</rt></ruby>", kanji: "郵便局", reading: "ゆうびんきょく",
        hanViet: "BƯU TIỆN CỤC", hanVietDetail: "郵 BƯU (bưu chính) · 便 TIỆN (thư tín) · 局 CỤC (cơ quan)",
        pos: "Danh từ", vi: "Bưu điện", note: "Trường âm ゆう ở đầu + âm ghép きょく.",
        exHtml: "<ruby>郵便局<rt>ゆうびんきょく</rt></ruby>はどう<ruby>行<rt>い</rt></ruby>ったらいいですか。", exPlain: "郵便局はどう行ったらいいですか。", exVi: "Đi đến bưu điện thì đi như thế nào ạ?"
      },
      {
        id: "v36", group: "g4", wordHtml: "<ruby>銀行<rt>ぎんこう</rt></ruby>", kanji: "銀行", reading: "ぎんこう",
        hanViet: "NGÂN HÀNG", hanVietDetail: "銀 NGÂN (bạc, tiền) · 行 HÀNG (nhà băng)",
        pos: "Danh từ", vi: "Ngân hàng", note: "Trường âm こう ở cuối — nhớ gõ ぎんこう.",
        exHtml: "<ruby>銀行<rt>ぎんこう</rt></ruby>とコンビニの<ruby>間<rt>あいだ</rt></ruby>です。", exPlain: "銀行とコンビニの間です。", exVi: "Nằm ở giữa ngân hàng và cửa hàng tiện lợi."
      },

      // Nhóm 5: Công Sở IT & Vá Lỗi Ngày 02
      {
        id: "v37", group: "g5", wordHtml: "<ruby>神社<rt>じんじゃ</rt></ruby>", kanji: "神社", reading: "じんじゃ",
        hanViet: "THẦN XÃ", hanVietDetail: "神 THẦN (thần linh) · 社 XÃ (miếu, đền)",
        pos: "Danh từ", vi: "Đền Thần đạo", note: "Có cổng đỏ torii. Âm ghép biến âm じゃ (KHÔNG đọc しんしゃ).",
        exHtml: "<ruby>神社<rt>じんじゃ</rt></ruby>の<ruby>隣<rt>となり</rt></ruby>にお<ruby>寺<rt>てら</rt></ruby>があります。", exPlain: "神社の隣にお寺があります。", exVi: "Bên cạnh đền có một ngôi chùa."
      },
      {
        id: "v38", group: "g5", wordHtml: "お<ruby>寺<rt>てら</rt></ruby>", kanji: "お寺", reading: "おてら",
        hanViet: "TỰ", hanVietDetail: "寺 TỰ (chùa Phật giáo)",
        pos: "Danh từ", vi: "Chùa (Phật giáo)", note: "Phân biệt với 神社 (đền Thần đạo).",
        exHtml: "<ruby>日本<rt>にほん</rt></ruby>には<ruby>古<rt>ふる</rt></ruby>いお<ruby>寺<rt>てら</rt></ruby>が<ruby>多<rt>おお</rt></ruby>いです。", exPlain: "日本には古いお寺が多いです。", exVi: "Ở Nhật có nhiều ngôi chùa cổ."
      },
      {
        id: "v39", group: "g5", wordHtml: "<ruby>駐車場<rt>ちゅうしゃじょう</rt></ruby>", kanji: "駐車場", reading: "ちゅうしゃじょう",
        hanViet: "TRÚ XA TRƯỜNG", hanVietDetail: "駐 TRÚ (đỗ) · 車 XA (xe) · 場 TRƯỜNG (bãi)",
        pos: "Danh từ", vi: "Bãi đỗ xe", note: "2 trường âm: ちゅう và じょう.",
        exHtml: "ビルの<ruby>裏<rt>うら</rt></ruby>に<ruby>駐車場<rt>ちゅうしゃじょう</rt></ruby>があります。", exPlain: "ビルの裏に駐車場があります。", exVi: "Có bãi đỗ xe ở phía sau tòa nhà."
      },
      {
        id: "v40", group: "g5", wordHtml: "<ruby>開発環境<rt>かいはつかんきょう</rt></ruby>", kanji: "開発環境", reading: "かいはつかんきょう",
        hanViet: "KHAI PHÁT HOÀN CẢNH", hanVietDetail: "開 KHAI (mở) · 発 PHÁT (phát triển) · 環 HOÀN (vòng quanh) · 境 CẢNH (môi trường)",
        pos: "Danh từ IT", vi: "Môi trường phát triển (Dev env)", note: "Thay vì nói mơ hồ 'ITについて', dùng từ cụ thể như 開発環境について.",
        exHtml: "<ruby>開発環境<rt>かいはつかんきょう</rt></ruby>について、<ruby>質問<rt>しつもん</rt></ruby>してもよろしいでしょうか。", exPlain: "開発環境について、質問してもよろしいでしょうか。", exVi: "Em xin phép hỏi về môi trường phát triển được không ạ?"
      },
      {
        id: "v41", group: "g5", wordHtml: "<ruby>実装<rt>じっそう</rt></ruby>", kanji: "実装", reading: "じっそう",
        hanViet: "THỰC TRANG", hanVietDetail: "実 THỰC (thực tế) · 装 TRANG (lắp đặt, triển khai)",
        pos: "Danh từ IT", vi: "Triển khai code / implement", note: "Có xúc âm っ + trường âm そう. Hay dùng: 機能を実装する.",
        exHtml: "ログイン<ruby>機能<rt>きのう</rt></ruby>の<ruby>実装<rt>じっそう</rt></ruby>が<ruby>終<rt>お</rt></ruby>わりました。", exPlain: "ログイン機能の実装が終わりました。", exVi: "Tôi đã code xong tính năng đăng nhập."
      },
      {
        id: "v42", group: "g5", wordHtml: "ログイン", kanji: "ログイン", reading: "ろぐいん",
        hanViet: "", hanVietDetail: "",
        pos: "Danh từ IT", vi: "Đăng nhập (Login)", note: "Vá lỗi Ngày 02: gõ nhầm ロギング (logging) là đổi hẳn nghĩa tính năng!",
        exHtml: "ロギングじゃなくて、ログイン<ruby>機能<rt>きのう</rt></ruby>です。", exPlain: "ロギングじゃなくて、ログイン機能です。", exVi: "Không phải tính năng ghi log mà là tính năng đăng nhập."
      },
      {
        id: "v43", group: "g5", wordHtml: "デプロイ", kanji: "デプロイ", reading: "でぷろい",
        hanViet: "", hanVietDetail: "",
        pos: "Danh từ IT", vi: "Deploy / đưa lên server", note: "Báo cáo IT: 本番環境にデプロイしました.",
        exHtml: "このアプリはすぐデプロイすることができます。", exPlain: "このアプリはすぐデプロイすることができます。", exVi: "App này có thể deploy ngay được."
      },
      {
        id: "v44", group: "g5", wordHtml: "<ruby>画面<rt>がめん</rt></ruby>", kanji: "画面", reading: "がめん",
        hanViet: "HỌA DIỆN", hanVietDetail: "画 HỌA (hình vẽ) · 面 DIỆN (bề mặt)",
        pos: "Danh từ IT", vi: "Màn hình (UI / screen)", note: "ログイン画面 = màn hình đăng nhập; 管理画面 = trang quản trị.",
        exHtml: "ログイン<ruby>画面<rt>がめん</rt></ruby>を<ruby>修正<rt>しゅうせい</rt></ruby>しました。", exPlain: "ログイン画面を修正しました。", exVi: "Tôi đã sửa xong màn hình đăng nhập."
      },
      {
        id: "v45", group: "g5", wordHtml: "<ruby>原因<rt>げんいん</rt></ruby>", kanji: "原因", reading: "げんいん",
        hanViet: "NGUYÊN NHÂN", hanVietDetail: "原 NGUYÊN (gốc) · 因 NHÂN (nguyên do)",
        pos: "Danh từ IT", vi: "Nguyên nhân (lỗi / sự cố)", note: "Dùng khi debug: バグの原因を調べています (đang tìm nguyên nhân bug).",
        exHtml: "エラーの<ruby>原因<rt>げんいん</rt></ruby>を<ruby>調<rt>しら</rt></ruby>べているんですが……。", exPlain: "エラーの原因を調べているんですが……。", exVi: "Em đang tìm nguyên nhân lỗi thì..."
      }
    ],

    meaningRecallQuiz: [
      { id: "mq1", viPrompt: "Khu phố, thị trấn", posHint: "Danh từ", contextClue: "この [ ___ ] には慣れましたか。", accepted: ["まち", "町"], hanViet: "ĐINH", display: "<ruby>町<rt>まち</rt></ruby> (まち)", reading: "まち" },
      { id: "mq2", viPrompt: "Tiện lợi", posHint: "Tính từ な", contextClue: "店が多くて、[ ___ ] です。", accepted: ["べんり", "便利"], hanViet: "TIỆN LỢI", display: "<ruby>便利<rt>べんり</rt></ruby> (べんり)", reading: "べんり" },
      { id: "mq3", viPrompt: "Bất tiện", posHint: "Tính từ な", contextClue: "場所は [ ___ ] だけど、きれいです。", accepted: ["ふべん", "不便"], hanViet: "BẤT TIỆN", display: "<ruby>不便<rt>ふべん</rt></ruby> (ふべん)", reading: "ふべん" },
      { id: "mq4", viPrompt: "Yên tĩnh", posHint: "Tính từ な", contextClue: "緑が多くて、[ ___ ] でいいですね。", accepted: ["しずか", "静か"], hanViet: "TĨNH", display: "<ruby>静<rt>しず</rt></ruby>か (しずか)", reading: "しずか" },
      { id: "mq5", viPrompt: "Náo nhiệt, đông vui", posHint: "Tính từ な", contextClue: "とても [ ___ ] で、便利です。", accepted: ["にぎやか"], hanViet: "CHẨN (viết Hiragana)", display: "にぎやか", reading: "にぎやか" },
      { id: "mq6", viPrompt: "Nổi tiếng", posHint: "Tính từ な", contextClue: "この食堂は [ ___ ] です。", accepted: ["ゆうめい", "有名"], hanViet: "HỮU DANH", display: "<ruby>有名<rt>ゆうめい</rt></ruby> (ゆうめい)", reading: "ゆうめい" },
      { id: "mq7", viPrompt: "Thành phố lớn, đô thị", posHint: "Danh từ", contextClue: "[ ___ ] だけど、緑が多いですね。", accepted: ["とかい", "都会"], hanViet: "ĐÔ HỘI", display: "<ruby>都会<rt>とかい</rt></ruby> (とかい)", reading: "とかい" },
      { id: "mq8", viPrompt: "Nông thôn, miền quê", posHint: "Danh từ", contextClue: "ここは [ ___ ] で、のんびりしています。", accepted: ["いなか", "田舎"], hanViet: "ĐIỀN XÁ", display: "<ruby>田舎<rt>いなか</rt></ruby> (いなか)", reading: "いなか" },
      { id: "mq9", viPrompt: "Dễ sống", posHint: "Tính từ い", contextClue: "人がやさしくて、[ ___ ] です。", accepted: ["すみやすい", "住みやすい"], hanViet: "TRÚ · DỊ", display: "<ruby>住<rt>す</rt></ruby>みやすい (すみやすい)", reading: "すみやすい" },
      { id: "mq10", viPrompt: "Phong cảnh", posHint: "Danh từ", contextClue: "それに、[ ___ ] がきれいです。", accepted: ["けしき", "景色"], hanViet: "CẢNH SẮC", display: "<ruby>景色<rt>けしき</rt></ruby> (けしき)", reading: "けしき" },
      { id: "mq11", viPrompt: "Cây xanh", posHint: "Danh từ", contextClue: "[ ___ ] がちょっと少ないですね。", accepted: ["みどり", "緑"], hanViet: "LỤC", display: "<ruby>緑<rt>みどり</rt></ruby> (みどり)", reading: "みどり" },
      { id: "mq12", viPrompt: "Tòa nhà", posHint: "Danh từ", contextClue: "[ ___ ] は古いけど、安くていいです。", accepted: ["たてもの", "建物"], hanViet: "KIẾN VẬT", display: "<ruby>建物<rt>たてもの</rt></ruby> (たてもの)", reading: "たてもの" },
      { id: "mq13", viPrompt: "Đèn giao thông", posHint: "Danh từ", contextClue: "次の [ ___ ] を左に曲がってください。", accepted: ["しんごう", "信号"], hanViet: "TÍN HIỆU", display: "<ruby>信号<rt>しんごう</rt></ruby> (しんごう)", reading: "しんごう" },
      { id: "mq14", viPrompt: "Ngã tư, giao lộ", posHint: "Danh từ", contextClue: "あの [ ___ ] を右に曲がります。", accepted: ["こうさてん", "交差点"], hanViet: "GIAO SAI ĐIỂM", display: "<ruby>交差点<rt>こうさてん</rt></ruby> (こうさてん)", reading: "こうさてん" },
      { id: "mq15", viPrompt: "Vạch sang đường", posHint: "Danh từ", contextClue: "[ ___ ] を渡ってください。", accepted: ["おうだんほどう", "横断歩道"], hanViet: "HOÀNH ĐOẠN BỘ ĐẠO", display: "<ruby>横断歩道<rt>おうだんほどう</rt></ruby>", reading: "おうだんほどう" },
      { id: "mq16", viPrompt: "Góc đường", posHint: "Danh từ", contextClue: "その [ ___ ] を右に入ってください。", accepted: ["かど", "角"], hanViet: "GIÁC", display: "<ruby>角<rt>かど</rt></ruby> (かど)", reading: "かど" },
      { id: "mq17", viPrompt: "Cây cầu", posHint: "Danh từ", contextClue: "[ ___ ] を渡って、すぐ右です。", accepted: ["はし", "橋"], hanViet: "KIỀU", display: "<ruby>橋<rt>はし</rt></ruby> (はし)", reading: "はし" },
      { id: "mq18", viPrompt: "Rẽ, quẹo (thể từ điển)", posHint: "Động từ Nhóm 1", contextClue: "信号を左に [ ___ ]。", accepted: ["まがる", "曲がる"], hanViet: "KHÚC", display: "<ruby>曲<rt>ま</rt></ruby>がる (まがる)", reading: "まがる" },
      { id: "mq19", viPrompt: "Băng qua (thể từ điển)", posHint: "Động từ Nhóm 1", contextClue: "道を [ ___ ]。", accepted: ["わたる", "渡る"], hanViet: "ĐỘ", display: "<ruby>渡<rt>わた</rt></ruby>る (わたる)", reading: "わたる" },
      { id: "mq20", viPrompt: "Bên cạnh (liền kề)", posHint: "Danh từ", contextClue: "黒いビルの [ ___ ] です。", accepted: ["となり", "隣"], hanViet: "LÂN", display: "<ruby>隣<rt>となり</rt></ruby> (となり)", reading: "となり" },
      { id: "mq21", viPrompt: "Bưu điện", posHint: "Danh từ", contextClue: "[ ___ ] はどう行ったらいいですか。", accepted: ["ゆうびんきょく", "郵便局"], hanViet: "BƯU TIỆN CỤC", display: "<ruby>郵便局<rt>ゆうびんきょく</rt></ruby>", reading: "ゆうびんきょく" },
      { id: "mq22", viPrompt: "Ngân hàng", posHint: "Danh từ", contextClue: "[ ___ ] とコンビニの間です。", accepted: ["ぎんこう", "銀行"], hanViet: "NGÂN HÀNG", display: "<ruby>銀行<rt>ぎんこう</rt></ruby> (ぎんこう)", reading: "ぎんこう" },
      { id: "mq23", viPrompt: "Môi trường phát triển (Dev env)", posHint: "Danh từ IT", contextClue: "[ ___ ] について質問してもよろしいでしょうか。", accepted: ["かいはつかんきょう", "開発環境"], hanViet: "KHAI PHÁT HOÀN CẢNH", display: "<ruby>開発環境<rt>かいはつかんきょう</rt></ruby>", reading: "かいはつかんきょう" },
      { id: "mq24", viPrompt: "Triển khai code / implement", posHint: "Danh từ IT", contextClue: "ログイン機能の [ ___ ] が終わりました。", accepted: ["じっそう", "実装"], hanViet: "THỰC TRANG", display: "<ruby>実装<rt>じっそう</rt></ruby> (じっそう)", reading: "じっそう" },
      { id: "mq25", viPrompt: "Nguyên nhân (lỗi / bug)", posHint: "Danh từ IT", contextClue: "エラーの [ ___ ] を調べています。", accepted: ["げんいん", "原因"], hanViet: "NGUYÊN NHÂN", display: "<ruby>原因<rt>げんいん</rt></ruby> (げんいん)", reading: "げんいん" }
    ],

    counterStations: [
      {
        id: "st_town_l5",
        title: "Trạm A · Tính Từ Khu Phố (Băng Gốc Bài 5)",
        desc: "Nghe băng gốc Irodori SC1 Bài 5. Chú ý 3 bẫy âm đọc: 田舎 / 景色 / 都会.",
        audioFile: "Y_[05-01]_kotoba1.mp3",
        items: [
          { jp: "便利 / 不便", reading: "べんり / ふべん", vi: "Tiện lợi / Bất tiện", trap: false },
          { jp: "静か / にぎやか", reading: "しずか / にぎやか", vi: "Yên tĩnh / Náo nhiệt", trap: false },
          { jp: "田舎", reading: "いなか", vi: "Nông thôn (bẫy Jukujikun!)", trap: true },
          { jp: "都会", reading: "とかい", vi: "Thành phố lớn", trap: true },
          { jp: "景色", reading: "けしき", vi: "Phong cảnh (KHÔNG けいしき!)", trap: true }
        ]
      },
      {
        id: "st_road_l6",
        title: "Trạm B · Mốc Đường & Thứ Tự Ngã Rẽ (Băng Gốc Bài 6)",
        desc: "Nghe 2 đoạn băng Bài 6. Thuộc cứng cách đếm góc đường 1つ目・2つ目・3つ目.",
        audioFile: "Y_[06-01]_kotoba1-1.mp3",
        secondaryAudioFile: "Y_[06-03]_kotoba2-1.mp3",
        items: [
          { jp: "信号 / 交差点", reading: "しんごう / こうさてん", vi: "Đèn GT / Ngã tư", trap: false },
          { jp: "横断歩道", reading: "おうだんほどう", vi: "Vạch sang đường", trap: true },
          { jp: "1つ目", reading: "ひとつめ", vi: "Cái thứ nhất", trap: true },
          { jp: "2つ目", reading: "ふたつめ", vi: "Cái thứ hai", trap: true },
          { jp: "3つ目", reading: "みっつめ", vi: "Cái thứ ba (có xúc âm っ!)", trap: true }
        ]
      },
      {
        id: "st_places_l6",
        title: "Trạm C · Tòa Nhà & Địa Điểm (Băng Gốc Bài 6)",
        desc: "Nghe băng gốc Bài 6 để phản xạ nhanh khi hỏi đường.",
        audioFile: "Y_[06-10]_kotoba1.mp3",
        items: [
          { jp: "郵便局", reading: "ゆうびんきょく", vi: "Bưu điện (trường âm ゆう)", trap: true },
          { jp: "銀行", reading: "ぎんこう", vi: "Ngân hàng (trường âm こう)", trap: false },
          { jp: "神社", reading: "じんじゃ", vi: "Đền Thần đạo (biến âm じゃ)", trap: true },
          { jp: "お寺", reading: "おてら", vi: "Chùa Phật giáo", trap: false },
          { jp: "駐車場", reading: "ちゅうしゃじょう", vi: "Bãi đỗ xe", trap: true }
        ]
      },
      {
        id: "st_it_day3",
        title: "Trạm D · Cặp Dễ Nhầm IT & Số Đếm (Vá Lỗi Ngày 02)",
        desc: "Bấm nghe & đọc to từng cặp — cấm nhầm ログイン với ロギング hay đọc sai 4人.",
        audioFile: null,
        items: [
          { jp: "ログイン", reading: "ろぐいん", vi: "Login (đăng nhập)", trap: true },
          { jp: "ロギング", reading: "ろぎんぐ", vi: "Logging (ghi log hệ thống)", trap: true },
          { jp: "開発環境", reading: "かいはつかんきょう", vi: "Môi trường phát triển", trap: false },
          { jp: "実装", reading: "じっそう", vi: "Triển khai code", trap: true },
          { jp: "4人", reading: "よにん", vi: "4 người (KHÔNG よんにん!)", trap: true },
          { jp: "20分", reading: "にじゅっぷん", vi: "20 phút (xuất hiện ở 05-12)", trap: true }
        ]
      }
    ],

    readingQuiz: [
      { id: "rq1", prompt: "町", hint: "Khu phố", hanViet: "ĐINH", answer: "まち", explain: "町 = まち." },
      { id: "rq2", prompt: "便利", hint: "Tiện lợi", hanViet: "TIỆN LỢI", answer: "べんり", explain: "便利 = べんり." },
      { id: "rq3", prompt: "不便", hint: "Bất tiện", hanViet: "BẤT TIỆN", answer: "ふべん", explain: "不便 = ふべん." },
      { id: "rq4", prompt: "静か", hint: "Yên tĩnh", hanViet: "TĨNH", answer: "しずか", explain: "静か = しずか." },
      { id: "rq5", prompt: "有名", hint: "Nổi tiếng", hanViet: "HỮU DANH", answer: "ゆうめい", explain: "Có trường âm ゆう → ゆうめい." },
      { id: "rq6", prompt: "都会", hint: "Thành phố lớn", hanViet: "ĐÔ HỘI", answer: "とかい", explain: "都会 = とかい." },
      { id: "rq7", prompt: "田舎", hint: "Nông thôn", hanViet: "ĐIỀN XÁ", answer: "いなか", explain: "Âm đọc đặc biệt: 田舎 = いなか." },
      { id: "rq8", prompt: "住みやすい", hint: "Dễ sống", hanViet: "TRÚ · DỊ", answer: "すみやすい", explain: "住みやすい = すみやすい." },
      { id: "rq9", prompt: "緑", hint: "Cây xanh", hanViet: "LỤC", answer: "みどり", explain: "緑 = みどり." },
      { id: "rq10", prompt: "景色", hint: "Phong cảnh", hanViet: "CẢNH SẮC", answer: "けしき", explain: "Âm ngắn けしき (KHÔNG có trường âm けい)." },
      { id: "rq11", prompt: "多い", hint: "Nhiều", hanViet: "ĐA", answer: "おおい", explain: "多い = おおい (2 chữ お)." },
      { id: "rq12", prompt: "少ない", hint: "Ít", hanViet: "THIỂU", answer: "すくない", explain: "少ない = すくない." },
      { id: "rq13", prompt: "遠い", hint: "Xa", hanViet: "VIỄN", answer: "とおい", explain: "遠い = とおい (KHÔNG phải とうい)." },
      { id: "rq14", prompt: "近く", hint: "Gần", hanViet: "CẬN", answer: "ちかく", explain: "近く = ちかく." },
      { id: "rq15", prompt: "広い", hint: "Rộng rãi", hanViet: "QUẢNG", answer: "ひろい", explain: "広い = ひろい." },
      { id: "rq16", prompt: "古い", hint: "Cũ", hanViet: "CỔ", answer: "ふるい", explain: "古い = ふるい." },
      { id: "rq17", prompt: "建物", hint: "Tòa nhà", hanViet: "KIẾN VẬT", answer: "たてもの", explain: "建物 = たてもの." },
      { id: "rq18", prompt: "食堂", hint: "Nhà ăn", hanViet: "THỰC ĐƯỜNG", answer: "しょくどう", explain: "食堂 = しょくどう." },
      { id: "rq19", prompt: "道", hint: "Con đường", hanViet: "ĐẠO", answer: "みち", explain: "道 = みち." },
      { id: "rq20", prompt: "信号", hint: "Đèn giao thông", hanViet: "TÍN HIỆU", answer: "しんごう", explain: "信号 = しんごう." },
      { id: "rq21", prompt: "交差点", hint: "Ngã tư", hanViet: "GIAO SAI ĐIỂM", answer: "こうさてん", explain: "Có trường âm こう → こうさてん." },
      { id: "rq22", prompt: "横断歩道", hint: "Vạch sang đường", hanViet: "HOÀNH ĐOẠN BỘ ĐẠO", answer: "おうだんほどう", explain: "横断歩道 = おうだんほどう." },
      { id: "rq23", prompt: "角", hint: "Góc đường", hanViet: "GIÁC", answer: "かど", explain: "角 = かど." },
      { id: "rq24", prompt: "橋", hint: "Cây cầu", hanViet: "KIỀU", answer: "はし", explain: "橋 = はし." },
      { id: "rq25", prompt: "北口", hint: "Cửa Bắc", hanViet: "BẮC KHẨU", answer: "きたぐち", explain: "Biến âm ぐち → きたぐち." },
      { id: "rq26", prompt: "隣", hint: "Bên cạnh", hanViet: "LÂN", answer: "となり", explain: "隣 = となり." },
      { id: "rq27", prompt: "曲がる", hint: "Rẽ, quẹo", hanViet: "KHÚC", answer: "まがる", explain: "曲がる = まがる." },
      { id: "rq28", prompt: "渡る", hint: "Băng qua", hanViet: "ĐỘ", answer: "わたる", explain: "渡る = わたる." },
      { id: "rq29", prompt: "1つ目", hint: "Cái thứ nhất", hanViet: "NHẤT MỤC", answer: "ひとつめ", explain: "1つ目 = ひとつめ." },
      { id: "rq30", prompt: "2つ目", hint: "Cái thứ hai", hanViet: "NHỊ MỤC", answer: "ふたつめ", explain: "2つ目 = ふたつめ." },
      { id: "rq31", prompt: "3つ目", hint: "Cái thứ ba", hanViet: "TAM MỤC", answer: "みっつめ", explain: "Có xúc âm っ → みっつめ." },
      { id: "rq32", prompt: "郵便局", hint: "Bưu điện", hanViet: "BƯU TIỆN CỤC", answer: "ゆうびんきょく", explain: "郵便局 = ゆうびんきょく." },
      { id: "rq33", prompt: "銀行", hint: "Ngân hàng", hanViet: "NGÂN HÀNG", answer: "ぎんこう", explain: "銀行 = ぎんこう." },
      { id: "rq34", prompt: "神社", hint: "Đền Thần đạo", hanViet: "THẦN XÃ", answer: "じんじゃ", explain: "Biến âm じゃ → じんじゃ." },
      { id: "rq35", prompt: "駐車場", hint: "Bãi đỗ xe", hanViet: "TRÚ XA TRƯỜNG", answer: "ちゅうしゃじょう", explain: "駐車場 = ちゅうしゃじょう." },
      { id: "rq36", prompt: "開発環境", hint: "Môi trường phát triển", hanViet: "KHAI PHÁT HOÀN CẢNH", answer: "かいはつかんきょう", explain: "開発環境 = かいはつかんきょう." }
    ]
  },

  grammarSession: {
    eyebrow: "CA 2 · 90 PHÚT · VÁ 4 LỖI NGÀY 02 & NGỮ PHÁP BÀI 5–6",
    title: "Nối Thuận–Ngược · Khả Năng · Hỏi & Chỉ Đường (Bài 5–6)",
    subtitle:
      "Khóa chặt 4 lỗi Ngày 02 (よにん / それに / dấu phẩy sau が / ロギング≠ログイン), rồi làm chủ nối tính từ và chỉ đường Irodori SC1 Bài 5–6.",

    spineTitle: "1. Khung Xương Chỉ Đường & Nối Vế (5 Quy Tắc Cốt Lõi)",
    spineNodes: [
      { label: "Mở lời nhờ giúp", particle: "〜んですが、", example: "駅に行きたいんですが…" },
      { label: "Điểm mốc / cầu", particle: "を", example: "次の角を / 橋を" },
      { label: "Hướng rẽ", particle: "に", example: "右に / 左に" },
      { label: "Nối ngược ý", particle: "けど、/ が、", example: "Dấu phẩy、KHÔNG 。" },
      { label: "CHỐT ĐỘNG TỪ", particle: "〜てください / できます", example: "曲がってください。", anchor: true }
    ],

    autopsiesTitle: "2. Giải Phẫu 4 Lỗi Thật Từ Báo Cáo Ngày 02",
    autopsies: [
      {
        bad: "四のチーム開発は大変ですが、とても楽しくていろいろなこと勉強していました",
        good: "4<ruby>人<rt>にん</rt></ruby>のチーム<ruby>開発<rt>かいはつ</rt></ruby>は<ruby>大変<rt>たいへん</rt></ruby>でしたが、とても<ruby>楽<rt>たの</rt></ruby>しくて、<ruby>勉強<rt>べんきょう</rt></ruby>になりました。",
        goodPlain: "4人のチーム開発は大変でしたが、とても楽しくて、勉強になりました。",
        explain:
          "4 lỗi: (1)「四」thiếu bộ đếm 人 →「4人」(よにん). (2) Chuyện đã qua →「大変でしたが」. (3) Thiếu trợ từ が/を. (4)「勉強していました」= lúc đó đang ngồi học; tổng kết rút ra bài học phải dùng「勉強になりました」hoặc「いろいろなことが学べました」."
      },
      {
        bad: "冬が好きです。それに寒いのが好きです。",
        good: "<ruby>冬<rt>ふゆ</rt></ruby>が<ruby>一番<rt>いちばん</rt></ruby><ruby>好<rt>す</rt></ruby>きです。<ruby>寒<rt>さむ</rt></ruby>いのが<ruby>好<rt>す</rt></ruby>きですから。それに、よく<ruby>眠<rt>ねむ</rt></ruby>れますから。",
        goodPlain: "冬が一番好きです。寒いのが好きですから。それに、よく眠れますから。",
        explain:
          "「それに」(hơn nữa) chỉ nối Lý do 1 → Lý do 2 cùng bổ trợ cho kết luận, KHÔNG đặt ngay sau kết luận. Phải mở Lý do 1 bằng「〜ですから」trước rồi mới dùng「それに、…」."
      },
      {
        bad: "自分でWebアプリを開発するのはとても大変でしたが。いろいろなことを学べました。",
        good: "<ruby>自分<rt>じぶん</rt></ruby>でWebアプリを<ruby>開発<rt>かいはつ</rt></ruby>するのはとても<ruby>大変<rt>たいへん</rt></ruby>でしたが、いろいろなことが<ruby>学<rt>まな</rt></ruby>べました。",
        goodPlain: "自分でWebアプリを開発するのはとても大変でしたが、いろいろなことが学べました。",
        explain:
          "2 điểm sửa: (1)「が」là liên từ nối 2 mệnh đề → sau「大変でしたが」phải dùng dấu phẩy「、」, KHÔNG dùng dấu chấm「。」. (2) Chuẩn JLPT với động từ khả năng「学べました」ưu tiên trợ từ「が」."
      },
      {
        bad: "先輩、ロギング機能が終わりましたので… / ITについて、質問してもよろしいでしょうか。",
        good: "<ruby>先輩<rt>せんぱい</rt></ruby>、ログイン<ruby>機能<rt>きのう</rt></ruby>の<ruby>実装<rt>じっそう</rt></ruby>が<ruby>終<rt>お</rt></ruby>わりましたので… / <ruby>開発環境<rt>かいはつかんきょう</rt></ruby>について、<ruby>質問<rt>しつもん</rt></ruby>してもよろしいでしょうか。",
        goodPlain: "先輩、ログイン機能の実装が終わりましたので、確認していただけますか。",
        explain:
          "2 lỗi từ vựng IT: (1)「ロギング」= Logging (ghi log), còn đăng nhập là「ログイン」(Login). (2) Trong công sở không hỏi chung chung「ITについて」, phải nói danh từ cụ thể như「開発環境について」「仕様書について」「ログイン画面について」."
      }
    ],

    particlesTitle: "3. Trợ Từ Chỉ Đường, Khả Năng & Đính Chính (7 Quy Tắc)",
    particles: [
      { p: "[mốc] を 曲がる / 渡る", role: "Góc đường, đèn giao thông, cầu, đường băng qua", ex: "次の信号を左に曲がる / 橋を渡る (CẤM に/で!)." },
      { p: "[hướng] に 曲がる / 入る", role: "Hướng rẽ vào (trái / phải)", ex: "2つ目の角を右に曲がってください。" },
      { p: "A と B の 間", role: "Nằm ở giữa A và B", ex: "銀行とコンビニの間の道です。" },
      { p: "V-る ことができます", role: "Có thể làm V (trong hoàn cảnh/địa điểm/app)", ex: "いろいろな花を見ることができます。" },
      { p: "N1 じゃなくて、N2", role: "Không phải N1, mà là N2 (đính chính)", ex: "ロギングじゃなくて、ログインです。" },
      { p: "〜んですが、…", role: "Mở lời nêu hoàn cảnh để nhờ giúp / hỏi đường", ex: "駅に行きたいんですが、どう行ったらいいですか。" },
      { p: "〜が、 / 〜けど、", role: "Nối ngược 2 vế câu — dùng dấu phẩy「、」", ex: "大変でしたが、勉強になりました (CẤM 。sau が!)." }
    ],

    adjTableTitle: "4. Phân Biệt CỨNG: Nối Thuận「〜くて / 〜で」vs Nối Ngược「〜いけど / 〜だけど」",
    contrastGuide: [
      {
        badge: "NỐI THUẬN · CÙNG CHIỀU",
        formula: "い-Adj: bỏ い + くて · な-Adj / N: + で",
        when: "Hai vế CÙNG chiều đánh giá (cùng khen, cùng chê, hoặc liệt kê). Ngoại lệ bắt buộc nhớ: いい → よくて (CẤM いいくて).",
        examples: [
          "とてもにぎやかで、便利です。(cùng khen — な)",
          "緑が多くて、静かですね。(cùng khen — い)",
          "ここは田舎で、のんびりしています。(Danh từ)"
        ]
      },
      {
        badge: "NỐI NGƯỢC · TƯƠNG PHẢN",
        formula: "い-Adj: + いけど · な-Adj / N: + だけど (trang trọng: 〜ですが、)",
        when: "Một vế khen ↔ một vế chê (tương phản). Sau けど / が luôn dùng dấu phẩy「、」, TUYỆT ĐỐI không ngắt dấu chấm「。」.",
        examples: [
          "建物は古いけど、安くていいです。(い + けど)",
          "場所は不便だけど、きれいです。(な + だけど)",
          "都会だけど、緑が多いですね。(N + だけど)"
        ]
      }
    ],
    adjTable: [
      { type: "Tính từ い (vd: 多い / 古い)", present: "Nối thuận: 多くて", past: "Nối ngược: 古いけど (KHÔNG だ!)", note: "Thuận: bỏ い + くて. Ngược: giữ nguyên い + けど." },
      { type: "Bất quy tắc: いい (tốt)", present: "Nối thuận: よくて", past: "Nối ngược: いいけど", note: "Thuận đổi gốc いい → よくて. Ngược giữ nguyên いいけど." },
      { type: "Tính từ な (vd: 静か / 不便)", present: "Nối thuận: 静かで", past: "Nối ngược: 不便だけど", note: "Thuận: + で. Ngược: BẮT BUỘC có だ → だけど." },
      { type: "Danh từ (vd: 都会 / 田舎)", present: "Nối thuận: 田舎で", past: "Nối ngược: 都会だけど", note: "Thuận: + で. Ngược: BẮT BUỘC có だ → だけど." },
      { type: "Trang trọng công sở", present: "大変でしたが、〜", past: "〜のですが、〜", note: "Trong phỏng vấn dùng「ですが、」thay cho「だけど」." }
    ],

    verbGroupsTitle: "5. Bảng Công Thức Bài 5–6: Khả Năng · Hỏi & Chỉ Đường · Đính Chính",
    verbGroups: [
      { group: "Nói việc có thể làm", rule: "V (thể từ điển V-る) + ことができます", examples: ["食べることができます", "見ることができます", "確認することができます"] },
      { group: "Hỏi đường lịch sự", rule: "Nはどこですか / どう行ったらいいですか / Nに行きたいんですが…", examples: ["郵便局はどう行ったらいいですか", "駅に行きたいんですが…"] },
      { group: "Chỉ đường nối chuỗi", rule: "V-て、V-て、〜てください", examples: ["まっすぐ行って、曲がってください", "橋を渡って、すぐ右です"] },
      { group: "Thể て chỉ đường (Nhóm 1)", rule: "う/つ/る → って · く → いて", examples: ["曲がる → 曲がって", "渡る → 渡って", "送る → 送って", "入る → 入って"] },
      { group: "Đính chính thông tin", rule: "N1 じゃなくて、N2 です", examples: ["1つ目じゃなくて、2つ目です", "ロギングじゃなくて、ログインです"] },
      { group: "Trợ từ điểm mốc", rule: "[角・信号・橋・道] を + 曲がる/渡る", examples: ["角を右に曲がる", "道を渡る", "橋を渡る"] },
      { group: "Chuẩn hóa câu tự viết", rule: "Chốt dấu phẩy「、」sau が/けど & が trước 学べました", examples: ["大変でしたが、学べました", "開発環境について、質問しても…"] }
    ],

    corePatterns: [
      {
        formula: "〜くて / 〜で (thuận) ↔ 〜いけど / 〜だけど (ngược)",
        meaning: "Nối tính từ/danh từ cùng chiều vs tương phản (Bài 5)",
        ex: "<ruby>場所<rt>ばしょ</rt></ruby>は<ruby>不便<rt>ふべん</rt></ruby>だけど、きれいですよ。",
        exPlain: "場所は不便だけど、きれいですよ。"
      },
      {
        formula: "V-る ことができます",
        meaning: "Có thể làm V tại nơi đó / trên hệ thống đó (Bài 5)",
        ex: "<ruby>丘<rt>おか</rt></ruby>の<ruby>上<rt>うえ</rt></ruby>から<ruby>海<rt>うみ</rt></ruby>を<ruby>見<rt>み</rt></ruby>ることができます。",
        exPlain: "丘の上から海を見ることができます。"
      },
      {
        formula: "[mốc] を [hướng] に曲がって、N1 じゃなくて N2 です。",
        meaning: "Chỉ đường + đính chính thông tin nhầm lẫn (Bài 6)",
        ex: "1つ<ruby>目<rt>め</rt></ruby>じゃなくて、2つ<ruby>目<rt>め</rt></ruby>の<ruby>信号<rt>しんごう</rt></ruby>を<ruby>左<rt>ひだり</rt></ruby>に<ruby>曲<rt>ま</rt></ruby>がってください。",
        exPlain: "1つ目じゃなくて、2つ目の信号を左に曲がってください。"
      }
    ],

    verbDrills: [
      { id: "vd1", kind: "NỐI THUẬN · な-Adj", stage: "Cấp 1 · Nối thuận & ngược (Bài 5)", prompt: "にぎやか (náo nhiệt — な-Adj)", target: "Nối thuận với 便利です ('náo nhiệt VÀ tiện lợi')", formula: "な-Adj / Danh từ + で", accepted: ["にぎやかで"], reading: "にぎやかで", display: "にぎやかで", note: "Cách chia: にぎやか (tính từ な) + で = にぎやかで (KHÔNG dùng くて)." },
      { id: "vd2", kind: "NỐI THUẬN · い-Adj", stage: "Cấp 1 · Nối thuận & ngược (Bài 5)", prompt: "多い (nhiều — い-Adj)", target: "Nối thuận với 静かです ('nhiều VÀ yên tĩnh')", formula: "い-Adj: bỏ い → thêm くて", accepted: ["おおくて", "多くて"], reading: "おおくて", display: "<ruby>多<rt>おお</rt></ruby>くて", note: "Cách chia: 多い → bỏ い = 多 + くて = 多くて (おおくて)." },
      { id: "vd3", kind: "BẤT QUY TẮC · NỐI THUẬN", stage: "Cấp 1 · Nối thuận & ngược (Bài 5)", prompt: "いい (tốt — ngoại lệ!)", target: "Nối thuận với 安いです ('tốt VÀ rẻ')", formula: "いい đổi gốc thành よ + くて (CẤM いいくて!)", accepted: ["よくて", "良くて"], reading: "よくて", display: "よくて", note: "Ngoại lệ bắt buộc nhớ: いい → よ + くて = よくて." },
      { id: "vd4", kind: "NỐI THUẬN · な-Adj", stage: "Cấp 1 · Nối thuận & ngược (Bài 5)", prompt: "静か (yên tĩnh — な-Adj)", target: "Nối thuận với 住みやすいです ('yên tĩnh VÀ dễ sống')", formula: "な-Adj + で", accepted: ["しずかで", "静かで"], reading: "しずかで", display: "<ruby>静<rt>しず</rt></ruby>かで", note: "Cách chia: 静か (tính từ な) + で = 静かで." },
      { id: "vd5", kind: "NỐI NGƯỢC · い-Adj", stage: "Cấp 1 · Nối thuận & ngược (Bài 5)", prompt: "古い (cũ — い-Adj)", target: "Nối ngược với 安いです ('cũ NHƯNG rẻ')", formula: "い-Adj giữ nguyên い + けど (KHÔNG だ!)", accepted: ["ふるいけど", "古いけど"], reading: "ふるいけど", display: "<ruby>古<rt>ふる</rt></ruby>いけど", note: "Cách chia: 古い + けど = 古いけど (tính từ い không chèn だ)." },
      { id: "vd6", kind: "NỐI NGƯỢC · な-Adj", stage: "Cấp 1 · Nối thuận & ngược (Bài 5)", prompt: "不便 (bất tiện — な-Adj)", target: "Nối ngược với きれいです ('bất tiện NHƯNG đẹp')", formula: "な-Adj + だけど (bắt buộc có だ!)", accepted: ["ふべんだけど", "不便だけど"], reading: "ふべんだけど", display: "<ruby>不便<rt>ふべん</rt></ruby>だけど", note: "Cách chia: 不便 (tính từ な) + だけど = 不便だけど (không được bỏ だ)." },
      { id: "vd7", kind: "NỐI NGƯỢC · い-Adj", stage: "Cấp 1 · Nối thuận & ngược (Bài 5)", prompt: "遠い (xa — い-Adj)", target: "Nối ngược với バスがあります ('xa NHƯNG có xe buýt')", formula: "い-Adj giữ nguyên い + けど", accepted: ["とおいけど", "遠いけど"], reading: "とおいけど", display: "<ruby>遠<rt>とお</rt></ruby>いけど", note: "Cách chia: 遠い + けど = 遠いけど (trường âm とお)." },
      { id: "vd8", kind: "NỐI NGƯỢC · Danh từ", stage: "Cấp 1 · Nối thuận & ngược (Bài 5)", prompt: "都会 (thành phố lớn — Danh từ)", target: "Nối ngược với 緑が多いです ('là đô thị NHƯNG nhiều cây xanh')", formula: "Danh từ + だけど", accepted: ["とかいだけど", "都会だけど"], reading: "とかいだけど", display: "<ruby>都会<rt>とかい</rt></ruby>だけど", note: "Cách chia: 都会 (Danh từ) + だけど = 都会だけど." },
      { id: "vd9", kind: "NỐI THUẬN · い-Adj", stage: "Cấp 1 · Nối thuận & ngược (Bài 5)", prompt: "安い (rẻ — い-Adj)", target: "Nối thuận với いいです ('rẻ VÀ tốt')", formula: "い-Adj: bỏ い → thêm くて", accepted: ["やすくて", "安くて"], reading: "やすくて", display: "<ruby>安<rt>やす</rt></ruby>くて", note: "Cách chia: 安い → bỏ い = 安 + くて = 安くて." },
      { id: "vd10", kind: "DẤU CÂU · VÁ LỖI NGÀY 02", stage: "Cấp 1 · Nối thuận & ngược (Bài 5)", prompt: "開発は大変でした [ ? ] いろいろなことが学べました", target: "Điền liên từ nối ngược trang trọng (chú ý: sau が là dấu phẩy、KHÔNG phải dấu chấm。)", formula: "Quá khứ lịch sự + が、", accepted: ["が"], reading: "が", display: "大変でしたが、", note: "「が」nối 2 mệnh đề tương phản → sau 大変でしたが luôn dùng dấu phẩy「、」." },

      { id: "vd11", kind: "TRỢ TỪ CHỈ ĐƯỜNG", stage: "Cấp 2 · Trợ từ & Vá lỗi Ngày 02", prompt: "橋 [ ? ] 渡って、すぐ右です", target: "Điền 1 trợ từ đi với động từ băng qua (渡る)", formula: "[cầu / đường / vạch sang đường] + を + 渡る", accepted: ["を"], reading: "を", display: "を", note: "Băng qua cầu/đường bắt buộc dùng「を」: 橋を渡る (KHÔNG dùng に/で)." },
      { id: "vd12", kind: "TRỢ TỪ CHỈ ĐƯỜNG", stage: "Cấp 2 · Trợ từ & Vá lỗi Ngày 02", prompt: "2つ目の角 [ ? ] 右に曲がってください", target: "Điền 1 trợ từ đứng sau điểm mốc 角 (góc đường)", formula: "[mốc rẽ: 角・信号・交差点] + を + [hướng] に曲がる", accepted: ["を"], reading: "を", display: "を", note: "Điểm mốc rẽ đi với「を」: 角を右に曲がる." },
      { id: "vd13", kind: "TRỢ TỪ CHỈ ĐƯỜNG", stage: "Cấp 2 · Trợ từ & Vá lỗi Ngày 02", prompt: "次の信号を左 [ ? ] 曲がってください", target: "Điền 1 trợ từ đứng sau hướng 左 (bên trái)", formula: "[hướng: 右 / 左] + に + 曲がる / 入る", accepted: ["に"], reading: "に", display: "に", note: "Phân biệt rõ: mốc「信号を」(を), hướng rẽ「左に」(に)." },
      { id: "vd14", kind: "TRỢ TỪ VỊ TRÍ", stage: "Cấp 2 · Trợ từ & Vá lỗi Ngày 02", prompt: "銀行とコンビニ [ ? ] 間です", target: "Điền 1 trợ từ ghép trước 間 (ở giữa)", formula: "A と B + の + 間", accepted: ["の"], reading: "の", display: "の", note: "Giữa A và B: AとBの間." },
      { id: "vd15", kind: "TRỢ TỪ · VÁ LỖI NGÀY 02", stage: "Cấp 2 · Trợ từ & Vá lỗi Ngày 02", prompt: "いろいろなこと [ ? ] 学べました", target: "Điền trợ từ chuẩn JLPT cho động từ khả năng 学べました", formula: "Tân ngữ của động từ khả năng (学べる / できる) ưu tiên「が」", accepted: ["が"], reading: "が", display: "が", note: "Ngoài đời vẫn nghe を, nhưng chuẩn JLPT N3/N2 dùng が: いろいろなことが学べました." },
      { id: "vd16", kind: "BỘ ĐẾM · VÁ LỖI NGÀY 02", stage: "Cấp 2 · Trợ từ & Vá lỗi Ngày 02", prompt: "[ ? ] のチーム開発", target: "Gõ đúng cách viết & đếm '4 người' (chỉ Hiragana hoặc Kanji có 人!)", formula: "Số 4 + bộ đếm người 人 = 4人 (よにん)", accepted: ["4人", "四人", "よにん"], reading: "よにん", display: "4<ruby>人<rt>にん</rt></ruby>", note: "Vá lỗi Ngày 02: cấm thiếu 人 (四の là sai!), và đọc là よにん (cấm よんにん / しにん)." },
      { id: "vd17", kind: "ĐÍNH CHÍNH · Bài 6", stage: "Cấp 2 · Trợ từ & Vá lỗi Ngày 02", prompt: "1つ目 [ ? ] 2つ目です", target: "Gõ cụm đính chính 'không phải... mà là...'", formula: "N1 + じゃなくて + N2", accepted: ["じゃなくて", "ではなくて"], reading: "じゃなくて", display: "じゃなくて", note: "Đính chính thông tin đối phương hiểu nhầm: N1じゃなくて、N2." },
      { id: "vd18", kind: "KATAKANA · VÁ LỖI NGÀY 02", stage: "Cấp 2 · Trợ từ & Vá lỗi Ngày 02", prompt: "ロギングじゃなくて、[ ? ] 機能です", target: "Gõ đúng từ Katakana nghĩa 'đăng nhập (Login)'", formula: "Login = ログイン (≠ ロギング Logging)", accepted: ["ログイン", "ろぐいん"], reading: "ろぐいん", display: "ログイン", note: "Vá lỗi Ngày 02: Đăng nhập là ログイン; ロギング là ghi log hệ thống." },
      { id: "vd19", kind: "MỞ LỜI NHỜ GIÚP · Bài 6", stage: "Cấp 2 · Trợ từ & Vá lỗi Ngày 02", prompt: "駅に行きたい [ ? ]、どう行ったらいいですか", target: "Gõ cụm mở lời nêu hoàn cảnh (thể lịch sự nhẹ)", formula: "Thể thường / たい + んですが、", accepted: ["んですが", "のですが"], reading: "んですが", display: "んですが", note: "「〜んですが、」trình bày tình hình khó khăn để hỏi đường/nhờ giúp lịch sự." },
      { id: "vd20", kind: "LÝ DO & それに · VÁ LỖI NGÀY 02", stage: "Cấp 2 · Trợ từ & Vá lỗi Ngày 02", prompt: "寒いのが好き [ ? ]。それに、よく眠れますから。", target: "Gõ cụm chốt Lý do 1 trước dấu chấm để mở đường cho「それに」", formula: "Kết luận → Lý do 1 (〜ですから) → それに、Lý do 2", accepted: ["ですから"], reading: "ですから", display: "ですから", note: "Phải có Lý do 1 bằng 〜ですから rồi mới được nối tiếp bằng それに." },

      { id: "vd21", kind: "KHẢ NĂNG · Bài 5", stage: "Cấp 3 · Khả năng & Thể て chỉ đường", prompt: "食べる (ăn — V-る)", target: "Chuyển sang 'có thể ăn được'", formula: "Động từ thể từ điển (V-る) + ことができます", accepted: ["たべることができます", "食べることができます"], reading: "たべることができます", display: "<ruby>食<rt>た</rt></ruby>べることができます", note: "Cách ghép: giữ nguyên thể từ điển 食べる + ことができます." },
      { id: "vd22", kind: "KHẢ NĂNG · Bài 5", stage: "Cấp 3 · Khả năng & Thể て chỉ đường", prompt: "見る (xem / ngắm — V-る)", target: "Chuyển sang 'có thể ngắm / xem được'", formula: "Động từ thể từ điển (V-る) + ことができます", accepted: ["みることができます", "見ることができます"], reading: "みることができます", display: "<ruby>見<rt>み</rt></ruby>ることができます", note: "Cách ghép: 見る + ことができます (CẤM 見ますことができます)." },
      { id: "vd23", kind: "KHẢ NĂNG · Bài 5", stage: "Cấp 3 · Khả năng & Thể て chỉ đường", prompt: "見渡す (nhìn bao quát — V-る)", target: "Chuyển sang 'có thể nhìn bao quát'", formula: "見渡す + ことができます", accepted: ["みわたすことができます", "見渡すことができます"], reading: "みわたすことができます", display: "<ruby>見渡<rt>みわた</rt></ruby>すことができます", note: "Đọc: みわたすことができます." },
      { id: "vd24", kind: "KHẢ NĂNG · IT", stage: "Cấp 3 · Khả năng & Thể て chỉ đường", prompt: "確認する (xác nhận — V-る)", target: "Chuyển sang 'có thể xác nhận'", formula: "確認する + ことができます", accepted: ["かくにんすることができます", "確認することができます"], reading: "かくにんすることができます", display: "<ruby>確認<rt>かくにん</rt></ruby>することができます", note: "Mẫu mô tả tính năng app: この画面で進捗を確認することができます." },
      { id: "vd25", kind: "THỂ て · NHÓM 1", stage: "Cấp 3 · Khả năng & Thể て chỉ đường", prompt: "曲がる (rẽ — Nhóm 1)", target: "Chia sang thể て để nối chỉ đường", formula: "Nhóm 1 đuôi う/つ/る → bỏ đuôi + って", accepted: ["まがって", "曲がって"], reading: "まがって", display: "<ruby>曲<rt>ま</rt></ruby>がって", note: "Cách chia: 曲がる (まが-る, âm trước る là あ → Nhóm 1!) → bỏ る + って = 曲がって." },
      { id: "vd26", kind: "THỂ て · NHÓM 1", stage: "Cấp 3 · Khả năng & Thể て chỉ đường", prompt: "渡る (băng qua — Nhóm 1)", target: "Chia sang thể て để nối chỉ đường", formula: "Nhóm 1 đuôi う/つ/る → bỏ đuôi + って", accepted: ["わたって", "渡って"], reading: "わたって", display: "<ruby>渡<rt>わた</rt></ruby>って", note: "Cách chia: 渡る (わた-る → Nhóm 1!) → bỏ る + って = 渡って." },
      { id: "vd27", kind: "THỂ て · NHÓM 1", stage: "Cấp 3 · Khả năng & Thể て chỉ đường", prompt: "送る (đưa về / gửi — Nhóm 1)", target: "Chia sang thể て", formula: "Nhóm 1 đuôi う/つ/る → bỏ đuôi + って", accepted: ["おくって", "送って"], reading: "おくって", display: "<ruby>送<rt>おく</rt></ruby>って", note: "Cách chia: 送る (おく-る → Nhóm 1!) → bỏ る + って = 送って." },
      { id: "vd28", kind: "THỂ て · NHÓM 1", stage: "Cấp 3 · Khả năng & Thể て chỉ đường", prompt: "入る (đi vào / rẽ vào — Nhóm 1)", target: "Chia sang thể て (lưu ý ngoại lệ Nhóm 1!)", formula: "入る thuộc Nhóm 1 → bỏ る + って (KHÔNG phải 入て!)", accepted: ["はいって", "入って"], reading: "はいって", display: "<ruby>入<rt>はい</rt></ruby>って", note: "入る có âm い trước る nhưng là ngoại lệ Nhóm 1 → はいって." },
      { id: "vd29", kind: "HỎI ĐƯỜNG · Bài 6", stage: "Cấp 3 · Khả năng & Thể て chỉ đường", prompt: "郵便局は [ ? ] いいですか", target: "Điền cụm 'đi như thế nào thì được?'", formula: "どう + 行ったら + いいですか", accepted: ["どういったら", "どう行ったら"], reading: "どういったら", display: "どう<ruby>行<rt>い</rt></ruby>ったら", note: "Mẫu hỏi đường tự nhiên nhất trong Irodori Bài 6." },
      { id: "vd30", kind: "HỎI ĐƯỜNG · Bài 6", stage: "Cấp 3 · Khả năng & Thể て chỉ đường", prompt: "すみません。バス停は [ ? ] ですか", target: "Điền từ để hỏi địa điểm đơn giản nhất", formula: "N はどこですか", accepted: ["どこ"], reading: "どこ", display: "どこ", note: "Cách hỏi nhanh nhất: バス停はどこですか." }
    ],

    personalOutputs: [
      {
        id: "p1",
        label: "Câu 1 · Khu phố bạn đang sống (nối thuận 〜くて/で + nối ngược 〜けど/ですが)",
        guide: "Bắt buộc có CẢ 2 vế nối thuận VÀ nối ngược, dùng dấu phẩy「、」sau けど/ですが.",
        sample: "例: ここはにぎやかで便利ですが、緑がちょっと少ないです。",
        minLength: 16,
        requiredGroups: [["くて", "で"], ["けど", "ですが"]],
        traps: ["ですが。", "けど。"]
      },
      {
        id: "p2",
        label: "Câu 2 · Điều có thể làm ở quê bạn hoặc trên Web app của bạn (V-ることができます)",
        guide: "Bắt buộc dùng mẫu V-る + ことができます (KHÔNG viết cụt Webアプリを作りました).",
        sample: "例: このアプリでは、毎日日本語の漢字を勉強することができます。",
        minLength: 14,
        requiredGroups: [["ことができます", "事ができます"]],
        traps: ["ますことができます"]
      },
      {
        id: "p3",
        label: "Câu 3 · Chỉ đường 2 bước tới nơi quen (〜て、…右/左に曲がって/入ってください)",
        guide: "Chú ý dùng を sau mốc rẽ (角を / 信号を) và に sau hướng (右に / 左に).",
        sample: "例: この道をまっすぐ行って、2つ目の角を右に曲がってください。",
        minLength: 16,
        requiredGroups: [["て"], ["みぎ", "右", "ひだり", "左"], ["まがって", "曲がって", "はいって", "入って"]],
        traps: ["角に曲が", "角で曲が", "信号に曲が", "信号で曲が", "橋に渡", "道に渡"]
      },
      {
        id: "p4",
        label: "Câu 4 · Đính chính thông tin IT hoặc đời sống (N1じゃなくて、N2)",
        guide: "Bắt buộc dùng mẫu じゃなくて / ではなくて để sửa lại 1 hiểu nhầm.",
        sample: "例: ロギング機能じゃなくて、ログイン機能の実装が終わりました。",
        minLength: 14,
        requiredGroups: [["じゃなくて", "ではなくて"]],
        traps: []
      },
      {
        id: "p5",
        label: "Câu 5 · Mở lời nêu hoàn cảnh để hỏi/nhờ senpai (先輩、…んですが、…)",
        guide: "CẤM dùng「先輩は」, CẤM dấu chấm「。」sau んですが, và CẤM hỏi chung chung「ITについて」.",
        sample: "例: 先輩、開発環境について聞きたいんですが、今よろしいでしょうか。",
        minLength: 18,
        requiredGroups: [["んですが", "のですが"]],
        traps: ["先輩は", "んですが。", "のですが。", "ITについて"]
      }
    ]
  },

  listeningSession: {
    eyebrow: "CA 3 · 60 PHÚT · PHÒNG THU IRODORI BÀI 5 & BÀI 6",
    title: "12 Track Chính Hãng (Khu Phố, Khuyên Địa Điểm & Chỉ Đường)",
    subtitle:
      "Mở Script có nút Nghe Từng Câu riêng để nhại không bị đuối hơi. Track dài đã có khung hướng dẫn đúng đoạn cần Shadowing ≤ 15 giây.",

    tracks: [
      {
        id: "tr1",
        group: "Bài 5 · Khu Phố Đang Sống",
        title: "Track 05-03 · Nhận xét khu phố náo nhiệt và tiện lợi",
        context: "Hội thoại ngắn hỏi cảm nhận sau khi dọn tới khu phố mới.",
        file: "Y_[05-03]_kiku1.mp3",
        blindQuestion: "Người B nhận xét điểm hạn chế nào của khu phố?",
        blindChoices: [
          { label: "Hơi ít cây xanh", correct: true },
          { label: "Đường quá xa trung tâm", correct: false },
          { label: "Không có cửa hàng nào", correct: false }
        ],
        dictationPrompt: "Gõ lại câu ('Rất náo nhiệt và tiện lợi'):",
        dictationAccepted: ["とてもにぎやかでべんりです", "とてもにぎやかで便利です"],
        dictationDisplay: "とてもにぎやかで、便利です。",
        lines: [
          { speaker: "A", jp: "この<ruby>町<rt>まち</rt></ruby>には<ruby>慣<rt>な</rt></ruby>れましたか？", vi: "Bạn đã quen với khu phố này chưa?" },
          { speaker: "B", jp: "はい。おかげさまで。", vi: "Vâng, nhờ trời tôi quen rồi ạ." },
          { speaker: "A", jp: "どうですか？この<ruby>町<rt>まち</rt></ruby>は。", vi: "Thấy sao về khu phố này?" },
          { speaker: "B", jp: "そうですねえ……。とてもにぎやかで、<ruby>便利<rt>べんり</rt></ruby>です。", vi: "Ừm... Rất náo nhiệt và tiện lợi ạ." },
          { speaker: "A", jp: "そうですか。", vi: "Vậy à." },
          { speaker: "B", jp: "でも、<ruby>緑<rt>みどり</rt></ruby>がちょっと<ruby>少<rt>すく</rt></ruby>ないですね。", vi: "Nhưng cây xanh hơi ít nhỉ." },
          { speaker: "A", jp: "ああ、<ruby>確<rt>たし</rt></ruby>かに。", vi: "À, đúng thật." }
        ],
        note: "Mẫu trả lời cực tự nhiên khi bị hỏi thích nghi: はい。おかげさまで。"
      },
      {
        id: "tr2",
        group: "Bài 5 · Khu Phố Đang Sống",
        title: "Track 05-04 · Người thân thiện, dễ sống và phong cảnh đẹp",
        context: "Chú ý nối câu bằng それに (hơn nữa).",
        file: "Y_[05-04]_kiku2.mp3",
        blindQuestion: "Người B dùng từ nối nào để thêm ý 'phong cảnh đẹp'?",
        blindChoices: [
          { label: "それに", correct: true },
          { label: "でも", correct: false },
          { label: "じゃなくて", correct: false }
        ],
        dictationPrompt: "Gõ lại câu ('Người thân thiện và dễ sống'):",
        dictationAccepted: ["ひとがやさしくてすみやすいです", "人がやさしくて住みやすいです"],
        dictationDisplay: "人がやさしくて、住みやすいです。",
        lines: [
          { speaker: "A", jp: "この<ruby>町<rt>まち</rt></ruby>には<ruby>慣<rt>な</rt></ruby>れた？", vi: "Quen với khu phố này chưa?" },
          { speaker: "B", jp: "はい。", vi: "Vâng rồi ạ." },
          { speaker: "A", jp: "どう？この<ruby>町<rt>まち</rt></ruby>は。", vi: "Thấy sao?" },
          { speaker: "B", jp: "えっと、<ruby>人<rt>ひと</rt></ruby>がやさしくて、<ruby>住<rt>す</rt></ruby>みやすいです。それに、<ruby>景色<rt>けしき</rt></ruby>がきれいです。", vi: "Ờ, người thân thiện và dễ sống. Hơn nữa, phong cảnh đẹp." },
          { speaker: "A", jp: "それはよかった。", vi: "Thế thì tốt quá rồi." }
        ],
        note: "Nghe kỹ cách nối 2 câu cùng khen: やさしくて、住みやすいです。それに、景色がきれいです。"
      },
      {
        id: "tr3",
        group: "Bài 5 · Khu Phố Đang Sống",
        title: "Track 05-06 · Nhiều cây xanh nhưng ít xe buýt",
        context: "Luyện nghe nối thuận 多くて、静かで.",
        file: "Y_[05-06]_kiku4.mp3",
        blindQuestion: "Vì sao người B thấy khu phố này hơi bất tiện?",
        blindChoices: [
          { label: "Vì ít xe buýt", correct: true },
          { label: "Vì quá ồn ào", correct: false },
          { label: "Vì ít cây xanh", correct: false }
        ],
        dictationPrompt: "Gõ lại câu ('Xe buýt ít nên hơi bất tiện'):",
        dictationAccepted: ["ばすがすくなくてちょっとふべんです", "バスが少なくてちょっと不便です"],
        dictationDisplay: "バスが少なくて、ちょっと不便です。",
        lines: [
          { speaker: "A", jp: "この<ruby>町<rt>まち</rt></ruby>はどうですか？", vi: "Khu phố này thế nào?" },
          { speaker: "B", jp: "この<ruby>町<rt>まち</rt></ruby>ですか？<ruby>緑<rt>みどり</rt></ruby>が<ruby>多<rt>おお</rt></ruby>くて、<ruby>静<rt>しず</rt></ruby>かでいいですね。", vi: "Khu phố này ạ? Nhiều cây xanh và yên tĩnh, thích nhỉ." },
          { speaker: "A", jp: "そうですね。", vi: "Đúng vậy." },
          { speaker: "B", jp: "でも、バスが<ruby>少<rt>すく</rt></ruby>なくて、ちょっと<ruby>不便<rt>ふべん</rt></ruby>です。", vi: "Nhưng ít xe buýt nên hơi bất tiện." },
          { speaker: "A", jp: "あー、そうですよね。", vi: "À, đúng thật." }
        ],
        note: "Chú ý nối 3 ý liên tiếp: 多くて、静かでいいですね。"
      },
      {
        id: "tr4",
        group: "Bài 5 · Gợi Ý Địa Điểm",
        title: "Track 05-10 · Gợi ý Trung tâm thể thao Minami",
        context: "Hội thoại nhờ đồng nghiệp gợi ý nơi đi chơi ngày nghỉ.",
        file: "Y_[05-10]_kiku1.mp3",
        blindQuestion: "Trung tâm thể thao Minami có đặc điểm gì?",
        blindChoices: [
          { label: "Tòa nhà cũ nhưng rẻ và ổn", correct: true },
          { label: "Mới xây nhưng rất đắt", correct: false },
          { label: "Rất đông vào Chủ nhật", correct: false }
        ],
        dictationPrompt: "Gõ lại câu ('Tòa nhà cũ nhưng rẻ và ổn đấy'):",
        dictationAccepted: ["たてものはふるいけどやすくていいわよ", "建物は古いけど安くていいわよ"],
        dictationDisplay: "建物は古いけど、安くていいわよ。",
        lines: [
          { speaker: "A", jp: "<ruby>休<rt>やす</rt></ruby>みの<ruby>日<rt>ひ</rt></ruby>にどこか<ruby>行<rt>い</rt></ruby>きたいんですが、いいところがありますか？", vi: "Ngày nghỉ tôi muốn đi đâu đó, có chỗ nào hay không?" },
          { speaker: "B", jp: "そうね……。スポーツは<ruby>好<rt>す</rt></ruby>き？", vi: "Ừm... Bạn có thích thể thao không?" },
          { speaker: "A", jp: "はい。", vi: "Có ạ." },
          { speaker: "B", jp: "じゃあ、「<ruby>南<rt>みなみ</rt></ruby>スポーツセンター」とかはどう？", vi: "Thế Trung tâm thể thao Minami thì sao?" },
          { speaker: "A", jp: "スポーツセンター？", vi: "Trung tâm thể thao ạ?" },
          { speaker: "B", jp: "<ruby>建物<rt>たてもの</rt></ruby>は<ruby>古<rt>ふる</rt></ruby>いけど、<ruby>安<rt>やす</rt></ruby>くていいわよ。", vi: "Tòa nhà cũ nhưng rẻ và tốt lắm đấy." },
          { speaker: "A", jp: "そうですか。", vi: "Vậy ạ." }
        ],
        note: "Để ý mẫu kết hợp ngược + thuận trong 1 câu: 古いけど、安くていいわよ。"
      },
      {
        id: "tr5",
        group: "Bài 5 · Gợi Ý Địa Điểm",
        title: "Track 05-12 · Gợi ý Công viên Tachibana",
        context: "Chú ý số phút đi xe đạp: 自転車で20分くらい.",
        file: "Y_[05-12]_kiku3.mp3",
        blindQuestion: "Từ đây đi xe đạp đến công viên Tachibana mất bao lâu?",
        blindChoices: [
          { label: "Khoảng 20 phút", correct: true },
          { label: "Khoảng 10 phút", correct: false },
          { label: "Khoảng 30 phút", correct: false }
        ],
        dictationPrompt: "Gõ lại câu ('Địa điểm bất tiện nhưng đẹp đấy'):",
        dictationAccepted: ["ばしょはふべんだけどきれいですよ", "場所は不便だけどきれいですよ"],
        dictationDisplay: "場所は不便だけど、きれいですよ。",
        lines: [
          { speaker: "A", jp: "<ruby>休<rt>やす</rt></ruby>みの<ruby>日<rt>ひ</rt></ruby>にどこか<ruby>行<rt>い</rt></ruby>きたいんですが、いいところがありますか？", vi: "Ngày nghỉ tôi muốn đi đâu đó, có chỗ nào hay không?" },
          { speaker: "B", jp: "そうですね……。「たちばな<ruby>公園<rt>こうえん</rt></ruby>」はどうですか？", vi: "Ừm... Công viên Tachibana thì sao?" },
          { speaker: "A", jp: "たちばな<ruby>公園<rt>こうえん</rt></ruby>ですか？", vi: "Công viên Tachibana ạ?" },
          { speaker: "B", jp: "ここから<ruby>自転車<rt>じてんしゃ</rt></ruby>で20<ruby>分<rt>ぷん</rt></ruby>くらい。<ruby>場所<rt>ばしょ</rt></ruby>は<ruby>不便<rt>ふべん</rt></ruby>だけど、きれいですよ。", vi: "Từ đây đi xe đạp khoảng 20 phút. Chỗ hơi bất tiện nhưng đẹp lắm." },
          { speaker: "A", jp: "へー。", vi: "Ồ." },
          { speaker: "B", jp: "ぜひ<ruby>行<rt>い</rt></ruby>ってみてください。", vi: "Nhất định hãy đi thử nhé." }
        ],
        note: "Chú ý đọc 20分 = にじゅっぷん (không phải にじゅうふん)."
      },
      {
        id: "tr6",
        group: "Bài 5 · Gợi Ý Địa Điểm (Cắt Nhỏ Shadowing)",
        title: "Track 05-13 · Nhà tắm công cộng Yuyu-kan",
        context: "Hội thoại dài hơn — chỉ cần nhại 2 câu giới thiệu của B.",
        file: "Y_[05-13]_kiku4.mp3",
        shadowFocus: "Chỉ nhại 2 câu cuối của B (~10 giây): '食堂や休憩所もあって、1日ゆっくりできますよ。ちょっと遠いけど、バスがあります。'",
        blindQuestion: "Vì sao B giới thiệu Yuyu-kan là nơi có thể thư giãn cả ngày?",
        blindChoices: [
          { label: "Vì có cả nhà ăn và phòng nghỉ ngơi", correct: true },
          { label: "Vì miễn phí vé vào cửa", correct: false },
          { label: "Vì nằm ngay sát nhà ga", correct: false }
        ],
        dictationPrompt: "Gõ lại câu ('Hơi xa một chút nhưng có xe buýt'):",
        dictationAccepted: ["ちょっととおいけどばすがあります", "ちょっと遠いけどバスがあります"],
        dictationDisplay: "ちょっと遠いけど、バスがあります。",
        lines: [
          { speaker: "A", jp: "<ruby>休<rt>やす</rt></ruby>みの<ruby>日<rt>ひ</rt></ruby>にどこか<ruby>行<rt>い</rt></ruby>きたいんですが、いいところがありますか？", vi: "Ngày nghỉ tôi muốn đi đâu đó, có chỗ nào hay không?" },
          { speaker: "B", jp: "ぼくが<ruby>好<rt>す</rt></ruby>きなのは、「ゆうゆう<ruby>館<rt>かん</rt></ruby>」ですね。<ruby>広<rt>ひろ</rt></ruby>くておすすめです。<ruby>知<rt>し</rt></ruby>ってますか？", vi: "Chỗ tôi thích là Yuyu-kan. Rộng rãi và rất đáng đi. Bạn biết không?" },
          { speaker: "A", jp: "いえ、それ、<ruby>何<rt>なん</rt></ruby>ですか？", vi: "Không, đó là gì vậy?" },
          { speaker: "B", jp: "お<ruby>風呂<rt>ふろ</rt></ruby>ですよ。", vi: "Nhà tắm công cộng đấy." },
          { speaker: "A", jp: "えっ、お<ruby>風呂<rt>ふろ</rt></ruby>？", vi: "Ơ, nhà tắm công cộng á?" },
          { speaker: "B", jp: "<ruby>食堂<rt>しょくどう</rt></ruby>や<ruby>休憩所<rt>きゅうけいじょ</rt></ruby>もあって、1<ruby>日<rt>にち</rt></ruby>ゆっくりできますよ。", vi: "Có cả nhà ăn và chỗ nghỉ ngơi nên có thể thư giãn cả ngày." },
          { speaker: "A", jp: "へー。", vi: "Ồ." },
          { speaker: "B", jp: "ちょっと<ruby>遠<rt>とお</rt></ruby>いけど、バスがあります。", vi: "Hơi xa một chút nhưng có xe buýt." }
        ],
        note: "Mẫu rất hay dùng khi gợi ý: ぼくが好きなのは、〜ですね。"
      },
      {
        id: "tr7",
        group: "Bài 6 · Hỏi Đường Trên Phố",
        title: "Track 06-05 · Hỏi đường đến trạm xe buýt",
        context: "Đoạn cực ngắn để thuộc phản xạ hỏi và nhắc lại xác nhận.",
        file: "Y_[06-05]_kiku1.mp3",
        blindQuestion: "Người A phải rẽ hướng nào ở góc đường tiếp theo?",
        blindChoices: [
          { label: "Rẽ phải", correct: true },
          { label: "Rẽ trái", correct: false },
          { label: "Đi thẳng qua cầu", correct: false }
        ],
        dictationPrompt: "Gõ lại câu chỉ đường ('Hãy rẽ phải ở góc tiếp theo'):",
        dictationAccepted: ["つぎのかどをみぎにまがってください", "次の角を右に曲がってください"],
        dictationDisplay: "次の角を右に曲がってください。",
        lines: [
          { speaker: "A", jp: "すみません。バス<ruby>停<rt>てい</rt></ruby>はどこですか？", vi: "Xin lỗi. Trạm xe buýt ở đâu ạ?" },
          { speaker: "B", jp: "<ruby>次<rt>つぎ</rt></ruby>の<ruby>角<rt>かど</rt></ruby>を<ruby>右<rt>みぎ</rt></ruby>に<ruby>曲<rt>ま</rt></ruby>がってください。", vi: "Hãy rẽ phải ở góc đường tiếp theo." },
          { speaker: "A", jp: "<ruby>次<rt>つぎ</rt></ruby>の<ruby>角<rt>かど</rt></ruby>を<ruby>右<rt>みぎ</rt></ruby>ですね。", vi: "Rẽ phải ở góc tiếp theo đúng không ạ?" },
          { speaker: "B", jp: "はい。", vi: "Đúng rồi." },
          { speaker: "A", jp: "ありがとうございます。", vi: "Cảm ơn nhiều ạ." }
        ],
        note: "Nhớ cặp trợ từ: 角を (mốc) 右に (hướng) 曲がる."
      },
      {
        id: "tr8",
        group: "Bài 6 · Hỏi Đường Trên Phố",
        title: "Track 06-06 · Hỏi đường đến bưu điện (đính chính 1つ目 ≠ 2つ目)",
        context: "Chú ý mẫu đính chính N1じゃなくて、N2.",
        file: "Y_[06-06]_kiku2.mp3",
        blindQuestion: "Người A phải rẽ trái ở đèn giao thông thứ mấy?",
        blindChoices: [
          { label: "Đèn giao thông thứ 2", correct: true },
          { label: "Đèn giao thông thứ 1", correct: false },
          { label: "Đèn giao thông thứ 3", correct: false }
        ],
        dictationPrompt: "Gõ lại câu đính chính ('Không phải cái thứ 1, mà là cái thứ 2'):",
        dictationAccepted: ["ひとつめじゃなくてふたつめです", "1つ目じゃなくて2つ目です", "ひとつめじゃなくてふたつめ", "いえひとつめじゃなくてふたつめです"],
        dictationDisplay: "いえ、1つ目じゃなくて、2つ目です。",
        lines: [
          { speaker: "A", jp: "すみません。<ruby>郵便局<rt>ゆうびんきょく</rt></ruby>はどう<ruby>行<rt>い</rt></ruby>ったらいいですか？", vi: "Xin lỗi. Đi đến bưu điện thì đi thế nào ạ?" },
          { speaker: "B", jp: "この<ruby>道<rt>みち</rt></ruby>をまっすぐ<ruby>行<rt>い</rt></ruby>って、2つ<ruby>目<rt>め</rt></ruby>の<ruby>信号<rt>しんごう</rt></ruby>を<ruby>左<rt>ひだり</rt></ruby>に<ruby>曲<rt>ま</rt></ruby>がってください。", vi: "Đi thẳng đường này rồi rẽ trái ở đèn giao thông thứ 2." },
          { speaker: "A", jp: "1つ<ruby>目<rt>め</rt></ruby>の<ruby>信号<rt>しんごう</rt></ruby>を<ruby>左<rt>ひだり</rt></ruby>ですね。", vi: "Đèn giao thông thứ 1 rẽ trái đúng không ạ?" },
          { speaker: "B", jp: "いえ、1つ<ruby>目<rt>め</rt></ruby>じゃなくて、2つ<ruby>目<rt>め</rt></ruby>です。", vi: "Không, không phải cái thứ 1 mà là cái thứ 2." },
          { speaker: "A", jp: "わかりました。", vi: "Tôi hiểu rồi ạ." }
        ],
        note: "Để ý mẫu nghe xác nhận lại ngay sau khi được chỉ đường: 〜ですね。"
      },
      {
        id: "tr9",
        group: "Bài 6 · Hỏi Đường Trên Phố",
        title: "Track 06-07 · Hỏi đường đến Maruichi Department",
        context: "Chú ý mở lời 〜に行きたいんですが…….",
        file: "Y_[06-07]_kiku3.mp3",
        blindQuestion: "Sau khi rẽ phải ở đèn giao thông kia, đi tiếp thế nào?",
        blindChoices: [
          { label: "Cứ đi thẳng mãi", correct: true },
          { label: "Băng qua cầu rồi rẽ trái", correct: false },
          { label: "Rẽ phải ở góc thứ 2", correct: false }
        ],
        dictationPrompt: "Gõ lại câu ('Sau đó cứ đi thẳng mãi đấy'):",
        dictationAccepted: ["そのあとずっとまっすぐですよ", "そのあとずっとまっすぐ"],
        dictationDisplay: "そのあと、ずっとまっすぐですよ。",
        lines: [
          { speaker: "A", jp: "すみません。マルイチデパートに<ruby>行<rt>い</rt></ruby>きたいんですが……。", vi: "Xin lỗi. Tôi muốn đi tới Maruichi Department..." },
          { speaker: "B", jp: "ああ、あの<ruby>信号<rt>しんごう</rt></ruby>を<ruby>右<rt>みぎ</rt></ruby>に<ruby>曲<rt>ま</rt></ruby>がって、そのあと、ずっとまっすぐですよ。", vi: "À, rẽ phải ở đèn giao thông kia, sau đó cứ đi thẳng mãi đấy." },
          { speaker: "A", jp: "わかりました。ありがとうございます。", vi: "Tôi hiểu rồi ạ. Cảm ơn nhiều." }
        ],
        note: "Từ nhấn mạnh「ずっと」= liên tục suốt, không rẽ."
      },
      {
        id: "tr10",
        group: "Bài 6 · Hỏi Đường Trên Phố (Cắt Nhỏ Shadowing)",
        title: "Track 06-08 · Hỏi đường đến Bảo tàng Khoa học",
        context: "Chú ý đính chính giữa 2 bảo tàng gần giống tên.",
        file: "Y_[06-08]_kiku4.mp3",
        shadowFocus: "Nhại đúng 1 câu chỉ đường cốt lõi (~8 giây): 'ここをまっすぐ行って、橋を渡って、すぐ右に曲がったところにあります。'",
        blindQuestion: "Người A muốn đến bảo tàng nào?",
        blindChoices: [
          { label: "Bảo tàng Khoa học (科学博物館)", correct: true },
          { label: "Bảo tàng Thành phố (市立博物館)", correct: false },
          { label: "Bảo tàng Mỹ thuật", correct: false }
        ],
        dictationPrompt: "Gõ lại câu đính chính ('Không phải bảo tàng thành phố mà là bảo tàng khoa học'):",
        dictationAccepted: ["しりつはくぶつかんじゃなくてかがくはくぶつかん", "しりつはくぶつかんじゃなくてかがくはくぶつかんです", "市立博物館じゃなくて科学博物館です", "いえしりつはくぶつかんじゃなくてかがくはくぶつかんです"],
        dictationDisplay: "市立博物館じゃなくて、科学博物館です。",
        lines: [
          { speaker: "A", jp: "すみません。<ruby>博物館<rt>はくぶつかん</rt></ruby>はどこですか？", vi: "Xin lỗi. Bảo tàng ở đâu ạ?" },
          { speaker: "B", jp: "<ruby>博物館<rt>はくぶつかん</rt></ruby>？<ruby>市立博物館<rt>しりつはくぶつかん</rt></ruby>ですか？", vi: "Bảo tàng? Bảo tàng thành phố à?" },
          { speaker: "A", jp: "いえ、<ruby>市立博物館<rt>しりつはくぶつかん</rt></ruby>じゃなくて<ruby>科学博物館<rt>かがくはくぶつかん</rt></ruby>です。", vi: "Không, không phải bảo tàng thành phố mà là Bảo tàng Khoa học." },
          { speaker: "B", jp: "ああ、<ruby>科学博物館<rt>かがくはくぶつかん</rt></ruby>は、ここをまっすぐ<ruby>行<rt>い</rt></ruby>って、<ruby>橋<rt>はし</rt></ruby>を<ruby>渡<rt>わた</rt></ruby>って、すぐ<ruby>右<rt>みぎ</rt></ruby>に<ruby>曲<rt>ま</rt></ruby>がったところにあります。", vi: "À, đi thẳng chỗ này, băng qua cầu, ngay chỗ rẽ phải là tới." },
          { speaker: "A", jp: "えっと、<ruby>橋<rt>はし</rt></ruby>を<ruby>渡<rt>わた</rt></ruby>って、<ruby>右<rt>みぎ</rt></ruby>ですね。", vi: "Ừm, qua cầu rồi rẽ phải đúng không ạ?" },
          { speaker: "B", jp: "はい、そうです。", vi: "Vâng, đúng vậy." },
          { speaker: "A", jp: "ありがとうございます。", vi: "Cảm ơn nhiều." }
        ],
        note: "Mẫu cực hay cho N3: V-たところにあります (nằm ở chỗ vừa làm V)."
      },
      {
        id: "tr11",
        group: "Bài 6 · Hỏi Đường Qua Điện Thoại (Cắt Nhỏ Shadowing)",
        title: "Track 06-12 · Gọi điện cho cửa hàng Bagus từ cửa Bắc ga Sakura",
        context: "Track dài gần 1 phút — luyện bắt mốc liên tiếp.",
        file: "Y_[06-12]_kiku.mp3",
        shadowFocus: "KHÔNG nhại cả bài! Mở Script, bấm loa và chỉ nhại 2 câu cuối (~10 giây): 'そうすると、黒いビルが見えます。その隣です。'",
        blindQuestion: "Cửa hàng nằm ngay sát tòa nhà nào?",
        blindChoices: [
          { label: "Sát cạnh tòa nhà màu đen", correct: true },
          { label: "Sát cạnh tòa nhà màu trắng", correct: false },
          { label: "Đối diện cổng chùa", correct: false }
        ],
        dictationPrompt: "Gõ lại câu ('Đi vậy sẽ thấy tòa nhà màu đen'):",
        dictationAccepted: ["そうするとくろいびるがみえます", "そうすると黒いビルが見えます"],
        dictationDisplay: "そうすると、黒いビルが見えます。",
        lines: [
          { speaker: "A", jp: "はい。アジア<ruby>食材<rt>しょくざい</rt></ruby>バグースです。", vi: "Vâng, cửa hàng thực phẩm châu Á Bagus xin nghe." },
          { speaker: "B", jp: "すみません。そちらに<ruby>行<rt>い</rt></ruby>きたいんですが、どう<ruby>行<rt>い</rt></ruby>ったらいいですか？<ruby>今<rt>いま</rt></ruby>、さくら<ruby>駅<rt>えき</rt></ruby>の<ruby>北口<rt>きたぐち</rt></ruby>にいます。", vi: "Xin lỗi, tôi muốn đến đó thì đi thế nào ạ? Giờ tôi ở cửa Bắc ga Sakura." },
          { speaker: "A", jp: "<ruby>駅<rt>えき</rt></ruby>の<ruby>北口<rt>きたぐち</rt></ruby>ですね。<ruby>駅<rt>えき</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>の<ruby>道<rt>みち</rt></ruby>を<ruby>渡<rt>わた</rt></ruby>って、<ruby>銀行<rt>ぎんこう</rt></ruby>とコンビニの<ruby>間<rt>あいだ</rt></ruby>の<ruby>道<rt>みち</rt></ruby>をまっすぐ<ruby>行<rt>い</rt></ruby>ってください。", vi: "Cửa Bắc ga nhỉ. Băng qua đường trước ga rồi đi thẳng con đường giữa ngân hàng và combini." },
          { speaker: "B", jp: "はい。", vi: "Vâng." },
          { speaker: "A", jp: "それから、1つ<ruby>目<rt>め</rt></ruby>の<ruby>信号<rt>しんごう</rt></ruby>を<ruby>右<rt>みぎ</rt></ruby>に<ruby>曲<rt>ま</rt></ruby>がってください。", vi: "Sau đó rẽ phải ở đèn giao thông thứ 1." },
          { speaker: "B", jp: "<ruby>右<rt>みぎ</rt></ruby>ですね。", vi: "Bên phải nhỉ." },
          { speaker: "A", jp: "はい。その<ruby>道<rt>みち</rt></ruby>をまっすぐ<ruby>行<rt>い</rt></ruby>って、2つ<ruby>目<rt>め</rt></ruby>の<ruby>角<rt>かど</rt></ruby>を<ruby>左<rt>ひだり</rt></ruby>に<ruby>曲<rt>ま</rt></ruby>がってください。", vi: "Vâng, đi thẳng rồi rẽ trái ở góc thứ 2." },
          { speaker: "B", jp: "はい。", vi: "Vâng." },
          { speaker: "A", jp: "そうすると、<ruby>黒<rt>くろ</rt></ruby>いビルが<ruby>見<rt>み</rt></ruby>えます。その<ruby>隣<rt>となり</rt></ruby>です。", vi: "Rồi sẽ thấy tòa nhà màu đen. Ngay sát bên cạnh ạ." },
          { speaker: "B", jp: "<ruby>黒<rt>くろ</rt></ruby>いビルの<ruby>隣<rt>となり</rt></ruby>ですね。わかりました。ありがとうございます。", vi: "Cạnh tòa nhà đen. Tôi hiểu rồi, cảm ơn ạ." },
          { speaker: "A", jp: "お<ruby>待<rt>ま</rt></ruby>ちしております。", vi: "Chúng tôi rất mong được đón tiếp quý khách." }
        ],
        note: "Lưu ý kính ngữ nghe nhiều trong shop/công ty: お待ちしております。"
      },
      {
        id: "tr12",
        group: "Bài 6 · Hội Thoại Tiền Bối – Hậu Bối (Cắt Nhỏ Shadowing)",
        title: "Track 06-13 · Tiền bối Saito chở Loh về nhà",
        context: "Tình huống thực tế với tiền bối công ty — chú ý cách chỉ mốc nhà và chào tạm biệt.",
        file: "Y_[06-13]_kaiwa.mp3",
        shadowFocus: "KHÔNG nhại cả bài! Chỉ nhại 2 câu chỉ mốc nhà của Loh (~10 giây): 'この先に、白くて大きな家があります。その角を右に入ってください。'",
        blindQuestion: "Nhà của Loh nằm ở gần địa điểm nào?",
        blindChoices: [
          { label: "Gần trường cấp 3 Kojima (小島高校)", correct: true },
          { label: "Gần cửa Bắc ga Sakura", correct: false },
          { label: "Cạnh công viên Tachibana", correct: false }
        ],
        dictationPrompt: "Gõ lại câu ('Phía trước có ngôi nhà trắng lớn'):",
        dictationAccepted: ["このさきにしろくておおきないえがあります", "この先に白くて大きないえがあります", "この先に白くて大きな家があります"],
        dictationDisplay: "この先に、白くて大きな家があります。",
        lines: [
          { speaker: "斉藤", jp: "ローさん、<ruby>今<rt>いま</rt></ruby>、<ruby>帰<rt>かえ</rt></ruby>る？", vi: "Loh ơi, giờ cậu về à?" },
          { speaker: "ロー", jp: "はい。", vi: "Vâng ạ." },
          { speaker: "斉藤", jp: "<ruby>家<rt>いえ</rt></ruby>はどの<ruby>辺<rt>へん</rt></ruby>？", vi: "Nhà cậu ở khu nào?" },
          { speaker: "ロー", jp: "<ruby>小島町<rt>こじまちょう</rt></ruby>です。<ruby>小島高校<rt>こじまこうこう</rt></ruby>の<ruby>近<rt>ちか</rt></ruby>くです。", vi: "Ở Kojima-cho, gần trường cấp 3 Kojima ạ." },
          { speaker: "斉藤", jp: "じゃあ、<ruby>車<rt>くるま</rt></ruby>で<ruby>家<rt>いえ</rt></ruby>まで<ruby>送<rt>おく</rt></ruby>るよ。", vi: "Vậy tôi chở cậu về bằng ô tô nhé." },
          { speaker: "ロー", jp: "あー、すみません。ありがとうございます。", vi: "Ôi, phiền anh quá. Em cảm ơn ạ." },
          { speaker: "斉藤", jp: "もうすぐ<ruby>小島高校<rt>こじまこうこう</rt></ruby>だけど……。", vi: "Sắp tới trường cấp 3 Kojima rồi này..." },
          { speaker: "ロー", jp: "あ、<ruby>次<rt>つぎ</rt></ruby>の<ruby>信号<rt>しんごう</rt></ruby>を<ruby>左<rt>ひだり</rt></ruby>に<ruby>曲<rt>ま</rt></ruby>がってください。", vi: "À, anh rẽ trái ở đèn giao thông tiếp theo giúp em." },
          { speaker: "斉藤", jp: "<ruby>信号<rt>しんごう</rt></ruby>を<ruby>左<rt>ひだり</rt></ruby>ね。", vi: "Đèn giao thông rẽ trái nhỉ." },
          { speaker: "ロー", jp: "この<ruby>先<rt>さき</rt></ruby>に、<ruby>白<rt>しろ</rt></ruby>くて<ruby>大<rt>おお</rt></ruby>きな<ruby>家<rt>いえ</rt></ruby>があります。その<ruby>角<rt>かど</rt></ruby>を<ruby>右<rt>みぎ</rt></ruby>に<ruby>入<rt>はい</rt></ruby>ってください。", vi: "Phía trước có ngôi nhà trắng lớn. Anh rẽ phải vào góc đó giúp em." },
          { speaker: "斉藤", jp: "OK。", vi: "OK." },
          { speaker: "ロー", jp: "あ、ここでいいです。", vi: "À, ở đây được rồi ạ." },
          { speaker: "斉藤", jp: "え、ここ？", vi: "Ơ, đây à?" },
          { speaker: "ロー", jp: "はい。ここです。<ruby>今日<rt>きょう</rt></ruby>は、ありがとうございました。", vi: "Vâng, ở đây ạ. Hôm nay em cảm ơn anh nhiều." },
          { speaker: "斉藤", jp: "じゃ、お<ruby>疲<rt>つか</rt></ruby>れさま。お<ruby>休<rt>やす</rt></ruby>み。", vi: "Vậy vất vả rồi. Ngủ ngon nhé." },
          { speaker: "ロー", jp: "お<ruby>休<rt>やす</rt></ruby>みなさい。<ruby>失礼<rt>しつれい</rt></ruby>します。", vi: "Chúc anh ngủ ngon. Em xin phép ạ." }
        ],
        note: "Câu cực thực tế khi đi nhờ xe/taxi Nhật:「あ、ここでいいです。」(Cho em xuống ở đây được rồi ạ)."
      }
    ]
  },

  reflexSession: {
    eyebrow: "CA 4 · 30 PHÚT · ĐẤU TRƯỜNG PHẢN XẠ NGHIÊM NGẶT",
    title: "20 Câu Vá 4 Lỗi Ngày 02 + Khu Phố, Chỉ Đường & IT",
    subtitle:
      "Chặn chặt mọi bẫy lặp lại từ Ngày 02 (4人, それに, dấu phẩy sau が, ロギング≠ログイン) và phản xạ Bài 5–6 tốc độ thật.",

    drills: [
      {
        id: "ar1", round: "Vòng 1 · Vá 4 lỗi thật Ngày 02",
        vi: "Phát triển nhóm 4 người tuy đã vất vả nhưng đã rất vui và đã là một bài học quý (hoặc học được nhiều điều).",
        hint: "4人の (よにんの) · 大変でしたが、 (dấu phẩy!) · 勉強になりました / いろいろなことが学べました.",
        modelHtml: "4<ruby>人<rt>にん</rt></ruby>のチーム<ruby>開発<rt>かいはつ</rt></ruby>は<ruby>大変<rt>たいへん</rt></ruby>でしたが、とても<ruby>楽<rt>たの</rt></ruby>しくて、<ruby>勉強<rt>べんきょう</rt></ruby>になりました。",
        modelPlain: "4人のチーム開発は大変でしたが、とても楽しくて、勉強になりました。",
        requiredGroups: [["4にん", "4人", "よにん", "四人"], ["たいへんでした", "大変でした"], ["たのしく", "楽しく"], ["べんきょうになりました", "勉強になりました", "まなべました", "学べました"]],
        traps: [
          { pattern: "四の", msg: "Thiếu bộ đếm 人! Phải viết「4人の / 四人の」(よにんの)." },
          { pattern: "大変ですが", msg: "Sai thì! Chuyện đã qua →「大変でしたが、」." },
          { pattern: "大変でしたが。", msg: "Sai dấu câu! Sau「が」nối 2 mệnh đề phải là dấu phẩy「、」, KHÔNG dùng「。」." },
          { pattern: "勉強していました", msg: "Sai nghĩa!「勉強していました」là lúc đó đang ngồi học; tổng kết rút bài học dùng「勉強になりました / 学べました」." }
        ]
      },
      {
        id: "ar2", round: "Vòng 1 · Vá 4 lỗi thật Ngày 02",
        vi: "Tôi thích mùa đông nhất. Vì tôi thích trời lạnh. Hơn nữa, ngủ ngon được.",
        hint: "Kết luận → Lý do 1 (〜ですから) → それに、Lý do 2 (よく眠れますから).",
        modelHtml: "<ruby>冬<rt>ふゆ</rt></ruby>が<ruby>一番<rt>いちばん</rt></ruby><ruby>好<rt>す</rt></ruby>きです。<ruby>寒<rt>さむ</rt></ruby>いのが<ruby>好<rt>す</rt></ruby>きですから。それに、よく<ruby>眠<rt>ねむ</rt></ruby>れますから。",
        modelPlain: "冬が一番好きです。寒いのが好きですから。それに、よく眠れますから。",
        requiredGroups: [["ふゆ", "冬"], ["すき", "好き"], ["ですから"], ["それに"], ["ねむれます", "眠れます"]],
        traps: [
          { pattern: "好きです。それに", msg: "Lỗi Ngày 02! KHÔNG đặt「それに」ngay sau kết luận — phải có Lý do 1 (〜ですから) trước." }
        ]
      },
      {
        id: "ar3", round: "Vòng 1 · Vá 4 lỗi thật Ngày 02",
        vi: "Tự phát triển Web app tuy đã rất vất vả, nhưng tôi đã học được nhiều điều.",
        hint: "Chú ý dấu phẩy「、」sau 大変でしたが và trợ từ が trước 学べました!",
        modelHtml: "<ruby>自分<rt>じぶん</rt></ruby>でWebアプリを<ruby>開発<rt>かいはつ</rt></ruby>するのはとても<ruby>大変<rt>たいへん</rt></ruby>でしたが、いろいろなことが<ruby>学<rt>まな</rt></ruby>べました。",
        modelPlain: "自分でWebアプリを開発するのはとても大変でしたが、いろいろなことが学べました。",
        requiredGroups: [["じぶん", "自分"], ["webアプリ", "ウェブアプリ"], ["たいへんでしたが", "大変でしたが"], ["がまなべました", "が学べました", "べんきょうになりました", "勉強になりました"]],
        traps: [
          { pattern: "大変でしたが。", msg: "Lỗi Ngày 02! Sau「が」phải là dấu phẩy「、」, KHÔNG dùng dấu chấm「。」." },
          { pattern: "ことを学べました", msg: "Chuẩn JLPT N3/N2 với thể khả năng「学べました」ưu tiên trợ từ「が」(ことが学べました)." },
          { pattern: "大変ですが", msg: "Sai thì! Dùng quá khứ「大変でしたが、」." }
        ]
      },
      {
        id: "ar4", round: "Vòng 1 · Vá 4 lỗi thật Ngày 02",
        vi: "Không phải tính năng ghi log (logging), mà là việc triển khai code tính năng đăng nhập (login) đã xong rồi ạ.",
        hint: "ロギングじゃなくて、ログイン機能の実装が終わりました。",
        modelHtml: "ロギングじゃなくて、ログイン<ruby>機能<rt>きのう</rt></ruby>の<ruby>実装<rt>じっそう</rt></ruby>が<ruby>終<rt>お</rt></ruby>わりました。",
        modelPlain: "ロギングじゃなくて、ログイン機能の実装が終わりました。",
        requiredGroups: [["ろぎんぐ", "ロギング"], ["じゃなくて", "ではなくて"], ["ろぐいん", "ログイン"], ["じっそう", "実装"], ["おわり", "終わり"]],
        traps: [
          { pattern: "ロギング機能が終わ", msg: "Nhầm Katakana! Đăng nhập là「ログイン」, không phải「ロギング」." }
        ]
      },
      {
        id: "ar5", round: "Vòng 1 · Vá 4 lỗi thật Ngày 02",
        vi: "Anh/chị tiền bối ơi, em muốn hỏi về môi trường phát triển, em hỏi bây giờ có được không ạ?",
        hint: "先輩、開発環境について質問したいんですが、今よろしいでしょうか。",
        modelHtml: "<ruby>先輩<rt>せんぱい</rt></ruby>、<ruby>開発環境<rt>かいはつかんきょう</rt></ruby>について<ruby>質問<rt>しつもん</rt></ruby>したいんですが、<ruby>今<rt>いま</rt></ruby>よろしいでしょうか。",
        modelPlain: "先輩、開発環境について質問したいんですが、今よろしいでしょうか。",
        requiredGroups: [["せんぱい", "先輩"], ["かいはつかんきょう", "開発環境"], ["について"], ["んですが", "のですが"], ["よろしい", "いいですか"]],
        traps: [
          { pattern: "先輩は", msg: "Gọi người nghe chỉ dùng「先輩、」, cấm thêm「は」!" },
          { pattern: "ITについて", msg: "Quá chung chung! Dùng từ cụ thể「開発環境について」." },
          { pattern: "んですが。", msg: "Sau「んですが」phải dùng dấu phẩy「、」, không dùng dấu chấm「。」." }
        ]
      },

      {
        id: "ar6", round: "Vòng 2 · Khu phố & Tính chất (Bài 5)",
        vi: "Khu phố này rất náo nhiệt và tiện lợi, nhưng hơi ít cây xanh.",
        hint: "にぎやかで便利です + が、/ けど、緑がちょっと少ないです。",
        modelHtml: "この<ruby>町<rt>まち</rt></ruby>はとてもにぎやかで<ruby>便利<rt>べんり</rt></ruby>ですが、<ruby>緑<rt>みどり</rt></ruby>がちょっと<ruby>少<rt>すく</rt></ruby>ないです。",
        modelPlain: "この町はとてもにぎやかで便利ですが、緑がちょっと少ないです。",
        requiredGroups: [["まち", "町"], ["にぎやかで"], ["べんり", "便利"], ["みどり", "緑"], ["すくない", "少ない"]],
        traps: [
          { pattern: "にぎやかくて", msg: "Tính từ な nối bằng「で」: にぎやかで." },
          { pattern: "ですが。", msg: "Dùng dấu phẩy「、」sau「ですが」." }
        ]
      },
      {
        id: "ar7", round: "Vòng 2 · Khu phố & Tính chất (Bài 5)",
        vi: "Con người thân thiện và dễ sống. Hơn nữa, phong cảnh đẹp.",
        hint: "人がやさしくて、住みやすいです。それに、景色がきれいです。",
        modelHtml: "<ruby>人<rt>ひと</rt></ruby>がやさしくて、<ruby>住<rt>す</rt></ruby>みやすいです。それに、<ruby>景色<rt>けしき</rt></ruby>がきれいです。",
        modelPlain: "人がやさしくて、住みやすいです。それに、景色がきれいです。",
        requiredGroups: [["ひと", "人"], ["やさしく", "優しく"], ["すみやすい", "住みやすい"], ["それに"], ["けしき", "景色"]],
        traps: [
          { pattern: "形式", msg: "Phong cảnh là「景色」(けしき), KHÔNG phải「形式」(けいしき)!" }
        ]
      },
      {
        id: "ar8", round: "Vòng 2 · Khu phố & Tính chất (Bài 5)",
        vi: "Ở đây là nông thôn nên cuộc sống thong thả, nhưng xe buýt ít và hơi bất tiện.",
        hint: "田舎で (bẫy đọc いなか!) + 少なくて、ちょっと不便です.",
        modelHtml: "ここは<ruby>田舎<rt>いなか</rt></ruby>でのんびりしていますが、バスが<ruby>少<rt>すく</rt></ruby>なくて、ちょっと<ruby>不便<rt>ふべん</rt></ruby>です。",
        modelPlain: "ここは田舎でのんびりしていますが、バスが少なくて、ちょっと不便です。",
        requiredGroups: [["いなか", "田舎"], ["バス", "ばす"], ["すくなく", "少なく"], ["ふべん", "不便"]],
        traps: [
          { pattern: "田舎くて", msg: "Danh từ nối thuận bằng「で」: 田舎で." }
        ]
      },
      {
        id: "ar9", round: "Vòng 2 · Khu phố & Tính chất (Bài 5)",
        vi: "Là thành phố lớn nhưng nhiều cây xanh nhỉ.",
        hint: "都会だけど (bắt buộc có だ!), 緑が多いですね。",
        modelHtml: "<ruby>都会<rt>とかい</rt></ruby>だけど、<ruby>緑<rt>みどり</rt></ruby>が<ruby>多<rt>おお</rt></ruby>いですね。",
        modelPlain: "都会だけど、緑が多いですね。",
        requiredGroups: [["とかい", "都会"], ["だけど", "ですが"], ["みどり", "緑"], ["おおい", "多い"]],
        traps: [
          { pattern: "都会けど", msg: "Sau danh từ「都会」trước「けど」bắt buộc có「だ」→「都会だけど」!" }
        ]
      },
      {
        id: "ar10", round: "Vòng 2 · Khu phố & Tính chất (Bài 5)",
        vi: "Tòa nhà cũ nhưng rẻ và tốt lắm.",
        hint: "建物は古いけど、安くていいです。",
        modelHtml: "<ruby>建物<rt>たてもの</rt></ruby>は<ruby>古<rt>ふる</rt></ruby>いけど、<ruby>安<rt>やす</rt></ruby>くていいです。",
        modelPlain: "建物は古いけど、安くていいです。",
        requiredGroups: [["たてもの", "建物"], ["ふるい", "古い"], ["けど", "ですが"], ["やすく", "安く"], ["いい", "よく"]],
        traps: [
          { pattern: "古いだけど", msg: "Sau tính từ い không chèn「だ」→「古いけど」." }
        ]
      },
      {
        id: "ar11", round: "Vòng 2 · Khu phố & Tính chất (Bài 5)",
        vi: "Nơi đây vị trí hơi bất tiện nhưng đẹp đấy.",
        hint: "場所は不便だけど、きれいですよ。",
        modelHtml: "<ruby>場所<rt>ばしょ</rt></ruby>は<ruby>不便<rt>ふべん</rt></ruby>だけど、きれいですよ。",
        modelPlain: "場所は不便だけど、きれいですよ。",
        requiredGroups: [["ばしょ", "場所"], ["ふべん", "不便"], ["だけど", "ですが"], ["きれい", "綺麗"]],
        traps: [
          { pattern: "不便けど", msg: "Sau tính từ な bắt buộc thêm「だ」→「不便だけど」!" }
        ]
      },
      {
        id: "ar12", round: "Vòng 2 · Khu phố & Tính chất (Bài 5)",
        vi: "Trên màn hình này bạn có thể xác nhận tiến độ công việc.",
        hint: "この画面で、進捗を確認することができます。",
        modelHtml: "この<ruby>画面<rt>がめん</rt></ruby>で、<ruby>進捗<rt>しんちょく</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>することができます。",
        modelPlain: "この画面で、進捗を確認することができます。",
        requiredGroups: [["がめん", "画面"], ["しんちょく", "進捗"], ["かくにんする", "確認する"], ["ことができます"]],
        traps: [
          { pattern: "確認しますことができます", msg: "Trước「ことができます」dùng thể từ điển「確認する」, không dùng ます." }
        ]
      },
      {
        id: "ar13", round: "Vòng 2 · Khu phố & Tính chất (Bài 5)",
        vi: "Ở công viên này quanh năm có thể ngắm nhiều loại hoa.",
        hint: "この公園では一年中、いろいろな花を見ることができます。",
        modelHtml: "この<ruby>公園<rt>こうえん</rt></ruby>では<ruby>一年中<rt>いちねんじゅう</rt></ruby>、いろいろな<ruby>花<rt>はな</rt></ruby>を<ruby>見<rt>み</rt></ruby>ることができます。",
        modelPlain: "この公園では一年中、いろいろな花を見ることができます。",
        requiredGroups: [["こうえん", "公園"], ["いちねんじゅう", "一年中"], ["はな", "花"], ["みることができます", "見ることができます"]],
        traps: [
          { pattern: "見ますことができます", msg: "Dùng thể từ điển「見る + ことができます」." }
        ]
      },

      {
        id: "ar14", round: "Vòng 3 · Chỉ đường & IT Công sở (Bài 6)",
        vi: "Xin lỗi, tôi muốn đến bưu điện thì đi như thế nào ạ?",
        hint: "すみません。郵便局はどう行ったらいいですか。",
        modelHtml: "すみません。<ruby>郵便局<rt>ゆうびんきょく</rt></ruby>はどう<ruby>行<rt>い</rt></ruby>ったらいいですか。",
        modelPlain: "すみません。郵便局はどう行ったらいいですか。",
        requiredGroups: [["ゆうびんきょく", "郵便局"], ["どういったら", "どう行ったら"]],
        traps: []
      },
      {
        id: "ar15", round: "Vòng 3 · Chỉ đường & IT Công sở (Bài 6)",
        vi: "Hãy đi thẳng con đường này rồi rẽ trái ở đèn giao thông thứ 2.",
        hint: "この道をまっすぐ行って、2つ目の信号を左に曲がってください。",
        modelHtml: "この<ruby>道<rt>みち</rt></ruby>をまっすぐ<ruby>行<rt>い</rt></ruby>って、2つ<ruby>目<rt>め</rt></ruby>の<ruby>信号<rt>しんごう</rt></ruby>を<ruby>左<rt>ひだり</rt></ruby>に<ruby>曲<rt>ま</rt></ruby>がってください。",
        modelPlain: "この道をまっすぐ行って、2つ目の信号を左に曲がってください。",
        requiredGroups: [["みち", "道"], ["まっすぐ"], ["いって", "行って"], ["2つめ", "2つ目", "ふたつめ", "二つ目"], ["しんごうを", "信号を"], ["ひだりに", "左に"], ["まがって", "曲がって"]],
        traps: [
          { pattern: "信号に左", msg: "Sai trợ từ! Điểm mốc dùng「を」(信号を), hướng rẽ dùng「に」(左に)." },
          { pattern: "信号で左", msg: "Sai trợ từ! Điểm mốc dùng「を」(信号を), không dùng「で」." }
        ]
      },
      {
        id: "ar16", round: "Vòng 3 · Chỉ đường & IT Công sở (Bài 6)",
        vi: "Không phải đèn giao thông thứ 1 mà là cái thứ 2 ạ.",
        hint: "1つ目じゃなくて、2つ目です。",
        modelHtml: "1つ<ruby>目<rt>め</rt></ruby>じゃなくて、2つ<ruby>目<rt>め</rt></ruby>です。",
        modelPlain: "1つ目じゃなくて、2つ目です。",
        requiredGroups: [["1つめ", "1つ目", "ひとつめ", "一つ目"], ["じゃなくて", "ではなくて"], ["2つめ", "2つ目", "ふたつめ", "二つ目"]],
        traps: []
      },
      {
        id: "ar17", round: "Vòng 3 · Chỉ đường & IT Công sở (Bài 6)",
        vi: "Hãy băng qua cầu rồi rẽ phải ngay ở góc đường đó.",
        hint: "橋を渡って、すぐその角を右に曲がってください。",
        modelHtml: "<ruby>橋<rt>はし</rt></ruby>を<ruby>渡<rt>わた</rt></ruby>って、すぐその<ruby>角<rt>かど</rt></ruby>を<ruby>右<rt>みぎ</rt></ruby>に<ruby>曲<rt>ま</rt></ruby>がってください。",
        modelPlain: "橋を渡って、すぐその角を右に曲がってください。",
        requiredGroups: [["はしを", "橋を"], ["わたって", "渡って"], ["かどを", "角を"], ["みぎに", "右に"]],
        traps: [
          { pattern: "橋に渡", msg: "Sai trợ từ! Băng qua cầu dùng「橋を渡って」." },
          { pattern: "角に右", msg: "Sai trợ từ! Điểm mốc rẽ dùng「角を右に」." }
        ]
      },
      {
        id: "ar18", round: "Vòng 3 · Chỉ đường & IT Công sở (Bài 6)",
        vi: "Nằm ở con đường giữa ngân hàng và cửa hàng tiện lợi, ngay cạnh tòa nhà màu đen.",
        hint: "銀行とコンビニの間の道です。黒いビルの隣です。",
        modelHtml: "<ruby>銀行<rt>ぎんこう</rt></ruby>とコンビニの<ruby>間<rt>あいだ</rt></ruby>の<ruby>道<rt>みち</rt></ruby>です。<ruby>黒<rt>くろ</rt></ruby>いビルの<ruby>隣<rt>となり</rt></ruby>です。",
        modelPlain: "銀行とコンビニの間の道です。黒いビルの隣です。",
        requiredGroups: [["ぎんこう", "銀行"], ["コンビニ", "こんびに"], ["あいだ", "間"], ["くろい", "黒い"], ["となり", "隣"]],
        traps: []
      },
      {
        id: "ar19", round: "Vòng 3 · Chỉ đường & IT Công sở (Bài 6)",
        vi: "[Phỏng vấn] Ở trước có ngôi nhà trắng lớn. Rẽ phải vào góc đó là tới (tới nơi: ここでいいです).",
        hint: "この先に白くて大きな家があります。その角を右に入ってください。",
        modelHtml: "この<ruby>先<rt>さき</rt></ruby>に<ruby>白<rt>しろ</rt></ruby>くて<ruby>大<rt>おお</rt></ruby>きな<ruby>家<rt>いえ</rt></ruby>があります。その<ruby>角<rt>かど</rt></ruby>を<ruby>右<rt>みぎ</rt></ruby>に<ruby>入<rt>はい</rt></ruby>ってください。",
        modelPlain: "この先に白くて大きな家があります。その角を右に入ってください。",
        requiredGroups: [["しろくて", "白くて"], ["おおき", "大き"], ["かどを", "角を"], ["みぎに", "右に"], ["はいって", "入って"]],
        traps: [
          { pattern: "白いで", msg: "Tính từ い nối thuận bằng「くて」: 白くて." },
          { pattern: "角に右", msg: "Điểm mốc rẽ dùng「角を右に」." }
        ]
      },
      {
        id: "ar20", round: "Vòng 3 · Chỉ đường & IT Công sở (Bài 6)",
        vi: "[Công sở IT] Em đang tìm nguyên nhân lỗi thì muốn nhờ anh/chị xác nhận một chút được không ạ?",
        hint: "エラーの原因を調べているんですが、少し確認していただけますか。",
        modelHtml: "エラーの<ruby>原因<rt>げんいん</rt></ruby>を<ruby>調<rt>しら</rt></ruby>べているんですが、<ruby>少<rt>すこ</rt></ruby>し<ruby>確認<rt>かくにん</rt></ruby>していただけますか。",
        modelPlain: "エラーの原因を調べているんですが、少し確認していただけますか。",
        requiredGroups: [["エラー", "えらー", "バグ"], ["げんいん", "原因"], ["しらべて", "調べて"], ["んですが", "のですが"], ["いただけますか", "いただけませんか"]],
        traps: [
          { pattern: "んですが。", msg: "Dùng dấu phẩy「、」sau「んですが」." },
          { pattern: "確認しましょう", msg: "Không dùng「〜しましょう」khi nhờ senpai kiểm tra!" }
        ]
      }
    ]
  }
};
