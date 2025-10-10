# 📚 Book Library Manager

Một ứng dụng quản lý thư viện sách được xây dựng với React, TypeScript và Vite. Ứng dụng cho phép bạn thêm, chỉnh sửa, xóa, tìm kiếm và sắp xếp sách một cách dễ dàng.

## ✨ Tính năng

- 📖 **Quản lý sách**: Thêm, chỉnh sửa và xóa sách
- 🔍 **Tìm kiếm**: Tìm kiếm sách theo tên hoặc tác giả
- 🏷️ **Lọc theo thể loại**: Lọc sách theo các thể loại khác nhau
- 📊 **Sắp xếp**: Sắp xếp sách theo tên hoặc năm xuất bản
- 🎨 **Giao diện đẹp**: Sử dụng Material-UI với thiết kế responsive
- ⚡ **Hiệu suất cao**: Được tối ưu với React hooks và useMemo

## 🛠️ Công nghệ sử dụng

- **React 18** - Thư viện UI
- **TypeScript** - Type safety
- **Vite** - Build tool nhanh
- **Material-UI** - Component library
- **Tailwind CSS** - Styling
- **ESLint** - Code linting

## 🚀 Cài đặt và chạy dự án

### Yêu cầu hệ thống

- Node.js (phiên bản 16 trở lên)
- npm hoặc yarn

### Các bước cài đặt

1. **Clone repository**
   ```bash
   git clone https://github.com/your-username/redux_toolkit_3.git
   cd redux_toolkit_3
   ```

2. **Cài đặt dependencies**
   ```bash
   npm install
   # hoặc
   yarn install
   ```

3. **Chạy ứng dụng**
   ```bash
   npm run dev
   # hoặc
   yarn dev
   ```

4. **Mở trình duyệt**
   
   Truy cập [http://localhost:5173](http://localhost:5173) để xem ứng dụng

## 📁 Cấu trúc dự án

```
src/
├── components/
│   ├── BookForm.tsx          # Form thêm/sửa sách
│   ├── BookItem.tsx          # Component hiển thị từng cuốn sách
│   ├── BookList.tsx          # Danh sách sách
│   ├── BookSearchSortFilter.tsx # Tìm kiếm và lọc
│   └── types.ts              # Định nghĩa TypeScript types
├── App.tsx                   # Component chính
├── main.tsx                  # Entry point
└── index.css                 # Global styles
```

## 🎯 Cách sử dụng

1. **Thêm sách mới**: Click nút "Add Book" và điền thông tin
2. **Chỉnh sửa sách**: Click icon edit trên card sách
3. **Xóa sách**: Click icon delete trên card sách
4. **Tìm kiếm**: Nhập từ khóa vào ô tìm kiếm
5. **Lọc theo thể loại**: Chọn thể loại từ dropdown
6. **Sắp xếp**: Chọn tiêu chí sắp xếp từ dropdown
7. **Reset bộ lọc**: Click nút "Clear"

## 🔧 Scripts có sẵn

- `npm run dev` - Chạy ứng dụng ở chế độ development
- `npm run build` - Build ứng dụng cho production
- `npm run preview` - Preview build production
- `npm run lint` - Chạy ESLint để kiểm tra code

## 📝 Dữ liệu mẫu

Ứng dụng đi kèm với 3 cuốn sách mẫu:
- The Great Gatsby (F. Scott Fitzgerald, 1925)
- A Brief History of Time (Stephen Hawking, 1988)
- Sapiens (Yuval Noah Harari, 2011)

## 🤝 Đóng góp

Mọi đóng góp đều được chào đón! Hãy tạo issue hoặc pull request nếu bạn muốn cải thiện dự án.

## 📄 License

MIT License - xem file [LICENSE](LICENSE) để biết thêm chi tiết.
