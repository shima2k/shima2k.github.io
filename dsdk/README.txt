CỔNG TRA CỨU THÍ SINH – HƯỚNG DẪN TRIỂN KHAI

1. CẤU TRÚC
- index.html, styles.css, app.js: giao diện website.
- config.js: cấu hình 4 danh sách và trạng thái mở lớp.
- google-apps-script/Code.gs: API đọc dữ liệu từ Google Sheets.

2. XEM GIAO DIỆN MINH HỌA
Mở index.html bằng trình duyệt. Mặc định demoMode=true và apiUrl="" nên website hiển thị dữ liệu minh họa, chưa đọc dữ liệu thật.

3. KẾT NỐI GOOGLE SHEETS
- Mở Google Sheet dữ liệu, giữ chế độ riêng tư.
- Vào Extensions (Tiện ích mở rộng) > Apps Script.
- Dán toàn bộ nội dung google-apps-script/Code.gs vào trình soạn thảo.
- Thay DAN_ID_GOOGLE_SHEET_VAO_DAY bằng ID trong URL Google Sheets.
- Lưu dự án.
- Deploy > New deployment > chọn Web app.
- Execute as: Me.
- Who has access: Anyone (để website công khai gọi API). Lưu ý: lựa chọn này làm các trường được API cho phép trở thành dữ liệu công khai. Chỉ triển khai khi đơn vị có thẩm quyền đồng ý công bố các thông tin đó.
- Deploy, cấp quyền truy cập khi Google yêu cầu, sao chép URL Web app kết thúc bằng /exec.

4. BẬT API TRÊN WEBSITE
Trong config.js:
apiUrl: "DÁN_URL_WEB_APP_VÀO_ĐÂY",
demoMode: false

5. BẬT/TẮT DANH SÁCH
Trong config.js, mỗi exam có open: 1 hoặc open: 0.
1 = đang mở lớp, cho phép tra cứu.
0 = chưa mở lớp, bấm vào hiện thông báo.
Ví dụ: { id:"tinHocNoiBo", ..., open:0 }

6. LOGO CHÍNH THỨC
Hiện logo là ô chữ NCAC tạm thời. Khi có file logo PNG/JPG chính thức, thay logo-mark trong index.html bằng ảnh logo.

7. LƯU Ý RIÊNG TƯ
- Apps Script chỉ đọc cột A:H, không đọc cột I (SỐ ĐT) và J (GHI CHÚ).
- API chỉ trả họ tên, SBD, ngày sinh, nơi sinh, quê quán, lớp.
- Không đưa dữ liệu cá nhân lên website công khai nếu chưa được đơn vị có thẩm quyền phê duyệt và chưa có cơ sở phù hợp. Có thể cân nhắc chỉ công khai họ tên/SBD/lớp, hoặc giới hạn quyền truy cập.
- Không chia sẻ mật khẩu Google hoặc mã xác thực cho bất kỳ ai.
