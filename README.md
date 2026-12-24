# Trang Giới Thiệu Bản Thân (Glassmorphism)

Website giới thiệu bản thân phong cách glassmorphism, responsive cho cả máy tính và điện thoại.

- **Demo:** https://tnzgnkat171.github.io/
- **Công nghệ:** HTML5, Vanilla CSS, Vanilla JavaScript (không cần build/framework)

## Tính năng
- Thẻ header hồ sơ gồm ảnh đại diện, vai trò, liên kết mạng xã hội và thông tin liên hệ (nhấn để sao chép Email/SĐT).
- 4 mục điều hướng chuyển mượt: **Bản thân**, **Học vấn**, **Mục tiêu**, **Sở thích** (hỗ trợ hash URL và phím mũi tên).
- Lưới dự án 2×2 có popup xem chi tiết từng dự án.
- Nút **Tùy chỉnh thông tin** chỉnh sửa trực tiếp trên trình duyệt (lưu bằng `localStorage`).

## Cách gắn tên miền riêng
1. Tạo file `CNAME` ở thư mục gốc chứa tên miền (ví dụ: `tenban.id.vn`).
2. Trỏ DNS bản ghi `A` (hoặc `CNAME` về `tnzgnkat171.github.io`).
3. Vào **Settings → Pages → Custom domain** trên GitHub để hoàn tất và bật **Enforce HTTPS**.
