import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import HomePage from './pages/HomePage';
import PlaceholderPage from './pages/PlaceholderPage';

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/overview" element={<PlaceholderPage title="Обзор" />} />
          <Route path="/products" element={<PlaceholderPage title="Продукты" />} />
          <Route path="/technologies" element={<PlaceholderPage title="Технологии" />} />
          <Route path="/partners" element={<PlaceholderPage title="Партнёры" />} />
          <Route path="/blog" element={<PlaceholderPage title="Блог" />} />
          <Route path="/contact" element={<PlaceholderPage title="Связь" />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}