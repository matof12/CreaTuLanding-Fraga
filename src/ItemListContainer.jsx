import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProducts } from "./data";
import ItemList from "./ItemList";

const ItemListContainer = ({ msg }) => {
    const { categoryId } = useParams();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        getProducts(categoryId).then(res => {
            setProducts(res);
            setLoading(false);
        });
    }, [categoryId]);

    return (
        <section style={{ textAlign: "center", marginTop: "20px" }}>
            <h2>{msg}</h2>
            {loading ? <p>Cargando productos...</p> : <ItemList products={products} />}
        </section>
    );
};

export default ItemListContainer;