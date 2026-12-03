import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Layout from './components/layout/Layout';
import ProtectedRoute from './components/common/ProtectedRoute';
import Placeholder from './components/common/Placeholder';
import Home from './pages/Home';
import Products from './pages/Products';
import AuthTest from './frontend-test/AuthTest';

const P = (title, part) => <Placeholder title={title} part={part} />;

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="login" element={P('Login', 'Part 2')} />
              <Route path="register" element={P('Register', 'Part 2')} />
              <Route path="verify" element={P('Verify account', 'Part 2')} />
              <Route path="products" element={<Products />} />
              <Route path="products/:id" element={P('Product details', 'Part 3')} />
              <Route path="stores" element={P('Stores', 'Part 3')} />
              <Route path="cart" element={P('Cart', 'Part 4')} />
              <Route path="checkout" element={<ProtectedRoute>{P('Checkout', 'Part 4')}</ProtectedRoute>} />
              <Route path="orders" element={<ProtectedRoute>{P('My orders', 'Part 5')}</ProtectedRoute>} />
              <Route path="orders/:id" element={<ProtectedRoute>{P('Order tracking', 'Part 5')}</ProtectedRoute>} />
              <Route path="account" element={<ProtectedRoute>{P('My profile', 'Part 6')}</ProtectedRoute>} />
              <Route path="help" element={P('Help', 'Part 6')} />
              <Route path="*" element={P('Page not found', '')} />
            </Route>
          </Routes>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
