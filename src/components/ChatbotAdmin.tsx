import React, { useState } from 'react';
import { X, Save, Plus, Trash2, Edit, MessageSquare, Settings, Eye } from 'lucide-react';
import { useChatbot } from '../hooks/useChatbot';
import type { ChatbotContent, ChatbotButton } from '../types/Chatbot';

interface ChatbotAdminProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ChatbotAdmin({ isOpen, onClose }: ChatbotAdminProps) {
  const { 
    chatbotContent, 
    settings, 
    updateContent, 
    updateSettings,
    addButton,
    removeButton,
    updateButton 
  } = useChatbot();
  
  const [activeTab, setActiveTab] = useState<'content' | 'settings'>('content');
  const [selectedSection, setSelectedSection] = useState<string>('inicio');
  const [editingContent, setEditingContent] = useState<ChatbotContent | null>(null);
  const [editingButton, setEditingButton] = useState<ChatbotButton | null>(null);

  const sections = [
    { id: 'inicio', name: 'Inicio', icon: '🏠' },
    { id: 'productos', name: 'Productos', icon: '💎' },
    { id: 'colecciones', name: 'Colecciones', icon: '✨' },
    { id: 'sobre-nosotros', name: 'Sobre Nosotros', icon: '👥' },
    { id: 'contacto', name: 'Contacto', icon: '📞' }
  ];

  const handleSaveContent = () => {
    if (editingContent) {
      updateContent(editingContent.id, editingContent);
      setEditingContent(null);
    }
  };

  const handleAddButton = () => {
    const newButton: ChatbotButton = {
      id: Date.now().toString(),
      text: 'Nuevo Botón',
      action: 'menu',
      value: ''
    };
    addButton(selectedSection, newButton);
  };

  const handleSaveButton = () => {
    if (editingButton) {
      updateButton(selectedSection, editingButton.id, editingButton);
      setEditingButton(null);
    }
  };

  if (!isOpen) return null;

  const currentContent = chatbotContent[selectedSection];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
      <div className="bg-white rounded-xl max-w-6xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
        <div className="flex justify-between items-center p-6 border-b border-gray-200 bg-gradient-to-r from-green-50 to-blue-50">
          <h2 className="text-2xl font-bold text-gray-900">Panel de Chatbot</h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors duration-200"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => setActiveTab('content')}
            className={`flex-1 py-4 px-6 text-center font-medium transition-colors duration-200 ${
              activeTab === 'content'
                ? 'border-b-2 border-green-500 text-green-600 bg-green-50'
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
            }`}
          >
            <MessageSquare className="w-5 h-5 inline mr-2" />
            Contenido del Chat
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`flex-1 py-4 px-6 text-center font-medium transition-colors duration-200 ${
              activeTab === 'settings'
                ? 'border-b-2 border-green-500 text-green-600 bg-green-50'
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Settings className="w-5 h-5 inline mr-2" />
            Configuración
          </button>
        </div>
        
        <div className="flex h-[calc(90vh-180px)]">
          {activeTab === 'content' && (
            <>
              {/* Sidebar */}
              <div className="w-1/3 border-r border-gray-200 overflow-y-auto">
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-4">Secciones del Chatbot</h3>
                  <div className="space-y-2">
                    {sections.map((section) => (
                      <button
                        key={section.id}
                        onClick={() => setSelectedSection(section.id)}
                        className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-colors duration-200 ${
                          selectedSection === section.id
                            ? 'bg-green-100 text-green-700 border border-green-200'
                            : 'hover:bg-gray-50 text-gray-700'
                        }`}
                      >
                        <span className="text-xl">{section.icon}</span>
                        <span className="font-medium">{section.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Content Editor */}
              <div className="flex-1 overflow-y-auto p-6">
                {currentContent && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold text-gray-900">
                        Editar: {sections.find(s => s.id === selectedSection)?.name}
                      </h3>
                      <button
                        onClick={() => setEditingContent(currentContent)}
                        className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                        <span>Editar Contenido</span>
                      </button>
                    </div>

                    {editingContent ? (
                      <div className="space-y-4 bg-gray-50 p-6 rounded-lg">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Título
                          </label>
                          <input
                            type="text"
                            value={editingContent.title}
                            onChange={(e) => setEditingContent({
                              ...editingContent,
                              title: e.target.value
                            })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Contenido del Mensaje
                          </label>
                          <textarea
                            value={editingContent.content}
                            onChange={(e) => setEditingContent({
                              ...editingContent,
                              content: e.target.value
                            })}
                            rows={6}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                            placeholder="Escribe el mensaje que verán los usuarios..."
                          />
                        </div>

                        <div className="flex space-x-3">
                          <button
                            onClick={handleSaveContent}
                            className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                          >
                            <Save className="w-4 h-4" />
                            <span>Guardar</span>
                          </button>
                          <button
                            onClick={() => setEditingContent(null)}
                            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                          >
                            Cancelar
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-white border border-gray-200 rounded-lg p-6">
                        <h4 className="font-semibold text-gray-900 mb-3">{currentContent.title}</h4>
                        <p className="text-gray-600 whitespace-pre-wrap mb-4">{currentContent.content}</p>
                        <span className="text-xs text-gray-500">
                          Última actualización: {currentContent.updatedAt.toLocaleString('es-ES')}
                        </span>
                      </div>
                    )}

                    {/* Buttons Section */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h4 className="text-lg font-semibold text-gray-900">Botones de Respuesta</h4>
                        <button
                          onClick={handleAddButton}
                          className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                          <span>Agregar Botón</span>
                        </button>
                      </div>

                      <div className="space-y-3">
                        {currentContent.buttons?.map((button) => (
                          <div key={button.id} className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg border">
                            {editingButton?.id === button.id ? (
                              <div className="flex-1 grid grid-cols-3 gap-3">
                                <input
                                  type="text"
                                  value={editingButton.text}
                                  onChange={(e) => setEditingButton({
                                    ...editingButton,
                                    text: e.target.value
                                  })}
                                  className="px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                  placeholder="Texto del botón"
                                />
                                <select
                                  value={editingButton.action}
                                  onChange={(e) => setEditingButton({
                                    ...editingButton,
                                    action: e.target.value as any
                                  })}
                                  className="px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                >
                                  <option value="menu">Menú</option>
                                  <option value="whatsapp">WhatsApp</option>
                                  <option value="contact">Contacto</option>
                                </select>
                                <input
                                  type="text"
                                  value={editingButton.value || ''}
                                  onChange={(e) => setEditingButton({
                                    ...editingButton,
                                    value: e.target.value
                                  })}
                                  className="px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                  placeholder="Valor/Mensaje"
                                />
                                <div className="col-span-3 flex space-x-2">
                                  <button
                                    onClick={handleSaveButton}
                                    className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600 transition-colors text-sm"
                                  >
                                    Guardar
                                  </button>
                                  <button
                                    onClick={() => setEditingButton(null)}
                                    className="px-3 py-1 border border-gray-300 text-gray-700 rounded hover:bg-gray-50 transition-colors text-sm"
                                  >
                                    Cancelar
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <>
                                <div className="flex-1">
                                  <div className="font-medium text-gray-900">{button.text}</div>
                                  <div className="text-sm text-gray-500">
                                    Acción: {button.action} {button.value && `• ${button.value}`}
                                  </div>
                                </div>
                                <div className="flex space-x-2">
                                  <button
                                    onClick={() => setEditingButton(button)}
                                    className="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded transition-colors"
                                  >
                                    <Edit className="w-4 h-4" />
                                  </button>
                                  <button
                                    onClick={() => removeButton(selectedSection, button.id)}
                                    className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded transition-colors"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}

          {activeTab === 'settings' && (
            <div className="flex-1 overflow-y-auto p-6">
              <div className="max-w-2xl space-y-6">
                <h3 className="text-xl font-bold text-gray-900">Configuración del Chatbot</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Mensaje de Bienvenida
                    </label>
                    <textarea
                      value={settings.welcomeMessage}
                      onChange={(e) => updateSettings({
                        ...settings,
                        welcomeMessage: e.target.value
                      })}
                      rows={3}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Número de WhatsApp
                    </label>
                    <input
                      type="text"
                      value={settings.whatsappNumber}
                      onChange={(e) => updateSettings({
                        ...settings,
                        whatsappNumber: e.target.value
                      })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="+593 93 920 6479"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Horario de Inicio
                      </label>
                      <input
                        type="time"
                        value={settings.businessHours.start}
                        onChange={(e) => updateSettings({
                          ...settings,
                          businessHours: {
                            ...settings.businessHours,
                            start: e.target.value
                          }
                        })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Horario de Fin
                      </label>
                      <input
                        type="time"
                        value={settings.businessHours.end}
                        onChange={(e) => updateSettings({
                          ...settings,
                          businessHours: {
                            ...settings.businessHours,
                            end: e.target.value
                          }
                        })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-3">Información de la Empresa</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="text"
                        value={settings.companyInfo.name}
                        onChange={(e) => updateSettings({
                          ...settings,
                          companyInfo: {
                            ...settings.companyInfo,
                            name: e.target.value
                          }
                        })}
                        className="px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="Nombre de la empresa"
                      />
                      <input
                        type="email"
                        value={settings.companyInfo.email}
                        onChange={(e) => updateSettings({
                          ...settings,
                          companyInfo: {
                            ...settings.companyInfo,
                            email: e.target.value
                          }
                        })}
                        className="px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="Email"
                      />
                      <input
                        type="text"
                        value={settings.companyInfo.phone}
                        onChange={(e) => updateSettings({
                          ...settings,
                          companyInfo: {
                            ...settings.companyInfo,
                            phone: e.target.value
                          }
                        })}
                        className="px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="Teléfono"
                      />
                      <input
                        type="text"
                        value={settings.companyInfo.address}
                        onChange={(e) => updateSettings({
                          ...settings,
                          companyInfo: {
                            ...settings.companyInfo,
                            address: e.target.value
                          }
                        })}
                        className="px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="Dirección"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}