import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, ArrowLeft } from 'lucide-react';
import Layout from '../components/common/Layout';
import CartItem from '../components/cart/CartItem';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import { formatCurrency } from '../utils/validation';

const Cart: React.FC = () => {
  const { cart, updateQuantity, removeFromCart } = useCart();
  const { isAuthenticated } = useAuth();

  if (cart.items.length === 0) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <div className="flex justify-center mb-4">
              <div className="bg-gray-100 rounded-full p-6">
                <ShoppingCart className="h-12 w-12 text-gray-400" />
              </div>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Tu carrito está vacío
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Parece que aún no has agregado productos a tu carrito.
            </p>
            <Link
              to="/catalog"
              className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-medium transition-colors"
            >
              <ArrowLeft className="mr-2 h-5 w-5" />
              Continuar comprando
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Carrito de Compras
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.items.map((item) => (
              <CartItem
                key={item.productId}
                item={item}
                onUpdateQuantity={updateQuantity}
                onRemove={removeFromCart}
              />
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 sticky top-4">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Resumen del Pedido
              </h2>
              
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-300">Subtotal</span>
                  <span>{formatCurrency(cart.total)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-300">Envío</span>
                  <span className="text-green-600 dark:text-green-400">Gratis</span>
                </div>
              </div>
              
              <div className="border-t border-gray-200 pt-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-gray-900 dark:text-white">
                    Total
                  </span>
                  <span className="text-2xl font-bold text-blue-600">
                    {formatCurrency(cart.total)}
                  </span>
                </div>
              </div>

              {isAuthenticated ? (
                <Link
                  to="/checkout"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-md font-medium transition-colors block text-center"
                >
                  Proceder al Checkout
                </Link>
              ) : (
                <div className="space-y-3">
                  <p className="text-sm text-gray-600 text-center">
                    Por favor, inicia sesión para completar tu compra
                  </p>
                  <Link
                    to="/login"
                    state={{ from: { pathname: '/checkout' } }}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-md font-medium transition-colors block text-center"
                  >
                    Iniciar Sesión
                  </Link>
                  <Link
                    to="/register"
                    state={{ from: { pathname: '/checkout' } }}
                    className="w-full bg-white hover:bg-gray-50 text-blue-600 border border-blue-600 py-3 px-4 rounded-md font-medium transition-colors block text-center"
                  >
                    Crear Cuenta
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Continue Shopping */}
        <div className="mt-8">
          <Link
            to="/catalog"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
          >
            <ArrowLeft className="mr-2 h-5 w-5" />
            Continuar comprando
          </Link>
        </div>
      </div>
    </Layout>
  );
};

export default Cart;
