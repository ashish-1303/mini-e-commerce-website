import { useCart } from "../context/CartContext";
import "../styles/ProductCard.css";


export const ProductCard = ({ product }) => 
{
  const { addToCart } = useCart();

  return (
    <div className="card">

      <img 
       src={product.image} 
       alt={product.title} 
      />

      <h3> {product.title} </h3>
      <p> ₹ {product.price} </p>

      <button 
       onClick={() => addToCart(product)}
      >
      Add to Cart
      </button>

    </div>
  );
};

