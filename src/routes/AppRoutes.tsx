import { Routes, Route } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';
import Home from '../pages/Landing/Home';
import Marketplace from '../pages/Marketplace/ProductList';
import ProductDetail from '../pages/Marketplace/ProductDetail';
import About from '../pages/Landing/About';
import Contact from '../pages/Landing/Contact';
import PrivacyPolicy from '../pages/Legal/PrivacyPolicy';
import TermsOfService from '../pages/Legal/TermsOfService';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="home" element={<Home />} />
        <Route path="products" element={<Marketplace />} />
        <Route path="products/:id" element={<ProductDetail />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="privacy-policy" element={<PrivacyPolicy />} />
        <Route path="terms-of-service" element={<TermsOfService />} />
      </Route>
    </Routes>
  );
}
