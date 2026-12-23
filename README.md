# Thiệp Mời Lễ Tốt Nghiệp — Vũ Văn Phúc (2022 – 2026)

Trang web thiệp mời dự lễ tốt nghiệp online được thiết kế theo phong cách trang trọng, thanh lịch, tối ưu **mobile-first**, xây dựng bằng **HTML5 / CSS3 / JavaScript thuần** (không cần bước build, deploy thẳng lên Vercel).

## 1. Cấu trúc thư mục

```text
THUMOILETOTNGHIEP/
├── index.html                    # Cấu trúc trang & nội dung thiệp mời
├── styles.css                    # Giao diện, bảng màu, font chữ & responsive
├── script.js                     # Đếm ngược, Lightbox, Calendar, nhạc nền
├── vercel.json                   # Cấu hình deploy tĩnh tối ưu cho Vercel
└── assets/
    ├── images/
    │   ├── hero-graduation.jpg   # Ảnh đại diện tốt nghiệp (khung vòm đầu trang)
    │   ├── gallery-1.jpg         # Ảnh kỷ niệm 1 (dọc 3:4)
    │   ├── gallery-2.jpg         # Ảnh kỷ niệm 2 (ngang 4:3)
    │   ├── gallery-3.jpg         # Ảnh kỷ niệm 3 (dọc 3:4)
    │   ├── gallery-4.jpg         # Ảnh kỷ niệm 4 (ngang 4:3)
    │   ├── gallery-5.jpg         # Ảnh kỷ niệm 5 (ngang 4:3)
    │   └── gallery-6.jpg         # Ảnh kỷ niệm 6 (dọc 3:4)
    └── audio/
        └── background.mp3        # (Tuỳ chọn) File nhạc nền MP3 của bạn
```

## 2. Cách thay thông tin & ảnh cá nhân

- **Thay ảnh:** Ghi đè ảnh cá nhân/ảnh kỷ yếu của bạn vào thư mục `assets/images/` theo đúng tên file (hoặc sửa đường dẫn `src="..."` trong `index.html`).
- **Thay ngày giờ / số điện thoại / link Google Calendar:** Chỉnh đối tượng `EVENT_CONFIG` ngay đầu file `script.js` và các dòng tương ứng trong `index.html`.
- **Thay bản đồ nhúng (nếu khác cơ sở 54 Triều Khúc):**
  1. Mở link Google Maps địa điểm của bạn.
  2. Chọn **Chia sẻ (Share)** → **Nhúng bản đồ (Embed a map)** → **Sao chép HTML**.
  3. Thay giá trị `src="..."` trong thẻ `<iframe>` tại phần `#details` của `index.html`.
- **Thay nhạc nền:** Đặt file MP3 nhẹ nhàng vào `assets/audio/background.mp3`, sau đó mở `script.js` và điền `musicFile: 'assets/audio/background.mp3'`. Nếu để trống, trang tự động phát giai điệu piano nhẹ nhàng bằng Web Audio API (không lỗi 404).

## 3. Chạy thử trên máy tính

Chỉ cần nhấp đúp mở `index.html` bằng trình duyệt, hoặc dùng Live Server trong VS Code.

## 4. Deploy lên Vercel

1. Đưa thư mục dự án lên GitHub.
2. Vào [vercel.com](https://vercel.com) → **Add New Project** → chọn repository.
3. Giữ nguyên cấu hình mặc định (**Framework Preset: Other**, **Build Command: để trống**, **Output Directory: để trống**) → nhấn **Deploy**.
