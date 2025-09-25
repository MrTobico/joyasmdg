import React from 'react';
import { Diamond, ShoppingBag, Settings, Search, User } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
  onAdminClick: () => void;
  onChatbotAdminClick: () => void;
}

export function Header({ cartCount, onCartClick, onAdminClick, onChatbotAdminClick }: HeaderProps) {
  return (
    <header className="bg-white shadow-lg border-b border-gray-100 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-br from-amber-400 to-amber-600 p-2 rounded-lg shadow-md">
              <Diamond className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 tracking-tight">MDG JEWELRY</h1>
              <p className="text-gray-600 text-xs font-medium">JOYAS DE SIMULACIÓN PREMIUM</p>
            </div>
          </div>
          
          {/* Navigation Menu - Hidden on mobile */}
          <nav className="hidden lg:flex items-center space-x-8">
            <a href="#" className="text-gray-700 hover:text-amber-600 font-medium transition-colors duration-200">Inicio</a>
            <a href="#" className="text-gray-700 hover:text-amber-600 font-medium transition-colors duration-200">Productos</a>
            <a href="#" className="text-gray-700 hover:text-amber-600 font-medium transition-colors duration-200">Colecciones</a>
            <a href="#" className="text-gray-700 hover:text-amber-600 font-medium transition-colors duration-200">Sobre Nosotros</a>
            <a href="#" className="text-gray-700 hover:text-amber-600 font-medium transition-colors duration-200">Contacto</a>
          </nav>
          
          <div className="flex items-center space-x-6">
            <button className="hidden md:flex p-2 text-gray-600 hover:text-amber-600 transition-colors duration-200">
              <Search className="w-5 h-5" />
            </button>
            
            <button className="hidden md:flex p-2 text-gray-600 hover:text-amber-600 transition-colors duration-200">
              <User className="w-5 h-5" />
            </button>
            
            <button
              onClick={onCartClick}
              className="relative p-2 text-gray-600 hover:text-amber-600 transition-colors duration-200"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            
            <button
              onClick={onAdminClick}
              className="hidden md:flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-medium rounded-lg hover:from-amber-600 hover:to-amber-700 transition-all duration-200 shadow-md hover:shadow-lg"
            >
              <Settings className="w-4 h-4" />
              <span className="hidden sm:inline">Admin</span>
            </button>
            
            <button
              onClick={onChatbotAdminClick}
              className="hidden md:flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white font-medium rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-200 shadow-md hover:shadow-lg"
            >
              <Settings className="w-4 h-4" />
              <span className="hidden sm:inline">Chatbot</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}