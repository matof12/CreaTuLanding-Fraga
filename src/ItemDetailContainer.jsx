import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getProductById } from './data';
import ItemDetail from './ItemDetail';

const ItemDetailContainer = () => {
  const { itemId } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    getProductById(itemId).then(setProduct);
  }, [itemId]);

  return (
    <section style={{textAlign:'center', marginTop:'20px'}}>
      {product ? <ItemDetail product={product} /> : <p>Cargando...</p>}
    </section>
  );
};

export default ItemDetailContainer;
