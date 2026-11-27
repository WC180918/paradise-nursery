import { useDispatch, useSelector } from 'react-redux';
import {
  removeItem,
  updateQuantity,
  selectTotalAmount,
  selectTotalQuantity,
} from './CartSlice.jsx';
import Navbar from './Navbar.jsx';

function CartItem({ onNavigate }) {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const totalAmount = useSelector(selectTotalAmount);
  const totalQuantity = useSelector(selectTotalQuantity);

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  // Si la cantidad llega a 0, la planta se elimina del carrito
  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  const handleCheckout = () => {
    alert('Próximamente');
  };

  return (
    <div className="page">
      <Navbar current="cart" onNavigate={onNavigate} />
      <main className="cart-page">
        <h2>Tu carrito</h2>

        <div className="cart-summary">
          <p>
            Total de plantas: <strong>{totalQuantity}</strong>
          </p>
          <p>
            Total del carrito: <strong>${totalAmount.toFixed(2)}</strong>
          </p>
        </div>

        {items.length === 0 ? (
          <p className="cart-empty">Tu carrito está vacío. Explora las plantas y añade tus favoritas.</p>
        ) : (
          <ul className="cart-list">
            {items.map((item) => (
              <li key={item.name} className="cart-item">
                <img className="cart-item-image" src={item.image} alt={item.name} />
                <div className="cart-item-details">
                  <h3 className="cart-item-name">{item.name}</h3>
                  <p className="cart-item-cost">Precio unitario: ${item.cost}</p>
                  <div className="cart-item-quantity">
                    <button
                      type="button"
                      className="cart-item-button"
                      onClick={() => handleDecrement(item)}
                      aria-label={`Disminuir cantidad de ${item.name}`}
                    >
                      −
                    </button>
                    <span className="cart-item-quantity-value">{item.quantity}</span>
                    <button
                      type="button"
                      className="cart-item-button"
                      onClick={() => handleIncrement(item)}
                      aria-label={`Aumentar cantidad de ${item.name}`}
                    >
                      +
                    </button>
                  </div>
                  <p className="cart-item-total">
                    Subtotal: ${(item.cost * item.quantity).toFixed(2)}
                  </p>
                </div>
                <button
                  type="button"
                  className="cart-item-delete"
                  onClick={() => handleRemove(item)}
                >
                  Eliminar
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="cart-actions">
          <button type="button" className="secondary-button" onClick={() => onNavigate('plants')}>
            Continuar comprando
          </button>
          <button type="button" className="primary-button" onClick={handleCheckout}>
            Pagar
          </button>
        </div>
      </main>
    </div>
  );
}

export default CartItem;
