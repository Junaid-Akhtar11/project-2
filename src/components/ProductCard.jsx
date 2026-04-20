import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart } from 'lucide-react';

const ProductCard = ({ product }) => {
  const { addToCart, toggleWishlist } = useCart();

  return (
    <motion.div 
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="product-card"
    >
      <Link to={`/product/${product.id}`}>
        <img src={product.image} alt={product.title} />
      </Link>
      <div className="card-info">
        <span className="category">{product.category}</span>
        <Link to={`/product/${product.id}`}>
          <h4>{product.title}</h4>
        </Link>
        <p className="price">${product.price}</p>
        <div className="card-actions">
          <button onClick={() => addToCart(product)}>
            <ShoppingCart size={18} /> Add
          </button>
          <button className="wish-btn" onClick={() => toggleWishlist(product)}>
            <Heart size={18} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;