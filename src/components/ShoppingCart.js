import React, { useState } from 'react';
import ProductItem from './ProductItem';

const products = [
  { id: 1, name: 'Sản phẩm A', price: 100 },
  { id: 2, name: 'Sản phẩm B', price: 200 },
  { id: 3, name: 'Sản phẩm C', price: 300 },
];

function ShoppingCart() {
  const [cart, setCart] = useState([]);

  const handleAddToCart = (product) => {
    setCart([...cart, product]);
  };

  const totalItems = cart.length;
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{ maxWidth: 600, margin: '20px auto' }}>
      <h2>Giỏ hàng: {totalItems} sản phẩm, tổng tiền: {totalPrice}đ</h2>
      {products.map((p) => (
        <ProductItem key={p.id} product={p} onAdd={handleAddToCart} />
      ))}
    </div>
  );
}

export default ShoppingCart;
