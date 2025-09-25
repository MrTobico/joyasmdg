import emailjs from 'emailjs-com';

// Configuración de EmailJS
const SERVICE_ID = 'service_mdgjewelry'; // Reemplazar con tu Service ID
const TEMPLATE_ID = 'template_orders'; // Reemplazar con tu Template ID  
const USER_ID = 'your_user_id'; // Reemplazar con tu User ID

export interface OrderData {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerAddress: string;
  items: Array<{
    name: string;
    price: number;
    quantity: number;
    total: number;
  }>;
  totalAmount: number;
  orderDate: string;
  orderNumber: string;
}

export const sendOrderEmail = async (orderData: OrderData): Promise<boolean> => {
  try {
    const templateParams = {
      to_email: 'pedidos@mdgjewelry.com', // Email donde recibirás los pedidos
      customer_name: orderData.customerName,
      customer_email: orderData.customerEmail,
      customer_phone: orderData.customerPhone,
      customer_address: orderData.customerAddress,
      order_number: orderData.orderNumber,
      order_date: orderData.orderDate,
      total_amount: orderData.totalAmount.toLocaleString(),
      items_list: orderData.items.map(item => 
        `• ${item.name} x${item.quantity} - $${item.total.toLocaleString()}`
      ).join('\n'),
      items_count: orderData.items.reduce((sum, item) => sum + item.quantity, 0)
    };

    const response = await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      templateParams,
      USER_ID
    );

    return response.status === 200;
  } catch (error) {
    console.error('Error sending email:', error);
    return false;
  }
};

export const sendCustomerConfirmation = async (orderData: OrderData): Promise<boolean> => {
  try {
    const templateParams = {
      to_email: orderData.customerEmail,
      customer_name: orderData.customerName,
      order_number: orderData.orderNumber,
      order_date: orderData.orderDate,
      total_amount: orderData.totalAmount.toLocaleString(),
      items_list: orderData.items.map(item => 
        `• ${item.name} x${item.quantity} - $${item.total.toLocaleString()}`
      ).join('\n'),
      company_name: 'MDG JEWELRY',
      company_phone: '+57 300 123 4567', // Reemplazar con tu número
      company_email: 'info@mdgjewelry.com'
    };

    const response = await emailjs.send(
      SERVICE_ID,
      'template_confirmation', // Template para confirmación al cliente
      templateParams,
      USER_ID
    );

    return response.status === 200;
  } catch (error) {
    console.error('Error sending confirmation email:', error);
    return false;
  }
};