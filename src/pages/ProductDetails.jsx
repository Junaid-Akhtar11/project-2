import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { ShoppingCart, Heart, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart, toggleWishlist } = useCart();

  useEffect(() => {
    axios.get(`https://fakestoreapi.com/products/${id}`)
      .then(res => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch(err => console.error("Error fetching product details", err));
  }, [id]);

  if (loading) return <div className="loader">Loading Product Details...</div>;
  if (!product) return <div>Product not found.</div>;

  return (
    <div className="product-details-container">
      <Link to="/products" className="back-link">
        <ArrowLeft size={20} /> Back to Products
      </Link>
      
      <div className="details-layout">
        <div className="image-section">
          <img src={product.image} alt={product.title} />
        </div>
        
        <div className="info-section">
          <span className="category-tag">{product.category}</span>
          <h1>{product.title}</h1>
          <div className="rating">
            ⭐ {product.rating?.rate} ({product.rating?.count} reviews)
          </div>
          <p className="description">{product.description}</p>
          <h2 className="detail-price">${product.price}</h2>
          
          <div className="detail-actions">
            <button className="add-to-cart-btn" onClick={() => addToCart(product)}>
              <ShoppingCart size={20} /> Add to Cart
            </button>
            <button className="wishlist-btn" onClick={() => toggleWishlist(product)}>
              <Heart size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails; // <--- THIS LINE FIXES YOUR ERROR