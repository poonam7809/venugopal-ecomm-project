import React from 'react';
import { Link } from 'react-router-dom';


const Home = () => {
  // Sample products data
  const products = [
  { id: 1, name: 'Smartphone X', price: 499.99, image: process.env.PUBLIC_URL + '/imgs/phone.jpg' },
  { id: 2, name: 'Wireless Headphones', price: 129.99, image: process.env.PUBLIC_URL + '/imgs/headphone.webp' },
  { id: 3, name: 'Smart Watch', price: 199.99, image: process.env.PUBLIC_URL + '/imgs/Smart Watch.webp' },
  { id: 4, name: 'Laptop Pro', price: 899.99, image: process.env.PUBLIC_URL + '/imgs/Laptop Pro.webp' }
];


  // Sample categories data
  const categories = [
  { id: 1, name: 'Electronics', image: process.env.PUBLIC_URL + '/imgs/Electronics.jpg' },
  { id: 2, name: 'Clothing', image: process.env.PUBLIC_URL + '/imgs/Clothing.jpg' },
  { id: 3, name: 'Home & Kitchen', image: process.env.PUBLIC_URL + '/imgs/Home & Kitchen.jpg' }
];


  return (
    <div>
      {/* Hero Section */}
      <div className="container-fluid bg-primary text-white py-5">
        <div className="container text-center">
          <h1 className="display-4">Welcome to InfinityStore</h1>         
          <p className="lead">Discover amazing products at unbeatable prices</p>
          <Link to="/products" className="btn btn-light btn-lg">Shop Now</Link>
        </div>
      </div>

      {/* Featured Products */}
      <div className="container my-5">
        <h2 className="text-center mb-4">Featured Products</h2>
        <div className="row">
          {products.map(product => (
            <div key={product.id} className="col-md-3">
              <div className="card product-card">
                <img src={product.image} className="card-img-top" alt={product.name} width={300} height={300} />
                <div className="card-body">
                  <h5 className="card-title">{product.name}</h5>
                  <p className="card-text">${product.price}</p>
                  <Link to="/products" className="btn btn-primary">View Details</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Categories Section */}
      <div className="container my-5">
        <h2 className="text-center mb-4">Shop by Category</h2>
        <div className="row">
          {categories.map(category => (
            <div key={category.id} className="col-md-4 mb-3">
              <div className="card">
                <img src={category.image} className="card-img-top" alt={category.name} width={300} height={300} />
                <div className="card-body text-center">
                  <h5 className="card-title">{category.name}</h5>
                  <Link to="/products" className="btn btn-outline-primary">Shop Now</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;