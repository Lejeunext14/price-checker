import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';

const navLinkStyles = ({ isActive }) => ({
  color: isActive ? '#007bff' : '#333',
  textDecoration: isActive ? 'none' : 'underline',
  fontWeight: isActive ? 'bold' : 'normal',
  padding: '5px 10px'
});

function Home() {
  return <h1>Home Page</h1>;
}

function Price() {
  return (
    <div>
      <label>Product Name</label>
      <input type="text" />
      <label>Quantity</label>
      <input type="number"/>
      <button>Calculate</button>
      <button>Reset</button>
    </div>
  );
}


function App() {


  return (
    <>
      <div>
     <BrowserRouter>
      {/* Navigation with NavLink for active styling */}
      <nav style={{ marginBottom: '20px' }}>
        <NavLink to="/" style={navLinkStyles}>Home</NavLink> |{" "}
        <NavLink to="/PriceChecker" style={navLinkStyles}>Price Checker</NavLink> |{" "}
        
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/PriceChecker" element={<Price/>} />
      
      </Routes>
    </BrowserRouter>
      </div>
    </>
  )
}

export default App
