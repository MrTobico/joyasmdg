import React, { useState } from 'react';
import { Mail, Phone, User, MapPin, Send, MessageCircle, CheckCircle, AlertCircle } from 'lucide-react';
import { sendOrderEmail, sendCustomerConfirmation } from '../services/emailService';
import type { CartItem } from '../types/Product';

interface OrderFormProps {
  items: CartItem[];
  total: number;
  onOrderComplete: () => void;
  onClose: () => void;
}

export function OrderForm({ items, total, onOrderComplete, onClose }: OrderFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    notes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [preferredMethod, setPreferredMethod] = useState<'email' | 'whatsapp'>('whatsapp');

  const generateOrderNumber = () => {
    return `MDG-${Date.now().toString().slice(-6)}`;
  };

  const handleWhatsAppOrder = () => {
    const orderNumber = generateOrderNumber();
    const orderDetails = items.map(item => 
      `• ${item.name} x${item.quantity} - $${(item.price * item.quantity).toLocaleString()}`
    ).join('\n');
    
    const message = `🛍️ *NUEVO PEDIDO - MDG JEWELRY*\n\n*Número de Orden:* ${orderNumber}\n\n*Productos:*\n${orderDetails}\n\n*Total: $${total.toLocaleString()}*\n\n*Datos del Cliente:*\n• Nombre: ${formData.name}\n• Teléfono: ${formData.phone}\n• Email: ${formData.email}\n• Dirección: ${formData.address}\n\n${formData.notes ? `*Notas adicionales:*\n${formData.notes}\n\n` : ''}¡Gracias por elegir MDG JEWELRY!`;
    
    const phone = '593939206479'; // Número limpio sin espacios ni símbolos
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    
    onOrderComplete();
  };

  const handleEmailOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const orderNumber = generateOrderNumber();
      const orderData = {
        customerName: formData.name,
        customerEmail: formData.email,
        customerPhone: formData.phone,
        customerAddress: formData.address,
        items: items.map(item => ({
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          total: item.price * item.quantity
        })),
        totalAmount: total,
        orderDate: new Date().toLocaleDateString('es-CO'),
        orderNumber
      };

      // Enviar email al negocio
      const businessEmailSent = await sendOrderEmail(orderData);
      
      // Enviar confirmación al cliente
      const customerEmailSent = await sendCustomerConfirmation(orderData);

      if (businessEmailSent) {
        setSubmitStatus('success');
        setTimeout(() => {
          onOrderComplete();
        }, 2000);
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Error processing order:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid = formData.name && formData.email && formData.phone && formData.address;

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Finalizar Pedido</h3>
        <p className="text-gray-600">Elige tu método preferido para realizar el pedido</p>
      </div>

      {/* Method Selection */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <button
          onClick={() => setPreferredMethod('whatsapp')}
          className={`p-4 rounded-lg border-2 transition-all duration-200 ${
            preferredMethod === 'whatsapp'
              ? 'border-green-500 bg-green-50 text-green-700'
              : 'border-gray-200 hover:border-green-300'
          }`}
        >
          <MessageCircle className="w-6 h-6 mx-auto mb-2" />
          <span className="font-medium">WhatsApp</span>
          <p className="text-xs mt-1 opacity-75">Respuesta inmediata</p>
        </button>
        
        <button
          onClick={() => setPreferredMethod('email')}
          className={`p-4 rounded-lg border-2 transition-all duration-200 ${
            preferredMethod === 'email'
              ? 'border-blue-500 bg-blue-50 text-blue-700'
              : 'border-gray-200 hover:border-blue-300'
          }`}
        >
          <Mail className="w-6 h-6 mx-auto mb-2" />
          <span className="font-medium">Email</span>
          <p className="text-xs mt-1 opacity-75">Confirmación automática</p>
        </button>
      </div>

      {/* Order Summary */}
      <div className="bg-gray-50 rounded-lg p-4 mb-6">
        <h4 className="font-semibold text-gray-900 mb-3">Resumen del Pedido</h4>
        <div className="space-y-2">
          {items.map((item) => (
            <div key={item.id} className="flex justify-between text-sm">
              <span>{item.name} x{item.quantity}</span>
              <span>${(item.price * item.quantity).toLocaleString()}</span>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-200 mt-3 pt-3">
          <div className="flex justify-between font-bold">
            <span>Total:</span>
            <span>${total.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Customer Form */}
      <form onSubmit={handleEmailOrder} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <User className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Nombre completo *"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              required
            />
          </div>
          
          <div className="relative">
            <Phone className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
            <input
              type="tel"
              placeholder="Teléfono *"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              required
            />
          </div>
        </div>

        <div className="relative">
          <Mail className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
          <input
            type="email"
            placeholder="Email *"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
            required
          />
        </div>

        <div className="relative">
          <MapPin className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
          <textarea
            placeholder="Dirección de entrega *"
            value={formData.address}
            onChange={(e) => setFormData({...formData, address: e.target.value})}
            rows={3}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent resize-none"
            required
          />
        </div>

        <textarea
          placeholder="Notas adicionales (opcional)"
          value={formData.notes}
          onChange={(e) => setFormData({...formData, notes: e.target.value})}
          rows={2}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent resize-none"
        />

        {/* Submit Buttons */}
        <div className="flex space-x-3 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
          >
            Cancelar
          </button>
          
          {preferredMethod === 'whatsapp' ? (
            <button
              type="button"
              onClick={handleWhatsAppOrder}
              disabled={!isFormValid}
              className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Enviar por WhatsApp</span>
            </button>
          ) : (
            <button
              type="submit"
              disabled={!isFormValid || isSubmitting}
              className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              ) : (
                <Send className="w-5 h-5" />
              )}
              <span>{isSubmitting ? 'Enviando...' : 'Enviar por Email'}</span>
            </button>
          )}
        </div>

        {/* Status Messages */}
        {submitStatus === 'success' && (
          <div className="flex items-center space-x-2 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700">
            <CheckCircle className="w-5 h-5" />
            <span>¡Pedido enviado exitosamente! Recibirás una confirmación por email.</span>
          </div>
        )}
        
        {submitStatus === 'error' && (
          <div className="flex items-center space-x-2 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
            <AlertCircle className="w-5 h-5" />
            <span>Error al enviar el pedido. Por favor, intenta nuevamente o usa WhatsApp.</span>
          </div>
        )}
      </form>
    </div>
  );
}