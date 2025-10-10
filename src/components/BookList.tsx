/**
 * Component BookList - Hiển thị danh sách sách
 * Render danh sách các cuốn sách dưới dạng grid layout
 */

import type { Book } from './types';
import BookItem from './BookItem';
import React from 'react';

/**
 * Props interface cho component BookList
 */
interface Props {
  books: Book[]; // Danh sách sách cần hiển thị
  onEdit: (b: Book) => void; // Callback khi click nút edit
  onDelete: (id: string) => void; // Callback khi click nút delete
}

const BookList: React.FC<Props> = ({ books, onEdit, onDelete }) => {
  // Hiển thị thông báo nếu không có sách nào
  if (books.length === 0) {
    return <div className="text-center text-gray-500 py-8">No books found</div>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Render danh sách sách dưới dạng grid */}
      {books.map((b) => (
        <BookItem key={b.id} book={b} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
};

export default BookList;
