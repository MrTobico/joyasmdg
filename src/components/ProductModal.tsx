import React from 'react';
import { X, Plus, Share2, MessageCircle, Diamond } from 'lucide-react';
import type { Product } from '../types/Product';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  if (!product) return null;

  const handleWhatsAppShare = () => {
    const message = `✨ *MDG JEWELRY* ✨\n\n🔸 *${product.name}*\n\n📝 ${product.description}\n\n💎 *Precio: $${product.price.toLocaleString()}*\n\n¿Te interesa esta hermosa pieza? ¡Contáctanos para más información!`;
    const phone = '593939206479'; // Número de WhatsApp de MDG JEWELRY
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const handleInstagramShare = () => {
    const message = `✨ MDG JEWELRY ✨ Nueva joya de simulación premium: ${product.name} - $${product.price.toLocaleString()}`;
    navigator.share?.({
      title: product.name,
      text: message,
      url: window.location.href
    }) || console.log('Compartir en Instagram:', message);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">Detalles del Producto</h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors duration-200"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6">
          <div className="space-y-4">
            <div className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg overflow-hidden">
              {product.image ? (
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-32 h-32 bg-gradient-to-br from-amber-100 to-amber-200 rounded-full flex items-center justify-center">
                    <Diamond className="w-12 h-12 text-amber-600" />
                  </div>
                </div>
              )}
            </div>
            
            <div className="flex space-x-3">
              <button
                onClick={handleWhatsAppShare}
                className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors duration-200"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Compartir en WhatsApp</span>
              </button>
              
              <button
                onClick={handleInstagramShare}
                className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200"
              >
                <Share2 className="w-5 h-5" />
                <span>Compartir</span>
              </button>
            </div>
          </div>
          
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
              <div className="flex items-center space-x-4 mb-4">
                <span className="text-3xl font-bold text-amber-600">
                  ${product.price.toLocaleString()}
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  product.inStock 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {product.inStock ? 'Disponible' : 'Agotado'}
                </span>
              </div>
              <span className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                {product.category}
              </span>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Descripción</h3>
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
            </div>
            
            <div className="bg-amber-50 rounded-xl p-4 border border-amber-200">
              <h4 className="font-semibold text-gray-900 mb-2">✨ Calidad Premium</h4>
              <p className="text-sm text-gray-600">
                Nuestras joyas de simulación son creadas con los más altos estándares de calidad, 
                utilizando materiales premium y técnicas de vanguardia en I+D.
              </p>
            </div>
            
            <button
              onClick={() => onAddToCart(product)}
              disabled={!product.inStock}
              className="w-full flex items-center justify-center space-x-2 px-6 py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-semibold rounded-lg hover:from-amber-600 hover:to-amber-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg transform hover:scale-105"
            >
              <Plus className="w-5 h-5" />
              <span>Agregar al Carrito</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}