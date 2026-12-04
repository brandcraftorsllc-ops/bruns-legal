import { Outlet } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import MobileCallBar from '../components/MobileCallBar';
import ScrollManager from '../components/ScrollManager';

export default function SiteLayout() {
  return (
    <div className="site">
      <ScrollManager />
      <Header />
      <Outlet />
      <Footer />
      <MobileCallBar />
    </div>
  );
}
