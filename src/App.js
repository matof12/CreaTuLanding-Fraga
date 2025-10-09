import './App.css';
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NavBar from './NavBar';
import CategoryMenu from './CategoryMenu';
import ItemListContainer from './ItemListContainer';
import ItemDetailContainer from './ItemDetailContainer';
import NotFound from './NotFound';

function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <CategoryMenu />
      <Routes>
        <Route path="/" element={<ItemListContainer msg="Bienvenidos a la tienda" />} />
        <Route path="/category/:categoryId" element={<ItemListContainer msg="Catálogo filtrado" />} />
        <Route path="/item/:itemId" element={<ItemDetailContainer />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
