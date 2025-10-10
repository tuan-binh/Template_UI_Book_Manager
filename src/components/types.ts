/**
 * Định nghĩa interface Book - cấu trúc dữ liệu cho một cuốn sách
 * Interface này mô tả các thuộc tính cần thiết để lưu trữ thông tin sách
 */
export interface Book {
  /** ID duy nhất của cuốn sách, dùng để phân biệt các cuốn sách */
  id: string;
  /** Tên tiêu đề của cuốn sách */
  title: string;
  /** Tên tác giả của cuốn sách */
  author: string;
  /** Năm xuất bản của cuốn sách */
  year: number;
  /** Thể loại/phân loại của cuốn sách (ví dụ: Novel, Science, History) */
  category: string;
}
