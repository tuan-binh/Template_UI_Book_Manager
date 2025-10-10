/**
 * Component BookSearchSortFilter - Tìm kiếm, lọc và sắp xếp sách
 * Cung cấp các control để người dùng tìm kiếm, lọc theo thể loại và sắp xếp danh sách sách
 */

import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from '@mui/material';

import React from 'react';

/**
 * Props interface cho component BookSearchSortFilter
 */
interface Props {
  search: string; // Từ khóa tìm kiếm hiện tại
  category: string; // Thể loại được chọn để lọc
  sortBy: 'title' | 'year'; // Tiêu chí sắp xếp (theo tên hoặc năm)
  sortDir: 'asc' | 'desc'; // Hướng sắp xếp (tăng dần hoặc giảm dần)
  categories: string[]; // Danh sách các thể loại có sẵn
  onSearchChange: (s: string) => void; // Callback khi thay đổi từ khóa tìm kiếm
  onCategoryChange: (c: string) => void; // Callback khi thay đổi thể loại
  onSortChange: (by: 'title' | 'year', dir: 'asc' | 'desc') => void; // Callback khi thay đổi sắp xếp
  onClear: () => void; // Callback khi reset tất cả bộ lọc
}

const BookSearchSortFilter: React.FC<Props> = ({
  search,
  category,
  sortBy,
  sortDir,
  categories,
  onSearchChange,
  onCategoryChange,
  onSortChange,
  onClear,
}) => {
  return (
    <div className="bg-white p-4 rounded-2xl shadow-sm flex flex-col md:flex-row gap-4 items-center">
      {/* Trường tìm kiếm theo tên sách hoặc tác giả */}
      <TextField
        label="Search by title or author"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        className="flex-1"
        size="small"
      />

      {/* Dropdown lọc theo thể loại */}
      <FormControl size="small" className="w-40">
        <InputLabel>Category</InputLabel>
        <Select
          value={category}
          label="Category"
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          <MenuItem value="all">All</MenuItem>
          {categories.map((c) => (
            <MenuItem key={c} value={c}>
              {c}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Dropdown sắp xếp */}
      <FormControl size="small" className="w-40">
        <InputLabel>Sort</InputLabel>
        <Select
          value={`${sortBy}_${sortDir}`}
          label="Sort"
          onChange={(e) => {
            // Parse giá trị để tách tiêu chí và hướng sắp xếp
            const [by, dir] = (e.target.value as string).split('_');
            onSortChange(by as 'title' | 'year', dir as 'asc' | 'desc');
          }}
        >
          <MenuItem value="title_asc">Title A → Z</MenuItem>
          <MenuItem value="title_desc">Title Z → A</MenuItem>
          <MenuItem value="year_asc">Year ↑</MenuItem>
          <MenuItem value="year_desc">Year ↓</MenuItem>
        </Select>
      </FormControl>

      {/* Nút reset tất cả bộ lọc */}
      <Button onClick={onClear} variant="outlined" className="ml-auto">
        Clear
      </Button>
    </div>
  );
};

export default BookSearchSortFilter;
