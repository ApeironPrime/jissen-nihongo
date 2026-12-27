# Ghi Chú Bug & Quy Tắc Cần Áp Dụng Từ Ngày 04

**Cập nhật:** `27/12/2026`

## 1. Bug chấm chính tả (Ca 3) & gõ đáp án (Ca 1/2/4)
- **Triệu chứng A (Kanji bị loại):** Ở Ca 3 `dictationAccepted`, gõ **Kanji đúng** (vd: `人が優しくて、住みやすいです`) bị báo sai vì mảng đáp án chỉ có `人がやさしくて住みやすいです` (thiếu biến thể `優しくて` và các cách trộn Kanji/Hiragana).
- **Cách fix A từ Ngày 04+:**
  - Mọi câu `dictationAccepted` (Ca 3), `accepted` (Ca 1 nhớ nghĩa / Ca 2 drill), và `requiredGroups` (Ca 4) phải **liệt kê đủ cả biến thể thuần Hiragana lẫn biến thể có Kanji chuẩn** (gồm cả từ thường viết Kana nhưng hay chuyển Kanji như `優しくて`, `綺麗`, `賑やか`, `下さい`, `有る/無い`, `分かる/判る`, `行く/来る`, `言う`...).
  - Hoặc bổ sung bảng chuẩn hóa đồng nghĩa Kanji↔Hiragana thông dụng trong `normalizeJp` (trừ bài `readingQuiz` Ca 1 bắt buộc thuần Hiragana).
- **Triệu chứng B (Dictation bắt gõ từ chưa dạy):** Ở Ca 3 `tr10` (`Y_[06-08]_kiku4.mp3`), Bước 2 bắt gõ `市立博物館じゃなくて、科学博物館です。` trong khi `博物館 / 市立博物館 / 科学博物館` chưa hề có trong `vocabDeck` Ca 1.
- **Cách fix B từ Ngày 04+:**
  - **Không bao giờ bắt chép chính tả từ chưa từng xuất hiện ở Ca 1.** **KHÔNG nerf / thu hẹp bộ 45 từ vựng cốt lõi + IT của Ca 1** để chạy theo bài nghe: các từ lõi chung vẫn giữ nguyên ở Ca 1, còn những từ riêng chỉ xuất hiện trong bài nghe (như `市立博物館`, `科学博物館`, tên riêng/địa danh) sẽ hiển thị qua hộp **`Từ mới của Track`** (`preVocab`) kèm Kanji + Hiragana + Hán Việt + nút nghe ngay phía trên Bước 2 của Track đó.

## 1.5. Nâng cấp Telemetry & Tự Động Ghi Dữ Liệu Thực Từ Ngày 04
- **Ghi thêm số liệu chi tiết cho từng câu (`telemetry`):**
  - Thời gian phản xạ (giây từ lúc hiện câu đến lúc bấm kiểm tra) ở Ca 1, Ca 2, Ca 4.
  - Số lần bấm `Gợi ý từ khóa` / `Công thức` / `Mở Script xem trước` trước khi đạt.
  - Lịch sử từng lần gõ sai + câu cuối cùng đã vượt qua ở cả 4 Ca (không chỉ 5 câu Ca 2).
  - Thời gian thực tế học từng Ca (dựa vào timer).
- **Cách agent tự đọc data (tránh copy đoạn tổng kết vô nghĩa):**
  - *Lưu ý kỹ thuật:* GitHub Pages tĩnh chỉ lưu `localStorage` trong trình duyệt người dùng nên agent không tự truy cập được từ xa.
  - **Giải pháp cho Ngày 04+:**
    1. Thêm nút **1-click `Xuất Data Chấm Bài (.json)`** (hoặc gửi file `jissen_day_004.json` tải về) để agent đọc thẳng toàn bộ số liệu đầy đủ.
    2. Nếu chạy local qua `server.py`, web tự sync thẳng vào `progress/day_004.json` — học xong chỉ cần nhắn *"xong ngày 4"* là agent tự mở file phân tích.

## 2. Quy tắc bắt buộc khác cho Ngày 04+
- **Chống lặp Ca 4:**
  - Cấm lặp nguyên văn câu cũ và cấm trùng câu trong cùng 1 ngày.
  - Tối đa 2–3 câu kiểm tra lại lỗi cũ nhưng **đổi hoàn toàn ngữ cảnh/danh từ/động từ**.
  - 17–18/20 câu phải là tình huống mới (bài học hôm đó + tình huống IT thực tế đa dạng).
- **Định nghĩa đúng `けど / だけど / が`:** giải thích là **trái với hình dung / kỳ vọng thông thường (`ギャップ・意外性`)**, không viết hẹp là "1 khen ↔ 1 chê".
- **Chống "chết oan" câu sơ cấp dễ & hỏi xoay vỏ:** lồng phản xạ `< 1s` (`生年月日`, tuổi, giờ giấc, đếm người/vật, số tiền, quê quán) và hỏi đời thường ngắn gọn thay vì kịch bản học vẹt.
- **Giữ nguyên kiểm tra chặt 5 câu tự viết Ca 2 (`minLength`, `requiredGroups`, `traps`) + telemetry v16+.**
