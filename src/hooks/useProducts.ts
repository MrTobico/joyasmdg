import { useState, useEffect } from 'react';
import type { Product } from '../types/Product';

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load products from localStorage on mount
  useEffect(() => {
    const savedProducts = localStorage.getItem('mdgjewelry-products');
    if (savedProducts) {
      try {
        const parsed = JSON.parse(savedProducts);
        const productsWithDates = parsed.map((p: any) => ({
          ...p,
          createdAt: new Date(p.createdAt)
        }));
        setProducts(productsWithDates);
      } catch (error) {
        console.error('Error loading products:', error);
        setProducts(getInitialProducts());
      }
    } else {
      // Set initial demo products
      setProducts(getInitialProducts());
    }
    setIsLoaded(true);
  }, []);

  // Save products to localStorage whenever products change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('mdgjewelry-products', JSON.stringify(products));
    }
  }, [products, isLoaded]);

  const getInitialProducts = (): Product[] => [
    {
      id: '1',
      name: 'Anillo Solitario Diamante Premium',
      description: 'Elegante anillo solitario con diamante simulado de corte brillante. Engaste clásico en oro blanco 18k. Perfecto para compromiso o ocasiones especiales.',
      price: 450000,
      category: 'Anillos',
      image: 'https://images.pexels.com/photos/1472803/pexels-photo-1472803.jpeg?auto=compress&cs=tinysrgb&w=800',
      inStock: true,
      featured: true,
      createdAt: new Date()
    },
    {
      id: '2',
      name: 'Collar Perlas Cultivadas Elegance',
      description: 'Hermoso collar de perlas cultivadas con broche de oro rosa. Diseño clásico y atemporal que complementa cualquier outfit elegante.',
      price: 320000,
      category: 'Collares',
      image: 'https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=800',
      inStock: true,
      featured: true,
      createdAt: new Date()
    },
    {
      id: '3',
      name: 'Pulsera Tennis Diamantes',
      description: 'Pulsera tennis con diamantes simulados de alta calidad. Engaste en oro blanco con cierre de seguridad. Brillo excepcional garantizado.',
      price: 280000,
      category: 'Pulseras',
      image: 'https://images.pexels.com/photos/1454172/pexels-photo-1454172.jpeg?auto=compress&cs=tinysrgb&w=800',
      inStock: true,
      featured: false,
      createdAt: new Date()
    },
    {
      id: '4',
      name: 'Aretes Gota Esmeralda Royal',
      description: 'Aretes colgantes con esmeraldas simuladas y diamantes. Diseño sofisticado en oro amarillo 18k. Ideales para eventos especiales.',
      price: 380000,
      category: 'Aretes',
      image: 'https://images.pexels.com/photos/1454173/pexels-photo-1454173.jpeg?auto=compress&cs=tinysrgb&w=800',
      inStock: true,
      featured: true,
      createdAt: new Date()
    },
    {
      id: '5',
      name: 'Anillo Compromiso Halo',
      description: 'Anillo de compromiso con diamante central rodeado de halo. Banda pavé en oro blanco. Diseño romántico y brillante.',
      price: 520000,
      category: 'Anillos',
      image: 'https://images.pexels.com/photos/1454174/pexels-photo-1454174.jpeg?auto=compress&cs=tinysrgb&w=800',
      inStock: true,
      featured: true,
      createdAt: new Date()
    },
    {
      id: '6',
      name: 'Collar Cadena Oro Rosa Modern',
      description: 'Cadena moderna en oro rosa con dije geométrico. Diseño minimalista y contemporáneo. Perfecto para uso diario.',
      price: 180000,
      category: 'Collares',
      image: 'https://images.pexels.com/photos/1454175/pexels-photo-1454175.jpeg?auto=compress&cs=tinysrgb&w=800',
      inStock: true,
      featured: false,
      createdAt: new Date()
    }
  ];

  const addProduct = (productData: Omit<Product, 'id' | 'createdAt'>) => {
    const newProduct: Product = {
      ...productData,
      id: Date.now().toString(),
      createdAt: new Date()
    };
    setProducts(prev => [newProduct, ...prev]);
    return newProduct;
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts(prev => prev.map(product => 
      product.id === id ? { ...product, ...updates } : product
    ));
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(product => product.id !== id));
  };

  return {
    products,
    addProduct,
    updateProduct,
    deleteProduct
  };
}