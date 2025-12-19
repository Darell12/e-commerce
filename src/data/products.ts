import { Product } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Auriculares Bluetooth Premium',
    price: 249900,
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Premium%20bluetooth%20headphones%20on%20white%20background%20modern%20design%20sleek%20minimalist&image_size=square',
    description: 'Auriculares inalámbricos de alta calidad con cancelación de ruido activa, batería de 30 horas y sonido envolvente. Perfectos para trabajo y entretenimiento.',
    category: 'electronics',
    featured: true,
    stock: 15
  },
  {
    id: '2',
    name: 'Smartwatch Deportivo',
    price: 800000,
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Modern%20sport%20smartwatch%20black%20and%20silver%20design%20on%20white%20background&image_size=square',
    description: 'Reloj inteligente con GPS integrado, monitor de frecuencia cardíaca, resistente al agua y batería de larga duración. Ideal para deportistas.',
    category: 'electronics',
    featured: true,
    stock: 8
  },
  {
    id: '3',
    name: 'Teclado Mecánico RGB',
    price: 329900,
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=RGB%20mechanical%20keyboard%20gamer%20style%20colorful%20backlit%20on%20white%20background&image_size=square',
    description: 'Teclado mecánico profesional con switches azules, retroiluminación RGB personalizable y diseño ergonómico. Perfecto para gaming y productividad.',
    category: 'electronics',
    featured: true,
    stock: 12
  },
  {
    id: '4',
    name: 'Mouse Inalámbrico Pro',
    price: 199900,
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Professional%20wireless%20mouse%20ergonomic%20design%20black%20and%20gray%20on%20white%20background&image_size=square',
    description: 'Mouse inalámbrico de precisión con sensor óptico avanzado, diseño ergonómico y batería recargable. Compatible con todos los sistemas operativos.',
    category: 'electronics',
    featured: true,
    stock: 20
  },
  {
    id: '5',
    name: 'Cámara Web HD',
    price: 299900,
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=HD%20webcam%20modern%20design%20black%20color%20on%20white%20background%20professional%20look&image_size=square',
    description: 'Cámara web de alta definición 1080p con micrófono integrado, autoenfoque y corrección de luz. Perfecta para videollamadas y streaming.',
    category: 'electronics',
    featured: false,
    stock: 6
  },
  {
    id: '6',
    name: 'Altavoz Bluetooth Portátil',
    price: 149900,
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Portable%20bluetooth%20speaker%20compact%20modern%20design%20colorful%20on%20white%20background&image_size=square',
    description: 'Altavoz inalámbrico compacto con sonido potente, batería de 12 horas y resistencia al agua. Llévalo a donde quieras.',
    category: 'electronics',
    featured: false,
    stock: 18
  },
  {
    id: '7',
    name: 'Hub USB-C Multiport',
    price: 119900,
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=USB-C%20hub%20multiport%20adapter%20silver%20modern%20design%20on%20white%20background&image_size=square',
    description: 'Hub versátil con múltiples puertos USB-A, HDMI y lector de tarjetas. Conectividad completa para tu laptop moderna.',
    category: 'accessories',
    featured: false,
    stock: 25
  },
  {
    id: '8',
    name: 'Base de Refrigeración Laptop',
    price: 99900,
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Laptop%20cooling%20pad%20black%20design%20with%20fans%20on%20white%20background&image_size=square',
    description: 'Base refrigerante con ventiladores silenciosos, ajuste de altura y puertos USB extra. Mantiene tu laptop fresca y funcional.',
    category: 'accessories',
    featured: false,
    stock: 14
  }
];

export const getProducts = (): Product[] => products;
export const getProductById = (id: string): Product | undefined => products.find(p => p.id === id);
export const getFeaturedProducts = (): Product[] => products.filter(p => p.featured);
