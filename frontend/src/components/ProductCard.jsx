import React,{ useState } from "react";
import { useCart } from "../contexts/CartContext";
import { useTheme } from "../contexts/ThemeContext";
import { Plus } from "lucide-react";
const ProductCard = ({ product }) => {
    const { theme } = useTheme();
    const { dispatch } = useCart();
    const [isAdding, setIsAdding] = useState(false);

    const handleAddToCart = () => {
        dispatch({ type: 'ADD_ITEM', payload: product });
        setIsAdding(true);
        setTimeout(() => setIsAdding(false), 300);
    };

    return (
        <div className={`${theme === 'dark' ? 'bg-gray-900' : 'bg-white'} rounded-lg shadow-md p-6 hover:shadow-lg transition`}>
            <div className="text-6xl mb-4 text-center">{product.image}</div>
            <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
            <p className={`text-sm mb-4 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                {product.category}
            </p>
            <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-blue-600">${product.price}</span>
                <button
                    onClick={handleAddToCart}
                    className={`flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition ${isAdding ? 'scale-95' : ''
                        }`}
                >
                    <Plus size={20} />
                    Add to Cart
                </button>
            </div>
        </div>
    );
};

export default ProductCard