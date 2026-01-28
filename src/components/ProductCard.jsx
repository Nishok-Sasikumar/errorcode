import { useState } from "react";

export default function ProductCard({ product, onAddToCart }) {
  const rating = product.rating >= 5 ? 5 : product.rating;
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = () => {
    setIsAdding(true);
    onAddToCart(product);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition">
      <img
        src={product.image}
        className="w-full h-48 object-cover rounded mb-3"
      />

      <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
      <p className="text-gray-600 text-sm mb-2">{product.description}</p>

      <div className="flex items-center mb-2">
        {[...Array(5)].map((_, i) => (
          <span
            className={i < rating ? "text-yellow-400" : "text-gray-300"}
          >
            ★
          </span>
        ))}
        <span className="ml-2 text-sm text-gray-600">
          ({product.reviews})
        </span>
      </div>

      <p className="text-xl font-bold text-green-600 mb-3">
        ${product.price}
      </p>

      <button
        onClick={handleAddToCart}
        className="add-to-cart-btn"
      >
        <span className="add-icon">＋</span>
        Add to Cart
      </button>

    </div>
  );
}