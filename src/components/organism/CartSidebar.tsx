import type { CartItem } from "../../types";
import { CartItemRow } from "../molecules/CartItemRow";

interface CartSidebarProps {
    cartItems: CartItem[];
    totalPrice: number;
    totalItems: number;
    onRemoveItem: (id: number) => void;
    onConfirmOrder: () => void;
  }
  
export const CartSidebar: React.FC<CartSidebarProps> = ({ cartItems, totalPrice, totalItems, onRemoveItem, onConfirmOrder }) => {
      return (
          <div className="bg-white p-6 rounded-xl shadow-sm h-fit sticky top-8">
              <h2 className="text-2xl font-bold text-[#c73b0f] mb-6">Your Cart ({totalItems})</h2>
              
              {cartItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8">
                  <div className="mb-4">
                      <img src="/images/illustration-empty-cart.svg" alt="Empty cart" width={100} height={100} />
                  </div>
                  <p className="text-rose-500 font-semibold text-sm">Your added items will appear here</p>
              </div>
              ) : (
              <div className="animate-fadeIn">
                  <div className="max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                  {cartItems.map(item => (
                      <CartItemRow key={item.id} item={item} onRemove={onRemoveItem} />
                  ))}
                  </div>
                  
                  <div className="border-t border-rose-100 mt-6 pt-6">
                  <div className="flex items-center justify-between mb-6">
                      <span className="text-sm text-rose-900 font-medium">Order Total</span>
                      <span className="text-2xl font-bold text-rose-900">${totalPrice.toFixed(2)}</span>
                  </div>
  
                  <div className="bg-[#fcf8f6] py-3 px-4 rounded-lg flex items-center justify-center gap-2 text-sm text-rose-900 mb-6">
                      <img src="/images/icon-carbon-neutral.svg" alt="Carbon neutral" width={20} height={20} />
                      <span>This is a <span className="font-semibold">carbon-neutral</span> delivery</span>
                  </div>
  
                  <button 
                      onClick={onConfirmOrder}
                      className="w-full bg-[#c73b0f] hover:bg-[#a62d05] text-white font-semibold py-4 px-6 rounded-full transition-colors text-sm"
                  >
                      Confirm Order
                  </button>
                  </div>
              </div>
              )}
          </div>
      );
  };
