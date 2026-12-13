# QUY TẮC LƯU TRỮ VĨNH VIỄN CÁC NGÀY HỌC (JISSEN ARCHIVE)

Hệ thống được thiết kế theo nguyên tắc **chỉ tích lũy thêm, tuyệt đối không xóa hay ghi đè dữ liệu ngày cũ**, để sau **52 tuần (365 ngày) tryhard lên thẳng N2 Real (`14/12/2026 → 05/12/2027`)**, toàn bộ thư mục `lo_trinh_6_thang` trở thành một kho tài liệu học tập thực chiến gắn với chính tiến độ và câu tự viết của bạn.

## Cấu trúc lưu trữ vĩnh viễn

1. **Giáo trình từng ngày (`docs/days/day_NNN.js`):**
   - Ngày 001: `docs/days/day_001.js` → đăng ký vào `window.JISSEN_DAYS[1]`
   - Ngày 002: `docs/days/day_002.js` → đăng ký vào `window.JISSEN_DAYS[2]`
   - ...
   - Ngày 365: `docs/days/day_365.js` → đăng ký vào `window.JISSEN_DAYS[365]`
   - Bắt buộc có `meta.dayTitle` (và `meta.totalDays: 365`) để danh sách Kho Lưu Trữ hiển thị rõ chủ đề của từng ngày.

2. **Tiến độ & Câu tự viết từng ngày (`progress/day_NNN.json`):**
   - Mỗi ngày có một file JSON riêng (`progress/day_001.json`, `progress/day_002.json`...) lưu toàn bộ:
     - Từ vựng đã học, kết quả kiểm tra nhớ nghĩa & đọc âm
     - Các câu tự viết cá nhân (`personalOutputs`)
     - Kết quả nghe hiểu, chép chính tả từng track
     - Các câu phản xạ & bản nháp trả lời phỏng vấn
   - Giao diện (`theme`, `showFurigana`, `lastActiveDay`) lưu riêng tại `progress/global_prefs.json`.

3. **Kho âm thanh phòng thu (`audio/`):**
   - Khi mở khóa ngày mới cần track Irodori mới, chỉ **bổ sung thêm** vào `AUDIO_MANIFEST` trong `server.py`, không bao giờ xóa track của các ngày trước.
