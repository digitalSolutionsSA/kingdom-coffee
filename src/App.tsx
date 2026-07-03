import { Suspense, lazy, useEffect } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import Menu from './pages/Menu';
import BottomNav from './components/BottomNav';
import VideoIntro from './components/VideoIntro';
import BeansBackground from './components/BeansBackground';
import ItemSheet from './components/ItemSheet';
import SpecialsBanner from './components/SpecialsBanner';
import { useApp } from './context/AppContext';

const CategoryDetail = lazy(() => import('./pages/CategoryDetail'));
const Cart = lazy(() => import('./pages/Cart'));
const Checkout = lazy(() => import('./pages/Checkout'));
const Confirmation = lazy(() => import('./pages/Confirmation'));
const Loyalty = lazy(() => import('./pages/Loyalty'));
const Profile = lazy(() => import('./pages/Profile'));
const Orders = lazy(() => import('./pages/Orders'));

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const { sheetItem, closeItemSheet } = useApp();

  useEffect(() => {
    // Every fresh app load starts on the Home Dashboard, regardless of the
    // last route in the address bar.
    navigate('/', { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-dvh bg-paper relative">
      <VideoIntro />
      <BeansBackground key={location.pathname} />
      <div className="relative z-10">
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<Menu />} />
            <Route path="/category/:categoryId" element={<CategoryDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/confirmation/:orderId" element={<Confirmation />} />
            <Route path="/loyalty" element={<Loyalty />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </Suspense>
      </div>
      <BottomNav />
      <ItemSheet item={sheetItem} onClose={closeItemSheet} />
      {location.pathname === '/' && <SpecialsBanner />}
    </div>
  );
}
