import { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import { useDebounce } from '../hooks/useDebounce';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filter States
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");
  
  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    axios.get('https://fakestoreapi.com/products')
      .then(res => {
        setProducts(res.data);
        setFiltered(res.data);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    let result = products;

    if (category !== "all") {
      result = result.filter(p => p.category === category);
    }

    if (debouncedSearch) {
      result = result.filter(p => p.title.toLowerCase().includes(debouncedSearch.toLowerCase()));
    }

    if (sort === "price-low") result.sort((a, b) => a.price - b.price);
    if (sort === "price-high") result.sort((a, b) => b.price - a.price);
    if (sort === "rating") result.sort((a, b) => b.rating.rate - a.rating.rate);

    setFiltered([...result]);
  }, [debouncedSearch, category, sort, products]);

  if (loading) return <div className="loader">Loading Products...</div>;

  return (
    <div className="products-container">
      <aside className="sidebar">
        <input 
          type="text" 
          placeholder="Search products..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)} 
        />
        
        <h3>Categories</h3>
        <select onChange={(e) => setCategory(e.target.value)}>
          <option value="all">All Products</option>
          <option value="electronics">Electronics</option>
          <option value="jewelery">Jewelry</option>
          <option value="men's clothing">Men's Clothing</option>
          <option value="women's clothing">Women's Clothing</option>
        </select>

        <h3>Sort By</h3>
        <select onChange={(e) => setSort(e.target.value)}>
          <option value="default">Newest</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </aside>

      <main className="product-grid">
        {filtered.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </main>
    </div>
  );
};

export default Products;