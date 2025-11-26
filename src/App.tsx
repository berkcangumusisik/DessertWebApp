import { useState } from "react";
import type { CartItem, Product } from "./types";
import { OrderConfirmedModal } from "./components/organism/OrderConfirmedModal";
import { CartSidebar } from "./components/organism/CartSidebar";
import { ProductCard } from "./components/molecules/ProductCard";
import { DESSERTS_DATA } from "./data/dessert";

function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isOrderConfirmed, setIsOrderConfirmed] = useState<boolean>(false);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const addToCart = (product: Product) => {
    setCart(prev => [...prev, { ...product, quantity: 1 }]);
  };

  const removeFromCart = (productId: number) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: number, change: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.id === productId) {
          const newQuantity = item.quantity + change;
          return newQuantity > 0 ? { ...item, quantity: newQuantity } : null;
        }
        return item;
      }).filter((item): item is CartItem => item !== null);
    });
  };

  const handleConfirmOrder = () => {
    setIsOrderConfirmed(true);
  };

  const handleStartNewOrder = () => {
    setCart([]);
    setIsOrderConfirmed(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  return (
    <div className="min-h-screen bg-[#fcf8f6] font-sans py-12 px-4 md:px-12 lg:px-20">
      {/* Modal Overlay */}
      {isOrderConfirmed && (
        <OrderConfirmedModal cart={cart} onStartNewOrder={handleStartNewOrder} />
      )}
      
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative">
          
          {/* Ürün Listesi */}
          <div className="lg:col-span-2">
            <h1 className="text-4xl font-bold text-rose-900 mb-8">Desserts</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-x-6 gap-y-8">
              {DESSERTS_DATA.map(product => {
                const cartItem = cart.find(item => item.id === product.id);
                return (
                  <ProductCard
                    key={product.id}
                    product={product}
                    cartItem={cartItem}
                    onAddToCart={addToCart}
                    onIncrease={() => updateQuantity(product.id, 1)}
                    onDecrement={() => updateQuantity(product.id, -1)}
                  />
                );
              })}
            </div>
          </div>

          {/* Sepet Sidebar */}
          <div className="lg:col-span-1">
             <CartSidebar 
                cartItems={cart}
                totalPrice={totalPrice}
                totalItems={totalItems}
                onRemoveItem={removeFromCart}
                onConfirmOrder={handleConfirmOrder}
             />
          </div>

        </div>
      </div>

    </div>
  )
}
export default App

