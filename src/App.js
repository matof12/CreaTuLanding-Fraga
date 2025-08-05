import logo from './logo.svg';
import './App.css';
import React from 'react';
import NavBar from './NavBar';
import ItemListContainer from './ItemListContainer';

function App() {
  return (
    <>
      <NavBar />
      <ItemListContainer msg={"Bienvenidos a la tienda"} />
    </> 
  );
}

export default App;
