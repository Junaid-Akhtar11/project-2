import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

// Validation Schema
const schema = yup.object().shape({
  fullName: yup.string().required("Full name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  address: yup.string().required("Shipping address is required"),
  city: yup.string().required("City is required"),
  zipCode: yup.string().matches(/^[0-9]{5,6}$/, "Invalid Zip Code").required(),
});

const Checkout = () => {
  const { cart, cartTotal } = useCart();
  const navigate = useNavigate();
  
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema)
  });

  const tax = cartTotal * 0.10;
  const shipping = cartTotal > 500 ? 0 : 25;
  const finalTotal = cartTotal + tax + shipping;

  const onSubmit = (data) => {
    console.log("Order Data:", data, "Items:", cart);
    toast.success("Order placed successfully! 🎉");
    // In a real app, you'd clear the cart here
    navigate('/');
  };

  if (cart.length === 0) {
    return <div className="empty-state">No items to checkout.</div>;
  }

  return (
    <div className="checkout-container">
      <div className="checkout-grid">
        {/* Shipping Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="shipping-form">
          <h2>Shipping Information</h2>
          <div className="form-group">
            <input {...register("fullName")} placeholder="Full Name" />
            <p className="error-msg">{errors.fullName?.message}</p>
          </div>
          <div className="form-group">
            <input {...register("email")} placeholder="Email Address" />
            <p className="error-msg">{errors.email?.message}</p>
          </div>
          <div className="form-group">
            <input {...register("address")} placeholder="Street Address" />
            <p className="error-msg">{errors.address?.message}</p>
          </div>
          <div className="row">
            <input {...register("city")} placeholder="City" />
            <input {...register("zipCode")} placeholder="Zip Code" />
          </div>
          <button type="submit" className="confirm-btn">Confirm Order</button>
        </form>

        {/* Order Summary */}
        <div className="order-summary-box">
          <h2>Order Summary</h2>
          <div className="summary-list">
            {cart.map(item => (
              <div key={item.id} className="summary-item">
                <span>{item.title.substring(0, 20)}... (x{item.quantity})</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <hr />
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Tax (10%)</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{shipping === 0 ? "FREE" : `$${shipping}`}</span>
          </div>
          <div className="summary-row total">
            <strong>Total</strong>
            <strong>${finalTotal.toFixed(2)}</strong>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout; // <--- The most important line for your error!