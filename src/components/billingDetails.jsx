// ProductDetails.js
import React, { useState } from 'react';

const ProductDetails = ({ onCalculate, onReset }) => {
  const [inputs, setInputs] = useState({ name: '', qty: '', price: '' });

  const handleReset = () => {
    setInputs({ name: '', qty: '', price: '' });
    onReset();
  };

  return (
    <div style={{ marginBottom: '20px' }}>
      <input placeholder="Product Name" value={inputs.name} onChange={e => setInputs({...inputs, name: e.target.value})} /><br/>
      <input type="number" placeholder="Quantity" value={inputs.qty} onChange={e => setInputs({...inputs, qty: e.target.value})} /><br/>
      <input type="number" placeholder="Unit Price" value={inputs.price} onChange={e => setInputs({...inputs, price: e.target.value})} /><br/>
      
      <button onClick={() => onCalculate({ ...inputs, total: inputs.qty * inputs.price })}>Calculate</button>
      <button onClick={handleReset}>Reset</button>
    </div>
  );
};

// BillingDetails.js
const BillingDetails = ({ data }) => (
  <div style={{ padding: '10px', border: '2px solid black' }}>
    <h3>Billing Summary</h3>
    <p>Product: {data.name}</p>
    <p>Quantity: {data.qty}</p>
    <p>Unit Price: ${data.price}</p>
    <p><strong>Total Price: ${data.total}</strong></p>
  </div>
);
