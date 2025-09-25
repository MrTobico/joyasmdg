export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  type?: 'text' | 'product' | 'menu' | 'contact';
}

export interface ChatSession {
  id: string;
  userId: string;
  messages: ChatMessage[];
  currentMenu: string;
  userInfo?: {
    name?: string;
    phone?: string;
    email?: string;
  };
  createdAt: Date;
  lastActivity: Date;
}

export interface ChatbotContent {
  id: string;
  section: 'inicio' | 'productos' | 'colecciones' | 'sobre-nosotros' | 'contacto';
  title: string;
  content: string;
  buttons?: ChatbotButton[];
  isActive: boolean;
  updatedAt: Date;
}

export interface ChatbotButton {
  id: string;
  text: string;
  action: 'menu' | 'whatsapp' | 'product' | 'contact';
  value?: string;
}

export interface ChatbotSettings {
  welcomeMessage: string;
  businessHours: {
    enabled: boolean;
    start: string;
    end: string;
    timezone: string;
  };
  autoResponses: {
    enabled: boolean;
    delay: number;
  };
  whatsappNumber: string;
  companyInfo: {
    name: string;
    address: string;
    email: string;
    phone: string;
  };
}