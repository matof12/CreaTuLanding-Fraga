import React from 'react';
import { Link } from 'react-router-dom';

const Item = ({ product }) => (
  <div className="item-card">
    <h3>{product.name}</h3>
    <p>{product.description}</p>
    <p>Precio: ${product.price}</p>
    <Link to={`/item/${product.id}`}>Ver detalle</Link>
  </div>
);

export default Item;
