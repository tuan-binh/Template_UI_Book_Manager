/**
 * Component chính của ứng dụng Book Library Manager
 * Quản lý toàn bộ state và logic của ứng dụng quản lý thư viện sách
 */

import React, { useMemo, useState } from 'react';

// Import các component và type cần thiết
import type { Book } from './components/types';
import BookForm from './components/BookForm';
import BookList from './components/BookList';
import BookSearchSortFilter from './components/BookSearchSortFilter';
import { Button } from '@mui/material';

/**
 * Dữ liệu sách mẫu ban đầu khi khởi tạo ứng dụng
 * Bao gồm 3 cuốn sách với đầy đủ thông tin để demo
 */
const initialBooks: Book[] = [
  {
    id: '1',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    year: 1925,
    category: 'Novel',
  },
  {
    id: '2',
    title: 'A Brief History of Time',
    author: 'Stephen Hawking',
    year: 1988,
    category: 'Science',
  },
  {
    id: '3',
    title: 'Sapiens',
    author: 'Yuval Noah Harari',
    year: 2011,
    category: 'History',
  },
];

const App: React.FC = () => {
  // State quản lý danh sách sách và form
  const [books, setBooks] = useState<Book[]>(initialBooks); // Danh sách tất cả sách
  const [openForm, setOpenForm] = useState(false); // Trạng thái mở/đóng form thêm/sửa sách
  const [editing, setEditing] = useState<Partial<Book> | undefined>(); // Sách đang được chỉnh sửa (nếu có)

  // State quản lý tìm kiếm, lọc và sắp xếp
  const [search, setSearch] = useState(''); // Từ khóa tìm kiếm
  const [category, setCategory] = useState('all'); // Thể loại được chọn để lọc
  const [sortBy, setSortBy] = useState<'title' | 'year'>('title'); // Tiêu chí sắp xếp (theo tên hoặc năm)
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc'); // Hướng sắp xếp (tăng dần hoặc giảm dần)

  /**
   * Tạo danh sách các thể loại sách duy nhất từ danh sách sách hiện tại
   * Sử dụng useMemo để tối ưu hiệu suất, chỉ tính toán lại khi danh sách sách thay đổi
   */
  const categories = useMemo(
    () => Array.from(new Set(books.map((b) => b.category))).sort(),
    [books],
  );

  /**
   * Xử lý submit form thêm/sửa sách
   * @param data - Dữ liệu sách từ form (có thể có id nếu là chỉnh sửa)
   */
  const handleSubmit = (data: {
    id?: string;
    title: string;
    author: string;
    year: number;
    category: string;
  }) => {
    if (data.id) {
      // Nếu có id thì đây là chỉnh sửa sách đã có
      setBooks((prev) =>
        prev.map((b) => (b.id === data.id ? ({ ...b, ...data } as Book) : b)),
      );
    } else {
      // Nếu không có id thì đây là thêm sách mới
      const id = Date.now().toString(); // Tạo id duy nhất bằng timestamp
      setBooks((prev) => [{ id, ...data }, ...prev]); // Thêm sách mới vào đầu danh sách
    }
    setOpenForm(false); // Đóng form sau khi submit
  };

  /**
   * Tính toán danh sách sách đã được lọc và sắp xếp
   * Sử dụng useMemo để tối ưu hiệu suất, chỉ tính toán lại khi các dependency thay đổi
   */
  const filteredSorted = useMemo(() => {
    let out = books.slice(); // Tạo bản sao của danh sách sách
    
    // Lọc theo từ khóa tìm kiếm (tìm trong title hoặc author)
    if (search.trim()) {
      const q = search.toLowerCase();
      out = out.filter(
        (b) => b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q),
      );
    }
    
    // Lọc theo thể loại
    if (category !== 'all') out = out.filter((b) => b.category === category);

    // Sắp xếp theo tiêu chí và hướng đã chọn
    out.sort((a, b) => {
      if (sortBy === 'title') {
        // Sắp xếp theo tên sách
        const r = a.title.localeCompare(b.title);
        return sortDir === 'asc' ? r : -r;
      } else {
        // Sắp xếp theo năm xuất bản
        const r = a.year - b.year;
        return sortDir === 'asc' ? r : -r;
      }
    });
    return out;
  }, [books, search, category, sortBy, sortDir]);

  return (
    <div className="max-w-4xl mx-auto p-6 bg-gray-50 min-h-screen">
      {/* Header của ứng dụng */}
      <h1 className="text-3xl font-bold mb-6">📚 Book Library Manager</h1>

      {/* Nút thêm sách mới */}
      <Button
        variant="contained"
        onClick={() => {
          setEditing(undefined); // Reset dữ liệu chỉnh sửa
          setOpenForm(true); // Mở form
        }}
      >
        Add Book
      </Button>

      {/* Component tìm kiếm, lọc và sắp xếp */}
      <div className="mt-4">
        <BookSearchSortFilter
          search={search}
          category={category}
          sortBy={sortBy}
          sortDir={sortDir}
          categories={categories}
          onSearchChange={setSearch}
          onCategoryChange={setCategory}
          onSortChange={(by, dir) => {
            setSortBy(by);
            setSortDir(dir);
          }}
          onClear={() => {
            // Reset tất cả bộ lọc về trạng thái ban đầu
            setSearch('');
            setCategory('all');
            setSortBy('title');
            setSortDir('asc');
          }}
        />
      </div>

      {/* Danh sách sách đã được lọc và sắp xếp */}
      <div className="mt-6">
        <BookList
          books={filteredSorted}
          onEdit={(b) => {
            setEditing(b); // Set sách cần chỉnh sửa
            setOpenForm(true); // Mở form
          }}
          onDelete={(id) => setBooks((prev) => prev.filter((b) => b.id !== id))} // Xóa sách theo id
        />
      </div>

      {/* Form thêm/sửa sách (hiển thị dạng dialog) */}
      <BookForm
        open={openForm}
        initial={editing}
        onClose={() => setOpenForm(false)}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default App;
