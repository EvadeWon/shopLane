import { ShoppingCart, X } from "lucide-react";
import { useCart } from "../contexts/CartContext";
import { useTheme } from "../contexts/ThemeContext";
import CartItem from "./CartItem";
import React from "react";
const CartSidebar = ({ isOpen, onClose }) => {
    const { theme } = useTheme();
    const { cart, dispatch } = useCart();

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    if (!isOpen) return null;

    return (
        <>
            <div
                className="fixed inset-0 bg-black/30 backdrop-blur-sm bg-opacity-50 z-40"
                onClick={onClose}
            />
            <div className={`fixed right-0 top-0 h-full w-full md:w-96 ${theme === 'dark' ? 'bg-gray-900' : 'bg-white'
                } shadow-2xl z-50 transform transition-transform duration-300`}>

                <div className="flex flex-col h-full">
                    <div className="flex items-center justify-between p-6 border-b">
                        <h2 className="text-2xl font-bold flex items-center gap-2">
                            <ShoppingCart size={24} />
                            Shopping Cart
                        </h2>
                        <button
                            onClick={onClose}
                            className={`p-2 rounded-lg ${theme === 'dark' ? 'hover:bg-gray-800' : 'hover:bg-gray-100'
                                }`}
                        >
                            <X size={24} />
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto p-6">
                        {cart.length === 0 ? (
                            <div className={`text-center py-12 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                                Your cart is empty
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {cart.map(item => (
                                    <CartItem key={item.id} item={item} />
                                ))}
                            </div>
                        )}
                    </div>

                    {cart.length > 0 && (
                        <div className={`p-6 border-t space-y-4 ${theme === 'dark' ? 'border-gray-800' : 'border-gray-200'
                            }`}>
                            <div className="flex justify-between text-xl font-bold">
                                <span>Total:</span>
                                <span className="text-blue-600">${total.toFixed(2)}</span>
                            </div>

                            <button className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition">
                                Checkout
                            </button>

                            <button
                                onClick={() => dispatch({ type: 'CLEAR_CART' })}
                                className={`w-full py-2 rounded-lg font-medium ${theme === 'dark'
                                    ? 'bg-gray-800 hover:bg-gray-700'
                                    : 'bg-gray-200 hover:bg-gray-300'
                                    }`}
                            >
                                Clear Cart
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};
export default CartSidebar;