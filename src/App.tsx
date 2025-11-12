import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import ProductList from './pages/ProductList/ProductList';
import ProductDetail from './pages/ProductDetail/ProductDetail';
import { cartStorage } from './utils/cartStorage';
import './styles/global.css';

function App() {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const storedCount = cartStorage.getCount();
    setCartCount(storedCount);
  }, []);

  const handleCartUpdate = (count: number) => {
    setCartCount(count);
  };

  return (
    <Router>
      <div className="App">
        <Header cartCount={cartCount} />
        <main>
          <Routes>
            <Route path="/" element={<ProductList />} />
            <Route 
              path="/product/:id" 
              element={<ProductDetail onCartUpdate={handleCartUpdate} />} 
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
