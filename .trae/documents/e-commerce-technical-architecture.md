## 1. Architecture design

```mermaid
graph TD
  A[User Browser] --> B[React Frontend Application]
  B --> C[LocalStorage]
  B --> D[Context API State]
  D --> E[Shopping Cart]
  D --> F[User Session]
  
  subgraph "Frontend Layer"
    B
    D
    E
    F
  end
  
  subgraph "Client Storage"
    C
  end
```

## 2. Technology Description
- Frontend: React@18 + tailwindcss@3 + vite
- Initialization Tool: vite-init
- Backend: None (Cliente-side only con datos mock)
- State Management: React Context API + useReducer
- Storage: LocalStorage para carrito y sesión
- Routing: React Router DOM v6

## 3. Route definitions
| Route | Purpose |
|-------|---------|
| / | Home page con hero section y productos destacados |
| /catalog | Catálogo completo de productos en grid |
| /product/:id | Detalle individual del producto |
| /cart | Carrito de compras (página o slide-over) |
| /login | Formulario de autenticación de usuarios |
| /register | Formulario de registro de nuevos usuarios |
| /checkout | Proceso de finalización de compra |
| /order-success | Página de confirmación de orden exitosa |

## 4. API definitions
### 4.1 Mock Data Structure

Productos (simulados en archivo `data/products.js`)
```javascript
{
  id: string,
  name: string,
  price: number,
  image: string,
  description: string,
  category: string,
  featured: boolean,
  stock: number
}
```

Usuarios (simulados en archivo `data/users.js`)
```javascript
{
  id: string,
  email: string,
  password: string, // en producción debe estar hasheado
  name: string,
  address: string,
  createdAt: Date
}
```

### 4.2 Cart State Management

```javascript
// Cart Context Types
interface CartItem {
  productId: string;
  quantity: number;
  price: number;
  name: string;
  image: string;
}

interface CartState {
  items: CartItem[];
  total: number;
  itemCount: number;
}

// Cart Actions
- ADD_TO_CART: Agrega producto o incrementa cantidad
- REMOVE_FROM_CART: Elimina producto del carrito
- UPDATE_QUANTITY: Modifica cantidad de ítem existente
- CLEAR_CART: Vacía completamente el carrito
- LOAD_CART: Carga carrito desde LocalStorage
```

## 5. Server architecture diagram
No hay servidor backend en esta implementación MVP. Toda la lógica se ejecuta en el cliente.

## 6. Data model

### 6.1 Data model definition
```mermaid
erDiagram
  PRODUCT ||--o{ CART_ITEM : contains
  USER ||--o{ ORDER : places
  ORDER ||--o{ ORDER_ITEM : contains
  
  PRODUCT {
    string id PK
    string name
    string description
    float price
    string image
    int stock
    boolean featured
    string category
  }
  
  USER {
    string id PK
    string email
    string password
    string name
    string address
    datetime createdAt
  }
  
  CART_ITEM {
    string productId FK
    int quantity
    float price
  }
  
  ORDER {
    string id PK
    string userId FK
    float total
    string status
    datetime createdAt
    string shippingAddress
  }
  
  ORDER_ITEM {
    string id PK
    string orderId FK
    string productId FK
    int quantity
    float price
  }
```

### 6.2 Mock Data Implementation

Archivo `src/data/products.js`:
```javascript
export const products = [
  {
    id: '1',
    name: 'Producto Destacado 1',
    price: 29.99,
    image: '/images/product1.jpg',
    description: 'Descripción detallada del producto...',
    category: 'electronics',
    featured: true,
    stock: 10
  },
  // ... más productos
];

export const getProducts = () => products;
export const getProductById = (id) => products.find(p => p.id === id);
export const getFeaturedProducts = () => products.filter(p => p.featured);
```

Archivo `src/data/users.js`:
```javascript
export const users = [
  {
    id: '1',
    email: 'demo@example.com',
    password: 'demo123', // En producción usar hash
    name: 'Usuario Demo',
    address: 'Calle Demo 123',
    createdAt: new Date()
  }
];

export const validateUser = (email, password) => {
  return users.find(u => u.email === email && u.password === password);
};
```

### 6.3 Cart Persistence

LocalStorage keys:
- `cart_items`: Array de items del carrito
- `cart_total`: Total calculado
- `user_session`: Datos del usuario logueado
- `user_orders`: Historial de órdenes (simulado)

Ejemplo de implementación:
```javascript
// Guardar carrito
const saveCartToStorage = (cart) => {
  localStorage.setItem('cart_items', JSON.stringify(cart.items));
  localStorage.setItem('cart_total', cart.total.toString());
};

// Cargar carrito
const loadCartFromStorage = () => {
  const items = localStorage.getItem('cart_items');
  const total = localStorage.getItem('cart_total');
  return {
    items: items ? JSON.parse(items) : [],
    total: total ? parseFloat(total) : 0
  };
};
```

## 7. Component Architecture

```
src/
├── components/
│   ├── common/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   └── Layout.jsx
│   ├── product/
│   │   ├── ProductCard.jsx
│   │   ├── ProductGrid.jsx
│   │   └── ProductDetail.jsx
│   ├── cart/
│   │   ├── CartIcon.jsx
│   │   ├── CartDrawer.jsx
│   │   └── CartItem.jsx
│   └── checkout/
│       ├── CheckoutForm.jsx
│       └── OrderSummary.jsx
├── contexts/
│   ├── CartContext.jsx
│   └── AuthContext.jsx
├── hooks/
│   ├── useCart.js
│   └── useAuth.js
├── pages/
│   ├── Home.jsx
│   ├── Catalog.jsx
│   ├── Product.jsx
│   ├── Cart.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   └── Checkout.jsx
├── data/
│   ├── products.js
│   └── users.js
└── utils/
    ├── cart.js
    └── validation.js
```