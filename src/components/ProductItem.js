import React from 'react';

function ProductItem({ product, onAdd }) {
  return (
    <div style={{ border: '1px solid #ccc', padding: 10, marginBottom: 10 }}>
      <h3>{product.name}</h3>
      <p>Giá: {product.price}đ</p>
      <button onClick={() => onAdd(product)}>Thêm vào giỏ</button>
    </div>
  );
}

export default ProductItem;
