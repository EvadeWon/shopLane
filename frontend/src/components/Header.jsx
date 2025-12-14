import { useCart } from "../contexts/CartContext";
import { useTheme } from "../contexts/ThemeContext";
import React from "react";
import {ShoppingCart,Moon,Sun} from 'lucide-react'

const Header = ({ onCartClick }) => {
    const { theme, toggleTheme } = useTheme();
    const { cart } = useCart();

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <header className={`${theme === 'dark' ? 'bg-gray-900' : 'bg-white'} shadow-md`}>
            <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <ShoppingCart className={theme === 'dark' ? 'text-blue-400' : 'text-blue-600'} size={32} />
                    <h1 className="text-2xl font-bold">ShopHub</h1>
                </div>

                <div className="flex items-center gap-4">
                    <button
                        onClick={onCartClick}
                        className="relative hover:scale-110 transition"
                    >
                        <ShoppingCart size={24} />
                        {totalItems > 0 && (
                            <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                                {totalItems}
                            </span>
                        )}
                    </button>

                    <button
                        onClick={toggleTheme}
                        className={`p-2 rounded-lg ${theme === 'dark' ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'}`}
                    >
                        {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;