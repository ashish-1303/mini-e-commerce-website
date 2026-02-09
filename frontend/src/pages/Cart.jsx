import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "../styles/Cart.css";

export const Cart = () => 
{
  const { cart, updateQuantity, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();

  const totalAmount = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (cart.length === 0) 
  {
    return (
      <div className="cart-container">
        <div className="empty-cart">

          <h2> Your cart is empty ! </h2>

          <button
            className="continue-btn"
            onClick={() => navigate("/")}
          >
           Continue Shopping
          </button>

        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      {cart.map((item) => (
        <div key={item.id} className="cart-item">

          <img 
            src={item.image} 
            alt={item.title} 
          />

          <div className="cart-info">
            <h3> {item.title} </h3>
            <p className="price"> ₹ {item.price} </p>
          </div>

          <div className="quantity-controls">
            <button
             className="qty-btn"
             disabled={item.quantity === 1}
             onClick={() => updateQuantity(item.id, item.quantity - 1)}
            >
            -
            </button>

            <span className="qty-value">
              {item.quantity}
            </span>

            <button
             className="qty-btn"
             onClick={() => updateQuantity(item.id, item.quantity + 1)}
            >
            +
            </button>

          </div>

          <button 
           onClick={() => removeFromCart(item.id)}
           className="remove-btn"
          >
          Remove
          </button>

        </div>
      ))}

      <div className="cart-total">
        <span> Total Amount </span>
        <strong> ₹ {totalAmount.toFixed(2)} </strong>
      </div>

      <div className="cart-actions">
        <button
         className="place-order-btn"
         onClick={() => {
            alert("Order Placed Successfully!");
            clearCart();
          }}
        >
        Place Order
        </button>

        <button
         className="continue-btn"
         onClick={() => navigate("/")}
        >
        Continue Shopping
        </button>
        
      </div>
    </div>
  );
};
