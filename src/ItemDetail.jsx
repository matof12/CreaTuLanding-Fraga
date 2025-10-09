import React from 'react';
import ItemCount from './ItemCount';

const ItemDetail = ({ product }) => (
  <div className="item-detail">
    <h2>{product.name}</h2>
    <p>{product.description}</p>
    <p>Precio: ${product.price}</p>
    <ItemCount stock={10} initial={1} onAdd={qty => alert(`Agregaste ${qty} unidades al carrito`)} />
  </div>
);

export default ItemDetail;
