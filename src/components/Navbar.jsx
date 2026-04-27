import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ShoppingCart, Heart, Store } from 'lucide-react';

const Navbar = () => {
  const { cart, wishlist } = useCart();
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <Store size={28} /> <span>SST Store</span>
      </Link>
      <div className="nav-links">
        <Link to="/products">Shop</Link>
        <Link to="/wishlist" className="icon-link">
          <Heart size={20} />
          {wishlist.length > 0 && <span className="badge">{wishlist.length}</span>}
        </Link>
        <Link to="/cart" className="icon-link">
          <ShoppingCart size={20} />
          {cartCount > 0 && <span className="badge">{cartCount}</span>}
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;