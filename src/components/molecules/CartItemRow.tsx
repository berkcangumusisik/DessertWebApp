import type { CartItem } from "../../types";

interface CartItemRowProps {
    item: CartItem;
    onRemove: (id: number) => void;
  }
  
  export const CartItemRow: React.FC<CartItemRowProps> = ({ item, onRemove }) => (
    <div className="flex items-center justify-between py-4 border-b border-rose-100 last:border-0 animate-slideIn">
      <div>
        <h4 className="font-bold text-rose-900 text-sm mb-1">{item.name}</h4>
        <div className="flex items-center gap-4 text-sm">
          <span className="text-[#c73b0f] font-bold">{item.quantity}x</span>
          <span className="text-rose-400">@ ${item.price.toFixed(2)}</span>
          <span className="text-rose-500 font-semibold">${(item.quantity * item.price).toFixed(2)}</span>
        </div>
      </div>
      <button 
        onClick={() => onRemove(item.id)}
        className="text-rose-300 hover:text-rose-900 transition-colors border-2 border-rose-100 rounded-full p-0.5 hover:border-rose-900"
        aria-label="Remove item"
      >
        <img src="/images/icon-remove-item.svg" alt="Remove item" width={18} height={18} />
      </button>
    </div>
  );