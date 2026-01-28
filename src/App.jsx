import { useState, useEffect } from "react";
import Header from "./components/Header";
import ProductCard from "./components/ProductCard";
import CartItem from "./components/CartItem";
import "./App.css";

export default function EcommerceApp() {
  const [products] = useState([
    { id: 1, name: "Wireless Headphones", price: 79.99, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400", description: "Premium sound quality", rating: 4, reviews: 128 },
    { id: 2, name: "Smart Watch", price: 199.99, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400", description: "Track your fitness", rating: 5, reviews: 256 },
    { id: 3, name: "Mouse", price: 49.99, image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400", description: "Ergonomic design", rating: 4, reviews: 89 }
  ]);

  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showCart, setShowCart] = useState(false);

  useEffect(() => {
    console.log("Cart updated:", cart);
  });

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);

    if (existing) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const updateQuantity = (id, qty) => {
    if (qty <= 0) return;
    setCart(cart.map(item =>
      item.id === id ? { ...item, quantity: qty } : item
    ));
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const cartTotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const cartItemCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-gray-100">
      <header
        searchTerm={searchTerm}
        onSearchChange={e => setSearchTerm(e.target.value)}
        cartItemCount={cartItemCount}
        onCartClick={() => setShowCart(!showCart)}
      />

      <main className="max-w-7xl mx-auto px-4 py-8">
        {showCart ? (
          <>
            <h2 className="text-2xl font-bold mb-6">Shopping Cart</h2>

            {cart.length === 0 ? (
              <p className="text-center text-gray-600">Your cart is empty</p>
            ) : (
              <>
                {cart.map(item => (
                  <CartItem
                    item={item}
                    onUpdateQuantity={updateQuantity}
                    onRemove={removeFromCart}
                  />
                ))}

                <div className="mt-6 bg-white p-4 rounded-lg">
                  <div className="flex justify-between text-xl font-bold">
                    <span>Total</span>
                    <span className="text-green-600">
                      ${cartTotal.toFixed(2)}
                    </span>
                  </div>
                </div>
              </>
            )}
          </>
        ) : (
          <>
            <h2 className="text-2xl font-bold mb-6">Featured Products</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {filteredProducts.map(product => (
                <ProductCard
                  product={product}
                  onAddToCart={addToCart}
                />
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}