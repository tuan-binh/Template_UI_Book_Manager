/**
 * Entry point của ứng dụng React
 * File này khởi tạo và render ứng dụng vào DOM
 */

// Import các thư viện cần thiết
import { StrictMode } from 'react' // StrictMode giúp phát hiện các vấn đề tiềm ẩn trong quá trình phát triển
import { createRoot } from 'react-dom/client' // API mới của React 18 để tạo root
import './index.css' // Import CSS global
import App from './App.tsx' // Import component chính của ứng dụng

/**
 * Tạo root element và render ứng dụng
 * - Tìm element có id="root" trong file index.html
 * - Tạo React root từ element đó
 * - Render component App bên trong StrictMode để kiểm tra các vấn đề
 */
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
