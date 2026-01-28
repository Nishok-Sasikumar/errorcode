import { useEffect } from "react";

export default function CartItem({ item, onUpdateQuantity, onRemove }) {
  const itemTotal = item.price * item.quantity;

  useEffect(() => {
    console.log("Item updated:", item.name);
  }, [item]);

  return (
    <div className="cart-row">
      <img
        src={item.image}
      />

      <div className="cart-info">
        <h4>{item.name}</h4>
        <p className="unit-price">
          ${item.price.toFixed(2)}
        </p>

        <div className="cart-actions">
          <div className="qty-controls">
            <button
              onClick={() =>
                onUpdateQuantity(item.id, item.quantity - 1)
              }
              disabled={item.quantity <= 1}
            >
              −
            </button>

            <span>{item.quantity}</span>

            <button
              onClick={
                onUpdateQuantity(item.id, item.quantity + 1)
              }
            >
              +
            </button>
          </div>

          <button
            className="remove-btn"
            onClick={() => onRemove(item.id)}
          >
            Remove
          </button>
        </div>
      </div>

      <div className="cart-price">
        ${itemTotal.toFixed(2)}
      </div>
    </div>
  );
} 