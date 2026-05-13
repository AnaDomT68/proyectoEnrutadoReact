import { useState } from "react";
import "../App.css"; // Importa el archivo CSS para los estilos
import Product from "../components/Product";

// Componente principal que maneja la lista de productos y el carrito
export default function ProductList() {
  const [cart, setCart] = useState([]); //me creo un estado de momento vacio

  const products = [
    { id: 1, name: "Producto 1", price: "$10", image: "/images/product.jpg" },
    { id: 2, name: "Producto 2", price: "$20", image: "/images/product.jpg" },
    { id: 3, name: "Producto 3", price: "$30", image: "/images/product.jpg" },
    { id: 4, name: "Producto 4", price: "$40", image: "/images/product.jpg" },
    { id: 5, name: "Producto 5", price: "$50", image: "/images/product.jpg" },
  ];

  const handleAddToCart = (product) => { //maneja el botón del carrito
    setCart([...cart, product]);
  };

  return (
    <div>
      <h1>Catálogo de Productos</h1>
      <div className="product-list">
        {products.map((product) => (//recorro todos los productos que haya
          <Product //los muestro por medio del componente product
            key={product.id}
            product={product} //le paso el producto completo
            onAddToCart={handleAddToCart} //función para añadir al carrito que maneja el estado del componente
          />
        ))}
      </div>

      <h2>Carrito</h2>
      <ul>
        {cart.map((item, index) => (
          <li key={index}>
            {item.name} - {item.price}
          </li>
        ))}
      </ul>
    </div>
  );
}