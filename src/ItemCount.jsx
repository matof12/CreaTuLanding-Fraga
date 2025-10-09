import React, { useState } from 'react';

const ItemCount = ({ stock, initial, onAdd }) => {
  const [count, setCount] = useState(initial);

  const handleAdd = () => {
    if (count < stock) setCount(count + 1);
  };
  const handleSub = () => {
    if (count > 1) setCount(count - 1);
  };
  const handleClick = () => {
    onAdd(count);
  };

  return (
    <div>
      <button onClick={handleSub}>-</button>
      <span>{count}</span>
      <button onClick={handleAdd}>+</button>
      <button onClick={handleClick}>Agregar al carrito</button>
    </div>
  );
};

export default ItemCount;
