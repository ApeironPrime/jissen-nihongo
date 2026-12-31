# QUY CHUẨN SƯ PHẠM BẤT BIẾN (NGÀY 006 → NGÀY 180)

Mục tiêu: Khóa chặt **N3 siêu cứng (`150–170+/180`) + Pass PV IT trước `30/06/2027`** → bật cứng **N2 Real từ `01/07/2027`** → **`130–145/180` JLPT N2 tháng `12/2027`**.

Tài liệu này là chốt chặn bắt buộc phải kiểm tra bằng script **trước khi xuất bản bất kỳ ngày học mới nào** để tuyệt đối không lặp lại lỗi đốt cháy giai đoạn hay lọt từ chưa dạy ở Ca 4.

---

## 1. Luật Khép Kín Từ Vựng Ca 4 (`100% Closed-Loop Production`)
- Mọi từ bắt buộc (`requiredGroups`) ở **Ca 4** phải nằm trong `vocabDeck` lũy kế từ **Ngày `01 → Ngày hiện tại`** hoặc là mẫu ngữ pháp đã dạy chính thức ở **Ca 2**.
- **CẤM tuyệt đối** lôi từ chỉ nằm trong hộp `preVocab` (nghe thụ động Ca 3) sang bắt người học tự nhớ và gõ ở Ca 4.
- Các mảng từ nền N5 còn thiếu (ví dụ: 7 thứ trong tuần `月曜日〜日曜日`, từ chỉ vị trí `上・下・中・外・隣`, đồ vật văn phòng/lớp học cơ bản) phải được đưa **chính thức vào `vocabDeck` Ca 1 của Ngày 06+** trước khi xuất hiện ở câu hỏi phản xạ.

## 2. Luật 1 Phát Ngôn / 1 Hơi Thở Ở Giai Đoạn 1 (Ngày `001–042`)
- Mỗi thẻ Ca 4 ở GĐ1 chỉ là **1 phát ngôn thực tế** đúng vai người học / kỹ sư IT (`12–36 ký tự`, tối đa 1–2 mệnh đề gắn kết tự nhiên).
- **CẤM** ghép 3–4 câu thoại lễ tân rời rạc vào 1 thẻ "Phản xạ `< 3s`" hoặc ghép 2 ý không liên quan vào cùng 1 câu.

## 3. Độ Dốc Tăng Dần 4 Giai Đoạn (Không Đốt Cháy Giai Đoạn)
| Giai đoạn | Ngày học | Chuẩn đầu ra Ca 4 | Mục tiêu trọng tâm |
| :--- | :--- | :--- | :--- |
| **GĐ 1 (N5 → A2)** | `001–020` | Câu đơn & câu ghép 2 vế (`12–36 ký tự`) | Khóa 100% trợ từ, chia thể, từ vựng nền & sinh tồn PV |
| **GĐ 1b (Cuối N4)** | `021–042` | Câu phức 2 vế (`25–42 ký tự`) | Điều kiện, thời gian, lý do, tự/tha động từ, kính ngữ cơ bản |
| **GĐ 2 (N3 + IT)** | `043–105` | Báo cáo 2 câu liên kết (`35–65 ký tự`) | `報連相`, bị động/sai khiến/truyền đạt, kính ngữ hiện trường |
| **GĐ 3–4 (N3 `150+` & PV sâu)** | `106–180` | Phản xạ phỏng vấn nhiều tầng & `深掘り` | Độ trôi chảy, logic đồ án Web/AI, cứu nguy tự nhiên |

## 4. Kiểm Định Kỹ Thuật Bắt Buộc Trước Khi Push
1. **Đáp án Nghe chay Ca 3 (`blindChoices`) & Phân loại `_kiku` vs `_kaiwa`:** chia đều `A / B / C` (`4A · 4B · 4C` với 12 track), không có 2 câu liên tiếp trùng đáp án. Track ngắn (`< 45s`, `_kiku`): Bước 1 Trắc nghiệm + Bước 2 Gõ chép chính tả cả câu. Track hội thoại dài (`≥ 45s`, `_kaiwa` / có `shadowFocus`): Bước 1 Trắc nghiệm ý chính + Bước 2 Trắc nghiệm chi tiết bẫy (`detailChoices`, khác vị trí đáp án với Bước 1, kèm khóa chống đoán mò `4s`).
2. **Định dạng Ca 2:** không để mã biến nội bộ (`p1:`, `ar1:`, `tr10:`) rò ra giao diện; mỗi thẻ `autopsy` là **1 câu đơn 1-đối-1**, `line-height` đủ thoáng cho Furigana (`≥ 2.05`).
3. **Không trùng lặp Ca 4:** `0` câu trùng với các ngày trước và `0` trùng nội bộ.
4. **Kiểm định UI & mã nguồn:** `node --check` pass toàn bộ JS; `check_ui_surface.py` đạt `0 findings` và `global_tabular_nums: true`.
5. **Chấm điểm công bằng:** chấp nhận số thường / số Hán tự / Kanji / Hiragana (nhưng giữ chặt bẫy chữ Hán đồng âm IME và `readingQuiz` thuần Hiragana).

## 5. Quy Chuẩn Chiết Tự Hán Việt & Phông Chữ Tiếng Việt (`100% Per-Kanji Breakdown`)
- **Định dạng bắt buộc** cho mọi từ có Kanji trong `vocabDeck`: `hanViet` là chuỗi âm Hán Việt chuẩn IN HOA (`DỊCH SỞ`, `SĨ DẠNG THƯ`, `TIẾN DUỆ`), và `hanVietDetail` **bắt buộc chiết tự từng chữ Hán một** theo đúng mẫu: `Chữ ÂM_HV (nghĩa gốc) · Chữ ÂM_HV (nghĩa gốc)` (kể cả chữ lặp lại như `日曜日`).
- **Đối chiếu từ điển chuẩn** (`kanji_hack_nao_n1_n5.json` và `finalDBSHanVietSound_Production.sqlite`) — cấm đoán mò âm Hán Việt (`様 = DẠNG`, `捗 = DUỆ`, `賑 = CHẨN`, `差 = SAI`, `昼 = TRÚ`, `机 = KỶ`, `映 = ÁNH`).
- **Cấm gán nhãn Hán Việt giả** cho từ mượn Katakana thuần (`パソコン`, `ボタン`, `ライブラリ`, `ログイン`, `デプロイ`) hoặc trợ từ/phó từ không có Kanji (`〜について`, `〜ですから`, `それに`, `たくさん`, `とりあえず`) — phải để `hanViet: ""` và `hanVietDetail: ""`.
- **Từ thường viết Hiragana nhưng có gốc Kanji hữu ích** (như `ゆうべ ← 昨夜`, `なる ← 成る`, `にぎやか ← 賑やか`, `すばらしい ← 素晴らしい`, `もつ ← 持つ`, `すっぱい ← 酸っぱい`, `つく ← 付く`, `かかる ← 掛かる`, `あと ← 後`) ghi rõ `"(viết Hiragana)"` ở `hanViet` và chiết tự đầy đủ từng Kanji gốc ở `hanVietDetail`.
- **Tách phông chữ JP/VN tuyệt đối:** Mọi chữ tiếng Việt (nhất là nguyên âm dấu chồng `ố, ệ, ự, ắ, ẫ, ứ`) **bắt buộc** dùng `--font-ui` (`Chakra Petch`); `--font-jp` (`Shippori Mincho`) chỉ áp dụng riêng cho ký tự tiếng Nhật (`renderMixedJpText()` / `.hv-kanji`), tuyệt đối cấm đặt cả dòng tiếng Việt lẫn tiếng Nhật vào `.jp`.
