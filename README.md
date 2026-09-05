# 🚀 Nguyễn Mạnh Quyết - Portfolio Website

Trang web hồ sơ năng lực cá nhân (Portfolio Single Page Application) dành cho **Nguyễn Mạnh Quyết** – Sinh viên chuyên ngành **Kỹ thuật Phần mềm / Công nghệ Thông tin** tại **Trường Đại học Công nghệ Đông Á**.

---

## 🌟 Điểm Nổi Bật & Tính Năng Thiết Kế (UI/UX)

1. **Phong cách Hiện Đại & Thân Thiện**:
   - Thiết kế chuẩn Modern IT Portfolio với bảng màu trung tính thanh lịch kết hợp dải màu Soft Blue / Cyan đặc trưng công nghệ.
   - Hiệu ứng chuyển động mượt mà (Smooth scroll, hover micro-interactions, subtle glassmorphism).
   - Tích hợp **Chế độ Sáng / Tối (Light/Dark Mode)** tự động lưu trạng thái vào `localStorage`.

2. **Bố Cục Single Page Application Chuẩn Chỉ**:
   - **Hero Section**: Lời chào thân thiện, chức danh nổi bật, avatar công nghệ tương tác, 2 nút Call-to-Action chính, nút sao chép email & gọi điện 1-click.
   - **Thống Kê Nhanh (Key Metrics)**: Tóm lược 4 chỉ số cốt lõi về học vấn, dự án và thế mạnh.
   - **Về Tôi & Học Vấn (About & Education)**: Câu chuyện nghề nghiệp, tinh thần cầu tiến và dòng thời gian đào tạo tại Đại học Công nghệ Đông Á (2023 - 2028).
   - **Kỹ Năng Kỹ Thuật (Skills Grid)**: Phân loại 6 nhóm rõ ràng (Ngôn ngữ lập trình, Frameworks, CSDL, Tools, Kiến thức cốt lõi & Tiếng Anh chuyên ngành).
   - **Dự Án Tiêu Biểu (Project Showcase & Modal)**: 3 dự án trọng điểm (PetShop Pro với Gemini AI, Web Quản lý Điểm chuẩn 3NF, Mô phỏng Sân khấu 3D OpenGL) kèm **cửa sổ pop-up Modal** hiển thị chi tiết kỹ thuật chuyên sâu.
   - **Liên Hệ & Mạng Xã Hội (Contact & Social Hub)**: Tích hợp đầy đủ Facebook, Instagram, Messenger, Zalo với hiệu ứng hover nhận diện thương hiệu, kèm Form liên hệ có thông báo Toast Notification.
   - **Chân Trang (Footer)** & Nút **Back to Top**.

3. **Công Nghệ Sử Dụng**:
   - HTML5 semantic markup.
   - Tailwind CSS (via CDN) kết hợp cấu hình màu mở rộng.
   - Font: Google Font **Plus Jakarta Sans** & **JetBrains Mono**.
   - Icon: **Font Awesome 6 Pro/Free** & Custom Zalo Vector SVG.
   - Vanilla JavaScript hiện đại (không cần cài đặt thư viện nặng).

---

## 🖼️ Hướng Dẫn Đổi Ảnh

### 1. Đổi Ảnh Đại Diện Cá Nhân (Avatar)
- **Cách 1 (Nhanh nhất - Không cần sửa code)**:
  Copy file ảnh chân dung của bạn vào cùng thư mục `d:\Vibe code\profile\` và đặt tên là:
  `avatar.jpg` (hoặc `avatar.png`). Trang web sẽ **tự động phát hiện và hiển thị ảnh của bạn ngay lập tức**!
- **Cách 2 (Dùng ảnh có tên khác hoặc link online)**:
  Mở file `index.html` tại **dòng 331**, thay thế giá trị trong `src="avatar.jpg"` bằng tên file hoặc link ảnh của bạn:
  ```html
  <img id="user-avatar" src="duong-dan-anh-cua-ban.jpg" alt="Nguyễn Mạnh Quyết" ... />
  ```

### 2. Đổi Ảnh Minh Họa Cho Dự Án (Project Screenshots)
Trong file `index.html`, bạn có thể thay thế phần banner gradient của từng thẻ dự án bằng ảnh chụp màn hình thật:
- **Dự án 1 (PetShop Pro)**: Tìm dòng `818` (phần `<div class="relative h-48 ...">`), chèn ảnh:
  ```html
  <img src="petshop-preview.jpg" alt="PetShop Pro" class="w-full h-48 object-cover" />
  ```
- **Dự án 2 (Quản lý Điểm Sinh viên)**: Tìm dòng `919`.
- **Dự án 3 (Mô phỏng 3D OpenGL)**: Tìm dòng `1020`.

---

## 🖥️ Cách Chạy Thử Nghiệm

### Cách 1: Mở Trực Tiếp (Nhanh nhất)
- Nhấp đúp chuột trực tiếp vào file `index.html` để mở trên bất kỳ trình duyệt nào (Chrome, Edge, Firefox, Brave, Safari).
- Toàn bộ thư viện đều được nhúng CDN nên không cần cài đặt Node.js hay gói phụ thuộc.

### Cách 2: Chạy Qua Local Server (Khuyên dùng)
Nếu bạn có cài Python, Node.js hoặc VS Code Live Server:

**Sử dụng Python:**
```bash
python -m http.server 3000
```
Sau đó mở trình duyệt tại: `http://localhost:3000`

**Sử dụng VS Code Live Server:**
- Nhấp chuột phải vào file `index.html` chọn **"Open with Live Server"**.

---

## 🌐 Hướng Dẫn Triển Khai Lên Mạng Miễn Phí (Deploy)

Bạn có thể đưa trang web này lên Internet hoàn toàn miễn phí chỉ trong 1 - 2 phút qua các dịch vụ sau:

1. **GitHub Pages**:
   - Đẩy mã nguồn lên một GitHub repository (ví dụ: `profile` hoặc `username.github.io`).
   - Vào Settings của repo -> Pages -> Chọn nhánh `main` và thư mục `/root` -> Save.
2. **Vercel / Netlify**:
   - Đăng nhập [Vercel](https://vercel.com) hoặc [Netlify](https://netlify.com).
   - Kéo thả thư mục chứa file `index.html` vào giao diện tải lên là website sẽ online ngay lập tức với tên miền miễn phí dạng `ten-ban.vercel.app`.

---

© 2026 Nguyễn Mạnh Quyết. All rights reserved.
