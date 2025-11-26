import React from 'react';

interface AddToCartButtonProps {
    isSelected: boolean;
    quantity: number;
    onAdd: () => void;
    onIncrease: () => void;
    onDecrease: () => void;
}

const AddToCartButton: React.FC<AddToCartButtonProps> = ({ isSelected, quantity, onAdd, onIncrease, onDecrease }) => {
    if (isSelected) {
      return (
        <div className="bg-[#c73b0f] text-white h-11 px-3 rounded-full flex items-center justify-between min-w-[160px] shadow-lg animate-fadeIn">
          <button 
            onClick={onDecrease}
            className="w-5 h-5 flex items-center justify-center border border-white rounded-full hover:bg-white hover:text-[#c73b0f] transition-colors group"
            aria-label="Decrease quantity"
          >
            <img 
              src="/images/icon-decrement-quantity.svg" 
              alt="Minus" 
              width={12} 
              height={12}
              className="group-hover:brightness-0 group-hover:saturate-100 group-hover:invert-[35%] group-hover:sepia-[100%] group-hover:saturate-[7500%] group-hover:hue-rotate-[360deg] transition-all"
            />
          </button>
          <span className="font-semibold mx-2 text-sm">{quantity}</span>
          <button 
            onClick={onIncrease}
            className="w-5 h-5 flex items-center justify-center border border-white rounded-full hover:bg-white hover:text-[#c73b0f] transition-colors group"
            aria-label="Increase quantity"
          >
            <img 
              src="/images/icon-increment-quantity.svg" 
              alt="Plus" 
              width={12} 
              height={12}
              className="group-hover:brightness-0 group-hover:saturate-100 group-hover:invert-[35%] group-hover:sepia-[100%] group-hover:saturate-[7500%] group-hover:hue-rotate-[360deg] transition-all"
            />
          </button>
        </div>
      );
    }
  
    return (
      <button 
        onClick={onAdd}
        className="bg-white border border-rose-400 hover:border-[#c73b0f] hover:text-[#c73b0f] text-rose-900 font-semibold h-11 px-6 rounded-full flex items-center gap-2 shadow-sm hover:shadow-md transition-all min-w-[160px] justify-center text-sm"
      >
         <img 
            src="/images/icon-add-to-cart.svg" 
            alt="Add to cart" 
            width={20} 
            height={20} 
         />
        Add to Cart
      </button>
    );
  };

export default AddToCartButton;