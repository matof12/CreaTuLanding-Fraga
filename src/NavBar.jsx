import React from "react";
import CardWidget from "./CartWidget";

const NavBar = () => {
    return (
        <nav style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'10px 20px', backgroundColor:'#f5f5f5'}}>
            <h1>Mi Tienda</h1>
            <div style={{display:'flex',gap:'15px'}}>
                <a href="/">Inicio</a>
                <a href="/">Productos</a>
                <a href="/">Contacto</a>
            </div>
            <CardWidget />
        </nav>
    );
}

export default NavBar;