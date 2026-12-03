import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import '../../styles/layout.css';

export default function Layout() {
  const { pathname } = useLocation();
  const fullBleed = pathname === '/'; // homepage manages its own full-width sections
  return (
    <>
      <Header />
      {fullBleed ? <main><Outlet /></main> : <main className="container page"><Outlet /></main>}
      <Footer />
    </>
  );
}
