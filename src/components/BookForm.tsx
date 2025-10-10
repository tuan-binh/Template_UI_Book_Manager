/**
 * Component BookForm - Form thêm/sửa sách
 * Hiển thị dưới dạng dialog modal với các trường nhập liệu cho thông tin sách
 */

import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from '@mui/material';
import React, { useEffect, useState } from 'react';

import type { Book } from './types';

/**
 * Props interface cho component BookForm
 */
interface Props {
  open: boolean; // Trạng thái hiển thị dialog
  initial?: Partial<Book>; // Dữ liệu sách ban đầu (nếu có - dùng cho chỉnh sửa)
  onClose: () => void; // Callback khi đóng dialog
  onSubmit: (data: {
    id?: string;
    title: string;
    author: string;
    year: number;
    category: string;
  }) => void; // Callback khi submit form
}

const BookForm: React.FC<Props> = ({ open, initial = {}, onClose, onSubmit }) => {
  // State quản lý các trường dữ liệu trong form
  const [title, setTitle] = useState(initial.title ?? ''); // Tiêu đề sách
  const [author, setAuthor] = useState(initial.author ?? ''); // Tác giả
  const [year, setYear] = useState(initial.year ?? new Date().getFullYear()); // Năm xuất bản (mặc định là năm hiện tại)
  const [category, setCategory] = useState(initial.category ?? ''); // Thể loại

  /**
   * Effect để cập nhật state khi props initial hoặc open thay đổi
   * Đảm bảo form luôn hiển thị đúng dữ liệu khi mở dialog
   */
  useEffect(() => {
    setTitle(initial.title ?? '');
    setAuthor(initial.author ?? '');
    setYear(initial.year ?? new Date().getFullYear());
    setCategory(initial.category ?? '');
  }, [initial, open]);

  /**
   * Xử lý submit form
   * @param e - Form event
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Ngăn chặn reload trang
    onSubmit({ id: initial.id, title, author, year: Number(year), category }); // Gọi callback với dữ liệu form
    onClose(); // Đóng dialog
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <form onSubmit={handleSubmit}>
        {/* Tiêu đề dialog - thay đổi theo chế độ thêm/sửa */}
        <DialogTitle>{initial.id ? 'Edit Book' : 'Add Book'}</DialogTitle>
        
        {/* Nội dung form với các trường nhập liệu */}
        <DialogContent className="flex flex-col gap-[15px] space-y-4 !pt-2">
          <TextField
            label="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            fullWidth
            required
          />
          <TextField
            label="Author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            fullWidth
            required
          />
          <TextField
            label="Year"
            type="number"
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
            fullWidth
          />
          <TextField
            label="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            fullWidth
          />
        </DialogContent>
        
        {/* Các nút hành động */}
        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained">
            {initial.id ? 'Save' : 'Add'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default BookForm;
