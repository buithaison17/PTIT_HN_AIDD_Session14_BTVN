# Tài liệu bàn giao dự án: Tiệm Giặt Là Cô Ba

## 1. Tổng quan hệ thống
Ứng dụng quản lý phiếu giặt là đơn giản, cho phép ghi nhận thông tin khách hàng, tính tiền và theo dõi trạng thái đơn hàng.

### Sơ đồ kiến trúc (Mermaid)
```mermaid
graph TD
  User((Nhân viên)) -->|Giao diện Web| Frontend[React SPA - Browser]
  Frontend -->|REST API| Backend[Node.js Express]
  Backend -->|Truy vấn SQL| DB[(SQLite shop.db)]
  
  subgraph "Vòng đời phiếu giặt"
    P1[Tạo phiếu: Pending] --> P2[Xử lý]
    P2 --> P3[Hoàn tất: Done]
  end
```

## 2. Kiểm tra README cũ
Các điểm sai lệch so với thực tế:
- **Cổng (Port):** README ghi 3000, thực tế code dùng 5000.
- **Cơ sở dữ liệu:** README ghi MySQL, thực tế dùng SQLite.
- **Biến môi trường:** Thiếu hướng dẫn về `DB_PATH`.

## 3. Nhật ký thay đổi
- **Sửa lỗi tính tiền:** Thay đổi công thức từ `weight + price_per_kg` thành `weight * price_per_kg` trong `server.js`.
- **Thêm số điện thoại:** Cập nhật Schema DB và UI React để hỗ trợ trường `customer_phone`.

## 4. Nợ kỹ thuật (Technical Debt)
- Chưa có validation dữ liệu đầu vào ở phía Backend (có thể bị SQL Injection nếu không dùng placeholder).
- Giao diện React viết trực tiếp trong HTML (nên tách ra thành dự án React hoàn chỉnh với Vite/CRA).
- Chưa có chức năng xóa hoặc sửa phiếu đã ghi.

## 5. Rủi ro & Lưu ý
- SQLite không hỗ trợ tốt ghi dữ liệu đồng thời (concurrency) nếu tiệm mở rộng nhiều chi nhánh.
- Cần backup tệp `shop.db` thường xuyên.