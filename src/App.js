import React, { useState, useMemo, useCallback } from 'react';
import { Provider } from 'react-redux';
import store from './store/store';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProductList from './components/ProductList';
import ProductDetails from './components/ProductDetails';
import CartPage from './components/CartPage';
import { useCart } from './hooks/useCart';
import './styles/styles.css';

const AppContent = () => {
  const [page, setPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const { items } = useCart();

  const handleViewDetails = useCallback((product) => {
    setSelectedProduct(product);
    setPage('details');
  }, []);

  const handleNavigate = useCallback((newPage) => {
    setPage(newPage);
    setSelectedProduct(null);
  }, []);

  const cartCount = useMemo(() => 
    items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  return (
    <div className="app">
      <Navbar cartCount={cartCount} onNavigate={handleNavigate} currentPage={page} />
      <main className="main-content">
        {page === 'home' && <ProductList onViewDetails={handleViewDetails} />}
        {page === 'details' && selectedProduct && (
          <ProductDetails product={selectedProduct} onBack={() => handleNavigate('home')} />
        )}
        {page === 'cart' && <CartPage onBack={() => handleNavigate('home')} />}
      </main>
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}