import { useEffect } from "react";
import type { CartItem } from "../../types";

interface OrderConfirmedModalProps {
    cart: CartItem[];
    onStartNewOrder: () => void;
  }
  
  export const OrderConfirmedModal: React.FC<OrderConfirmedModalProps> = ({ cart, onStartNewOrder }) => {
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    useEffect(() => {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = 'unset';
      };
    }, []);
  
    return (
      <div className="fixed inset-0 bg-black/50 flex items-end md:items-center justify-center z-50 animate-fadeIn backdrop-blur-[2px]">
         <div className="bg-white rounded-t-2xl md:rounded-xl p-8 md:p-10 w-full max-w-lg max-h-[90vh] overflow-y-auto animate-slideUp">
             <div className="mb-6">
               <img src="/images/icon-order-confirmed.svg" alt="Order confirmed" width={100} height={100} />
             </div>
             
             <h2 className="text-4xl font-bold text-rose-900 mb-2 leading-tight">Order<br/>Confirmed</h2>
             <p className="text-rose-500 mb-8">We hope you enjoy your food!</p>
             
            <div className="bg-[#fcf8f6] rounded-lg p-6 mb-6">
               <div className="flex flex-col">
                   {cart.map(item => (
                       <div key={item.id} className="flex items-center justify-between py-4 border-b border-rose-100/50 last:border-0">
                           <div className="flex items-center gap-4 flex-1">
                              <img 
                                src={item.image.thumbnail} 
                                alt={item.name} 
                                className="w-12 h-12 rounded object-cover flex-shrink-0" 
                                width={48} 
                                height={48} 
                              />
                              <div className="flex-1 min-w-0">
                                  <p className="font-semibold text-rose-900 text-sm mb-2">{item.name}</p>
                                  <div className="flex gap-3 text-sm">
                                      <span className="text-[#c73b0f] font-bold">{item.quantity}x</span>
                                      <span className="text-rose-400">@ ${item.price.toFixed(2)}</span>
                                  </div>
                              </div>
                           </div>
                           <span className="font-bold text-rose-900 text-base ml-4 flex-shrink-0">${(item.price * item.quantity).toFixed(2)}</span>
                       </div>
                   ))}
               </div>
               
               <div className="flex items-center justify-between pt-6 mt-2">
                   <span className="text-rose-900 text-sm">Order Total</span>
                   <span className="text-2xl font-bold text-rose-900">${totalPrice.toFixed(2)}</span>
               </div>
            </div>

            <div className="bg-[#fcf8f6] py-4 px-4 rounded-lg flex items-center justify-center gap-2 text-sm text-rose-900 mb-8">
                <img src="/images/icon-carbon-neutral.svg" alt="Carbon neutral" width={21} height={21} />
                <span>This is a <span className="font-semibold">carbon-neutral</span> delivery</span>
            </div>
  
             <button 
               onClick={onStartNewOrder}
               className="w-full bg-[#c73b0f] hover:bg-[#a62d05] text-white font-semibold py-4 px-6 rounded-full transition-colors text-sm"
             >
                 Start New Order
             </button>
         </div>
      </div>
    );
  };