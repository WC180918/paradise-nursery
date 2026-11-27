import { useState } from 'react';
import ProductList from './ProductList.jsx';
import CartItem from './CartItem.jsx';
import AboutUs from './AboutUs.jsx';

function App() {
  // 'landing' | 'plants' | 'cart'
  const [page, setPage] = useState('landing');

  if (page === 'plants') {
    return <ProductList onNavigate={setPage} />;
  }

  if (page === 'cart') {
    return <CartItem onNavigate={setPage} />;
  }

  return (
    <div className="landing-page">
      <div className="landing-content">
        <h1>Paradise Nursery</h1>
        <p className="tagline">Donde la naturaleza llega a tu casa</p>
        <AboutUs />
        <button type="button" className="get-started-button" onClick={() => setPage('plants')}>
          Comenzar
        </button>
      </div>
    </div>
  );
}

export default App;
