import type { Product, CartItem } from "../../types";
import AddToCartButton from "../atoms/AddToCartButton";

interface ProductCardProps {
    product: Product;
    cartItem?: CartItem;
    onAddToCart: (product: Product) => void;
    onIncrease: (id: number) => void;
    onDecrement: (id: number) => void;
  }
  
  export const ProductCard: React.FC<ProductCardProps> = ({ product, cartItem, onAddToCart, onIncrease, onDecrement }) => {
    const isSelected = !!cartItem;
  
    return (
      <div className="flex flex-col">
        <div className="relative mb-8">
          <img 
              srcSet={`${product.image.mobile} 375w, ${product.image.tablet} 768w, ${product.image.desktop} 1024w`}
              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
              src={product.image.desktop} 
              alt={product.name} 
              className={`w-full aspect-square object-cover rounded-lg transition-all duration-300 ${isSelected ? 'ring-2 ring-[#c73b0f]' : ''}`}
          />
          
          <div className="absolute -bottom-5 left-1/2 transform -translate-x-1/2 z-10">
            <AddToCartButton 
              isSelected={isSelected}
              quantity={cartItem?.quantity || 0}
              onAdd={() => onAddToCart(product)}
              onIncrease={() => onIncrease(product.id)}
              onDecrease={() => onDecrement(product.id)}
            />
          </div>
        </div>
  
        <div className="mt-0">
          <p className="text-sm text-rose-500 font-medium mb-1">{product.category}</p>
          <h2 className="text-base font-bold text-rose-900 leading-tight mb-1">{product.name}</h2>
          <p className="text-base font-semibold text-[#c73b0f]">${product.price.toFixed(2)}</p>
        </div>
      </div>
    );
  };