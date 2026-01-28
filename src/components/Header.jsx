import { useEffect } from "react";

export default function Header({
  searchTerm,
  onSearchChange,
  cartItemCount,
  onCartClick
}) {
  useEffect(() => {
    document.title = `TechShop - ${cartItemCount} items`;
  });

  return (
    <header className="bg-white shadow-md sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-blue-600">TechShop</h1>

        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          className="mx-6 w-full max-w-md px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
        />

        <button
          onClick={onCartClick}
          className="cart-button"
        >
          <span className="cart-icon">🛒</span>
          <span className="cart-label">Cart</span>

          {cartItemCount > 0 && (
            <span className="cart-badge">{cartItemCount}</span>
          )}
        </button>

      </div>
    </header>
  );
}