/**
 * Component BookItem - Hiển thị thông tin một cuốn sách
 * Hiển thị thông tin sách dưới dạng card với các nút edit và delete
 */

import { Card, CardContent, IconButton, Typography } from '@mui/material';
import { Delete, Edit } from '@mui/icons-material';

import type { Book } from './types';
import React from 'react';

/**
 * Props interface cho component BookItem
 */
interface Props {
  book: Book; // Thông tin cuốn sách cần hiển thị
  onEdit: (b: Book) => void; // Callback khi click nút edit
  onDelete: (id: string) => void; // Callback khi click nút delete
}

const BookItem: React.FC<Props> = ({ book, onEdit, onDelete }) => {
  return (
    <Card className="rounded-xl shadow-sm">
      <CardContent className="flex justify-between items-center">
        {/* Thông tin sách */}
        <div>
          <Typography variant="h6">{book.title}</Typography>
          <Typography variant="body2" className="text-gray-600">
            {book.author} • {book.year} • {book.category}
          </Typography>
        </div>
        
        {/* Các nút hành động */}
        <div className="flex gap-2">
          <IconButton size="small" onClick={() => onEdit(book)}>
            <Edit fontSize="small" />
          </IconButton>
          <IconButton size="small" onClick={() => onDelete(book.id)}>
            <Delete fontSize="small" />
          </IconButton>
        </div>
      </CardContent>
    </Card>
  );
};

export default BookItem;
