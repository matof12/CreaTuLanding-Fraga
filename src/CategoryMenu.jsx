import React from 'react';
import { Link } from 'react-router-dom';
import { categories } from './data';

const CategoryMenu = () => (
  <nav>
    <ul style={{display:'flex', gap:'1rem', listStyle:'none', justifyContent:'center'}}>
      <li><Link to="/">Todos</Link></li>
      {categories.map(cat => (
        <li key={cat.id}>
          <Link to={`/category/${cat.id}`}>{cat.name}</Link>
        </li>
      ))}
    </ul>
  </nav>
);

export default CategoryMenu;
