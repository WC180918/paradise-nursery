import { useSelector } from 'react-redux';
import { selectTotalQuantity } from './CartSlice.jsx';

// Barra de navegación compartida por ProductList y CartItem
function Navbar({ current, onNavigate }) {
  const totalQuantity = useSelector(selectTotalQuantity);

  const link = (page, label) => (
    <button
      type="button"
      className={`nav-link ${current === page ? 'active' : ''}`}
      onClick={() => onNavigate(page)}
      aria-current={current === page ? 'page' : undefined}
    >
      {label}
    </button>
  );

  return (
    <header className="navbar">
      <button type="button" className="brand" onClick={() => onNavigate('landing')}>
        Paradise Nursery
      </button>
      <nav className="nav-links" aria-label="Principal">
        {link('landing', 'Inicio')}
        {link('plants', 'Plantas')}
        {link('cart', 'Carrito')}
      </nav>
      <button
        type="button"
        className="cart-icon"
        onClick={() => onNavigate('cart')}
        aria-label={`Carrito con ${totalQuantity} artículos`}
      >
        <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="9" cy="20" r="1.5" />
          <circle cx="18" cy="20" r="1.5" />
          <path d="M2 3h3l2.6 12.2a1 1 0 0 0 1 .8h8.8a1 1 0 0 0 1-.8L20 7H6" />
        </svg>
        <span className="cart-count">{totalQuantity}</span>
      </button>
    </header>
  );
}

export default Navbar;
