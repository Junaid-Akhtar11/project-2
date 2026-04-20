import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus } from 'lucide-react';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

  if (cart.length === 0) return (
    <div className="empty-state">
      <h2>Your cart is empty</h2>
      <Link to="/products">Go Shopping</Link>
    </div>
  );

  return (
    <div className="cart-page">
      <div className="cart-items">
        {cart.map(item => (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.title} />
            <div className="item-details">
              <h4>{item.title}</h4>
              <p>${item.price}</p>
            </div>
            <div className="quantity-controls">
              <button onClick={() => updateQuantity(item.id, -1)}><Minus size={16}/></button>
              <span>{item.quantity}</span>
              <button onClick={() => updateQuantity(item.id, 1)}><Plus size={16}/></button>
            </div>
            <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
              <Trash2 size={20} />
            </button>
          </div>
        ))}
      </div>
      
      <div className="cart-summary">
        <h3>Order Summary</h3>
        <p>Subtotal: <span>${cartTotal.toFixed(2)}</span></p>
        <p>Tax (10%): <span>${(cartTotal * 0.1).toFixed(2)}</span></p>
        <hr />
        <h4>Total: ${(cartTotal * 1.1).toFixed(2)}</h4>
        <Link to="/checkout" className="checkout-btn">Proceed to Checkout</Link>
      </div>
    </div>
  );
};

export default Cart;