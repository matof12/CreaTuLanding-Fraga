// Simulación de productos y categorías para accesorios de perros
export const categories = [
  { id: 'collars', name: 'Collares' },
  { id: 'toys', name: 'Juguetes' },
  { id: 'beds', name: 'Camas' }
];

export const products = [
  { id: '1', name: 'Collar de cuero', category: 'collars', price: 1200, description: 'Collar de cuero resistente y cómodo para perros de todos los tamaños.' },
  { id: '2', name: 'Pelota interactiva', category: 'toys', price: 450, description: 'Pelota de goma para juegos interactivos y ejercicio.' },
  { id: '3', name: 'Cama acolchada', category: 'beds', price: 3200, description: 'Cama suave y acolchada para el descanso de tu mascota.' },
  { id: '4', name: 'Juguete mordedor', category: 'toys', price: 600, description: 'Juguete mordedor ideal para cachorros y perros adultos.' }
];

export function getProducts(categoryId) {
  return new Promise(resolve => {
    setTimeout(() => {
      if (categoryId) {
        resolve(products.filter(p => p.category === categoryId));
      } else {
        resolve(products);
      }
    }, 800);
  });
}

export function getProductById(id) {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(products.find(p => p.id === id));
    }, 800);
  });
}
