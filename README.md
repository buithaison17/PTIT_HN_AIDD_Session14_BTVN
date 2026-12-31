# Quản lý Tiệm Giặt Là Cô Ba

Hệ thống ghi phiếu giặt đơn giản dành cho nhân viên tiệm.

## Cấu trúc dự án
- `server.js`: Backend Node.js & Express.
- `public/index.html`: Frontend React (Single Page Application).
- `shop.db`: Cơ sở dữ liệu SQLite.
- `docs/`: Tài liệu hướng dẫn và nhật ký.

## Yêu cầu hệ thống
- Node.js v22.13 trở lên.

## Cài đặt và Khởi chạy
1. Cài đặt thư viện:
   ```bash
   npm install
   ```
2. Khởi chạy ứng dụng:
   ```bash
   npm start
   ```
3. Truy cập: `http://localhost:5000`

## Cấu hình
- `PORT`: Cổng chạy ứng dụng (Mặc định: 5000).
- `DB_PATH`: Đường dẫn tệp SQLite (Mặc định: `./shop.db`).

## Lịch sử cập nhật (v1.1)
- Sửa lỗi logic tính tổng tiền (Weight * Price).
- Thêm trường Số điện thoại khách hàng.
- Cập nhật tài liệu bàn giao trong thư mục `docs/`.