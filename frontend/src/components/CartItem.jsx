    import { useCart } from "../contexts/CartContext";
    import { useTheme } from "../contexts/ThemeContext";
    import { Minus,Plus,Trash2 } from "lucide-react";
    import React from "react";
    const CartItem = ({ item }) => {
        const { theme } = useTheme();
        const { dispatch } = useCart();

        return (
            <div className={`flex items-center gap-3 p-3 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50'
                }`}>
                <div className="text-3xl">{item.image}</div>

                <div className="flex-1">
                    <h4 className="font-semibold">{item.name}</h4>
                    <p className="text-sm text-blue-600">${item.price}</p>
                </div>

                <div className="flex items-center gap-2">
                    <button
                        onClick={() => dispatch({ type: 'DECREMENT', payload: { id: item.id } })}
                        className={`p-1 rounded ${theme === 'dark' ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'
                            }`}
                    >
                        <Minus size={16} />
                    </button>

                    <span className="w-8 text-center font-semibold">{item.quantity}</span>

                    <button
                        onClick={() => dispatch({ type: 'INCREMENT', payload: { id: item.id }})}
                        className={`p-1 rounded ${theme === 'dark' ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'
                            }`}
                    >
                        <Plus size={16} />
                    </button>

                    <button
                        onClick={() => dispatch({ type: 'REMOVE_ITEM', payload: { id: item.id } })}
                        className="p-1 rounded bg-red-600 hover:bg-red-700 text-white ml-2"
                    >
                        <Trash2 size={16} />
                    </button>
                </div>
            </div>
        );
    };
    export default CartItem;