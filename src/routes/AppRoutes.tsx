import { Routes, Route } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';
import Home from '../pages/Landing/Home';
import Marketplace from '../pages/Landing/Marketplace';
import ProductDetail from '../pages/Marketplace/ProductDetail';
import About from '../pages/Landing/About';
import Contact from '../pages/Landing/Contact';
import Cart from '../pages/Marketplace/Cart';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="marketplace" element={<Marketplace />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="cart" element={<Cart />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
      </Route>
    </Routes>
  );
}
