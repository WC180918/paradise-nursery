import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice.jsx';
import plantCategories from './plants.js';
import Navbar from './Navbar.jsx';

function ProductList({ onNavigate }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  // El botón se deshabilita mientras la planta esté en el carrito
  const isInCart = (name) => cartItems.some((item) => item.name === name);

  const handleAddToCart = (plant) => {
    dispatch(addItem({ name: plant.name, image: plant.image, cost: plant.cost }));
  };

  return (
    <div className="page">
      <Navbar current="plants" onNavigate={onNavigate} />
      <main className="product-page">
        {plantCategories.map((group) => (
          <section key={group.category} className="category">
            <h2>{group.category}</h2>
            <div className="product-grid">
              {group.plants.map((plant) => (
                <article key={plant.name} className="product-card">
                  <img className="product-image" src={plant.image} alt={plant.name} />
                  <h3 className="product-title">{plant.name}</h3>
                  <p className="product-description">{plant.description}</p>
                  <p className="product-price">${plant.cost}</p>
                  <button
                    type="button"
                    className="product-button"
                    disabled={isInCart(plant.name)}
                    onClick={() => handleAddToCart(plant)}
                  >
                    {isInCart(plant.name) ? 'Añadida al carrito' : 'Añadir al carrito'}
                  </button>
                </article>
              ))}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}

export default ProductList;
