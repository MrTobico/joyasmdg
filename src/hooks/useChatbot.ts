import { useState, useEffect } from 'react';
import type { ChatMessage, ChatSession, ChatbotContent, ChatbotSettings, ChatbotButton } from '../types/Chatbot';

export function useChatbot() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [currentSession, setCurrentSession] = useState<ChatSession | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const [currentMenu, setCurrentMenu] = useState<string>('inicio');
  
  const [chatbotContent, setChatbotContent] = useState<Record<string, ChatbotContent>>({
    inicio: {
      id: 'inicio',
      section: 'inicio',
      title: '¡Bienvenido a MDG JEWELRY! 💎',
      content: `¡Hola! Soy el asistente virtual de MDG JEWELRY, especialistas en joyas de simulación premium.

¿En qué puedo ayudarte hoy?

Puedes preguntarme sobre:
• Nuestros productos y colecciones
• Precios y disponibilidad
• Información de la empresa
• Cómo realizar un pedido

¡Estoy aquí para ayudarte!`,
      buttons: [
        { id: '1', text: '💎 Ver Productos', action: 'menu', value: 'productos' },
        { id: '2', text: '✨ Colecciones', action: 'menu', value: 'colecciones' },
        { id: '3', text: '📞 Contacto', action: 'menu', value: 'contacto' },
        { id: '4', text: '📱 Hablar por WhatsApp', action: 'whatsapp', value: '¡Hola! Me interesa conocer más sobre MDG JEWELRY' }
      ],
      isActive: true,
      updatedAt: new Date()
    },
    productos: {
      id: 'productos',
      section: 'productos',
      title: '💎 Nuestros Productos',
      content: `En MDG JEWELRY ofrecemos una amplia gama de joyas de simulación premium:

🔸 **ANILLOS**
• Solitarios de compromiso
• Alianzas matrimoniales
• Anillos de cocktail
• Diseños personalizados

🔸 **COLLARES**
• Cadenas de oro y plata
• Collares con dijes
• Gargantillas elegantes
• Sets coordinados

🔸 **PULSERAS**
• Pulseras de tenis
• Brazaletes rígidos
• Pulseras de cadena
• Diseños modernos

🔸 **ARETES**
• Studs clásicos
• Aretes colgantes
• Hoops de diferentes tamaños
• Diseños únicos

Todos nuestros productos están fabricados con materiales de la más alta calidad y técnicas avanzadas de I+D.`,
      buttons: [
        { id: '1', text: '💍 Ver Anillos', action: 'whatsapp', value: 'Me interesan los anillos de MDG JEWELRY' },
        { id: '2', text: '📿 Ver Collares', action: 'whatsapp', value: 'Me interesan los collares de MDG JEWELRY' },
        { id: '3', text: '💫 Ver Pulseras', action: 'whatsapp', value: 'Me interesan las pulseras de MDG JEWELRY' },
        { id: '4', text: '🏠 Volver al Inicio', action: 'menu', value: 'inicio' }
      ],
      isActive: true,
      updatedAt: new Date()
    },
    colecciones: {
      id: 'colecciones',
      section: 'colecciones',
      title: '✨ Nuestras Colecciones',
      content: `Descubre nuestras exclusivas colecciones diseñadas para cada ocasión especial:

🌟 **COLECCIÓN ELEGANCE**
Piezas clásicas y atemporales para ocasiones formales. Diseños sofisticados que nunca pasan de moda.

💫 **COLECCIÓN MODERN**
Joyas contemporáneas con líneas limpias y diseños minimalistas. Perfectas para el uso diario.

👑 **COLECCIÓN ROYAL**
Nuestra línea más exclusiva con diseños inspirados en la realeza. Piezas únicas para momentos especiales.

💖 **COLECCIÓN ROMANTIC**
Diseños delicados y femeninos, ideales para regalos románticos y celebraciones del amor.

🎉 **COLECCIÓN CELEBRATION**
Joyas llamativas y brillantes para fiestas y celebraciones especiales.

Cada colección refleja nuestro compromiso con la calidad y la innovación en el diseño.`,
      buttons: [
        { id: '1', text: '🌟 Colección Elegance', action: 'whatsapp', value: 'Me interesa la Colección Elegance de MDG JEWELRY' },
        { id: '2', text: '💫 Colección Modern', action: 'whatsapp', value: 'Me interesa la Colección Modern de MDG JEWELRY' },
        { id: '3', text: '👑 Colección Royal', action: 'whatsapp', value: 'Me interesa la Colección Royal de MDG JEWELRY' },
        { id: '4', text: '🏠 Volver al Inicio', action: 'menu', value: 'inicio' }
      ],
      isActive: true,
      updatedAt: new Date()
    },
    'sobre-nosotros': {
      id: 'sobre-nosotros',
      section: 'sobre-nosotros',
      title: '👥 Sobre MDG JEWELRY',
      content: `**MDG JEWELRY** - Especialistas en Joyas de Simulación Premium

🏢 **NUESTRA EMPRESA**
Somos una empresa líder especializada en la producción e investigación y desarrollo de joyas de simulación con calidad profesional y una marca excelente.

🔬 **INVESTIGACIÓN Y DESARROLLO**
Contamos con un equipo dedicado de I+D que trabaja constantemente en:
• Nuevos materiales y técnicas de fabricación
• Innovación en diseños y acabados
• Control de calidad riguroso
• Mejora continua de procesos

⭐ **NUESTRA MISIÓN**
Ofrecer joyas de simulación de la más alta calidad que combinen elegancia, durabilidad y accesibilidad, permitiendo a nuestros clientes lucir espectaculares sin comprometer su presupuesto.

🎯 **NUESTRA VISIÓN**
Ser reconocidos como la marca líder en joyas de simulación premium, estableciendo nuevos estándares de calidad y diseño en la industria.

💎 **NUESTROS VALORES**
• Calidad excepcional en cada pieza
• Innovación constante
• Atención personalizada al cliente
• Compromiso con la excelencia`,
      buttons: [
        { id: '1', text: '💎 Ver Productos', action: 'menu', value: 'productos' },
        { id: '2', text: '📞 Contactar', action: 'menu', value: 'contacto' },
        { id: '3', text: '📱 WhatsApp', action: 'whatsapp', value: 'Quiero conocer más sobre MDG JEWELRY' },
        { id: '4', text: '🏠 Volver al Inicio', action: 'menu', value: 'inicio' }
      ],
      isActive: true,
      updatedAt: new Date()
    },
    contacto: {
      id: 'contacto',
      section: 'contacto',
      title: '📞 Contacto',
      content: `¡Estamos aquí para ayudarte! Contáctanos a través de cualquiera de nuestros canales:

📱 **WHATSAPP**
+593 93 920 6479
¡Respuesta inmediata! Ideal para consultas rápidas y pedidos.

📧 **EMAIL**
info@mdgjewelry.com
pedidos@mdgjewelry.com

🏢 **DIRECCIÓN**
Bogotá, Colombia
(Dirección específica disponible por WhatsApp)

🕒 **HORARIOS DE ATENCIÓN**
Lunes a Viernes: 8:00 AM - 6:00 PM
Sábados: 9:00 AM - 4:00 PM
Domingos: Solo WhatsApp

💬 **REDES SOCIALES**
Instagram: @mdgjewelry
Facebook: MDG JEWELRY

¿Tienes alguna pregunta específica? ¡No dudes en contactarnos!`,
      buttons: [
        { id: '1', text: '📱 Abrir WhatsApp', action: 'whatsapp', value: '¡Hola! Quiero contactar con MDG JEWELRY' },
        { id: '2', text: '💎 Ver Productos', action: 'menu', value: 'productos' },
        { id: '3', text: '📋 Hacer Pedido', action: 'whatsapp', value: 'Quiero hacer un pedido en MDG JEWELRY' },
        { id: '4', text: '🏠 Volver al Inicio', action: 'menu', value: 'inicio' }
      ],
      isActive: true,
      updatedAt: new Date()
    }
  });

  const [settings, setSettings] = useState<ChatbotSettings>({
    welcomeMessage: '¡Hola! Bienvenido a MDG JEWELRY. ¿En qué puedo ayudarte hoy?',
    businessHours: {
      enabled: true,
      start: '08:00',
      end: '18:00',
      timezone: 'America/Bogota'
    },
    autoResponses: {
      enabled: true,
      delay: 1000
    },
    whatsappNumber: '+593 93 920 6479',
    companyInfo: {
      name: 'MDG JEWELRY',
      address: 'Bogotá, Colombia',
      email: 'info@mdgjewelry.com',
      phone: '+593 93 920 6479'
    }
  });

  // Load data from localStorage
  useEffect(() => {
    const savedContent = localStorage.getItem('mdgjewelry-chatbot-content');
    const savedSettings = localStorage.getItem('mdgjewelry-chatbot-settings');
    
    if (savedContent) {
      try {
        const parsed = JSON.parse(savedContent);
        const contentWithDates = Object.keys(parsed).reduce((acc, key) => {
          acc[key] = {
            ...parsed[key],
            updatedAt: new Date(parsed[key].updatedAt)
          };
          return acc;
        }, {} as Record<string, ChatbotContent>);
        setChatbotContent(contentWithDates);
      } catch (error) {
        console.error('Error loading chatbot content:', error);
      }
    }

    if (savedSettings) {
      try {
        setSettings(JSON.parse(savedSettings));
      } catch (error) {
        console.error('Error loading chatbot settings:', error);
      }
    }

    // Initialize with welcome message
    const welcomeMessage: ChatMessage = {
      id: Date.now().toString(),
      text: settings.welcomeMessage,
      sender: 'bot',
      timestamp: new Date(),
      type: 'menu'
    };
    setMessages([welcomeMessage]);
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('mdgjewelry-chatbot-content', JSON.stringify(chatbotContent));
  }, [chatbotContent]);

  useEffect(() => {
    localStorage.setItem('mdgjewelry-chatbot-settings', JSON.stringify(settings));
  }, [settings]);

  const sendMessage = (text: string) => {
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      const response = generateBotResponse(text.toLowerCase());
      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: response.text,
        sender: 'bot',
        timestamp: new Date(),
        type: response.type
      };

      setMessages(prev => [...prev, botMessage]);
      setCurrentMenu(response.menu || currentMenu);
      setIsTyping(false);
    }, settings.autoResponses.delay);
  };

  const generateBotResponse = (userInput: string): { text: string; type?: string; menu?: string } => {
    // Check for specific menu requests
    if (chatbotContent[userInput]) {
      setCurrentMenu(userInput);
      return {
        text: chatbotContent[userInput].content,
        type: 'menu',
        menu: userInput
      };
    }

    // Handle common queries
    if (userInput.includes('precio') || userInput.includes('costo') || userInput.includes('valor')) {
      return {
        text: 'Nuestros precios varían según el producto y diseño. Te invito a contactarnos por WhatsApp para recibir información detallada y personalizada sobre precios. ¡También tenemos promociones especiales!',
        type: 'text'
      };
    }

    if (userInput.includes('envio') || userInput.includes('entrega') || userInput.includes('domicilio')) {
      return {
        text: 'Realizamos envíos a toda Colombia. Los tiempos de entrega varían según la ciudad:\n\n• Bogotá: 1-2 días hábiles\n• Ciudades principales: 2-3 días hábiles\n• Otras ciudades: 3-5 días hábiles\n\n¡Contáctanos por WhatsApp para más detalles!',
        type: 'text'
      };
    }

    if (userInput.includes('garantia') || userInput.includes('calidad')) {
      return {
        text: 'Todas nuestras joyas cuentan con garantía de calidad. Utilizamos materiales premium y técnicas avanzadas de I+D. Si tienes algún problema con tu compra, contáctanos y lo solucionaremos inmediatamente.',
        type: 'text'
      };
    }

    if (userInput.includes('pago') || userInput.includes('forma de pago')) {
      return {
        text: 'Aceptamos múltiples formas de pago:\n\n• Transferencia bancaria\n• PSE\n• Tarjetas de crédito y débito\n• Efectivo (entregas en Bogotá)\n• Pago contra entrega\n\n¡Elige la que más te convenga!',
        type: 'text'
      };
    }

    // Default response
    return {
      text: 'Gracias por tu mensaje. Para brindarte la mejor atención personalizada, te invito a contactarnos directamente por WhatsApp donde podremos resolver todas tus dudas de manera inmediata.',
      type: 'text'
    };
  };

  const updateContent = (id: string, content: ChatbotContent) => {
    setChatbotContent(prev => ({
      ...prev,
      [id]: {
        ...content,
        updatedAt: new Date()
      }
    }));
  };

  const updateSettings = (newSettings: ChatbotSettings) => {
    setSettings(newSettings);
  };

  const addButton = (sectionId: string, button: ChatbotButton) => {
    setChatbotContent(prev => ({
      ...prev,
      [sectionId]: {
        ...prev[sectionId],
        buttons: [...(prev[sectionId].buttons || []), button],
        updatedAt: new Date()
      }
    }));
  };

  const removeButton = (sectionId: string, buttonId: string) => {
    setChatbotContent(prev => ({
      ...prev,
      [sectionId]: {
        ...prev[sectionId],
        buttons: prev[sectionId].buttons?.filter(b => b.id !== buttonId) || [],
        updatedAt: new Date()
      }
    }));
  };

  const updateButton = (sectionId: string, buttonId: string, button: ChatbotButton) => {
    setChatbotContent(prev => ({
      ...prev,
      [sectionId]: {
        ...prev[sectionId],
        buttons: prev[sectionId].buttons?.map(b => b.id === buttonId ? button : b) || [],
        updatedAt: new Date()
      }
    }));
  };

  return {
    messages,
    currentSession,
    isTyping,
    currentMenu,
    chatbotContent,
    settings,
    sendMessage,
    updateContent,
    updateSettings,
    addButton,
    removeButton,
    updateButton
  };
}