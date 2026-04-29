import { Product } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Smartphone X1',
    description: 'Pantalla AMOLED de 6.5 pulgadas, procesador octa-core, 128GB de almacenamiento y batería de 4500mAh. Ideal para alto rendimiento.',
    price: 799.99,
    category: 'Telefonía',
    emoji: '📱',
  },
  {
    id: '2',
    name: 'Tablet Pro',
    description: '10 pulgadas, 4G, procesador octa-core, 256GB de almacenamiento. Perfecta para trabajo y entretenimiento en cualquier lugar.',
    price: 549.99,
    category: 'Tablets',
    emoji: '📟',
  },
  {
    id: '3',
    name: 'Auriculares BT',
    description: 'Cancelación de ruido activa, hasta 30h de batería, sonido Hi-Fi y micrófono integrado. Conexión Bluetooth 5.2.',
    price: 129.99,
    category: 'Audio',
    emoji: '🎧',
  },
  {
    id: '4',
    name: 'Cámara DSL',
    description: '24MP, lente intercambiable, grabación 4K, estabilizador óptico y conectividad WiFi. Para fotografía profesional.',
    price: 1199.99,
    category: 'Fotografía',
    emoji: '📷',
  },
  {
    id: '5',
    name: 'Laptop UltraSlim',
    description: 'Procesador Intel Core i7, 16GB RAM, SSD 512GB, pantalla FHD de 14 pulgadas y batería de larga duración.',
    price: 1349.99,
    category: 'Computación',
    emoji: '💻',
  },
  {
    id: '6',
    name: 'Smartwatch Sport',
    description: 'Monitor de frecuencia cardíaca, GPS integrado, resistente al agua 50m, pantalla AMOLED y correa deportiva.',
    price: 249.99,
    category: 'Wearables',
    emoji: '⌚',
  },
];
