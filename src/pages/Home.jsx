import { Link } from 'react-router-dom';

const Home = () => (
  <div className="home-hero">
    <h1>Upgrade Your Tech Stack</h1>
    <p>Premium electronics and accessories for developers.</p>
    <Link to="/products" className="cta-btn">Start Browsing</Link>
  </div>
);

export default Home;