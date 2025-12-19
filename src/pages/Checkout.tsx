import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import Layout from '../components/common/Layout';
import Toast from '../components/common/Toast';
import CheckoutForm from '../components/checkout/CheckoutForm';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import { formatCurrency, formatDate } from '../utils/validation';
import { Order } from '../types';
import { logNotification } from '../utils/logger';

const Checkout: React.FC = () => {
  const { cart, clearCart } = useCart();
  const { user, isAuthenticated } = useAuth();
  const [order, setOrder] = useState<Order | null>(null);
  const [isOrderComplete, setIsOrderComplete] = useState(false);
  const [showToast, setShowToast] = useState(false);

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: { pathname: '/checkout' } }} replace />;
  }

  // Evita redirección al carrito cuando la orden ya se completó y el carrito fue limpiado
  if (!isOrderComplete && cart.items.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  const handleOrderComplete = (completedOrder: Order) => {
    setOrder(completedOrder);
    setIsOrderComplete(true);
    setShowToast(true);
    logNotification('order_success', { id: completedOrder.id, total: completedOrder.total });
    clearCart();
  };

  if (isOrderComplete && order) {
    return (
      <Layout>
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {showToast && (
            <Toast
              title="Compra exitosa"
              message={`Orden #${order.id} por ${formatCurrency(order.total)}`}
              actions={[
                { label: 'Volver al inicio', href: '/' },
                { label: 'Seguir comprando', href: '/catalog' }
              ]}
              duration={4000}
              onClose={() => setShowToast(false)}
            />
          )}
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-green-100 rounded-full p-4">
                <CheckCircle className="h-16 w-16 text-green-600" />
              </div>
            </div>
            
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              ¡Pedido Completado!
            </h1>
            
            <p className="text-lg text-gray-600 mb-8">
              Tu pedido ha sido procesado exitosamente. Gracias por tu compra.
            </p>
            
            <div className="bg-gray-50 rounded-lg p-6 mb-8 text-left">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Detalles del Pedido
              </h2>
              
              <div className="space-y-2 mb-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Número de pedido:</span>
                  <span className="font-medium">#{order.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Fecha:</span>
                  <span className="font-medium">{formatDate(order.createdAt)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-300">Total:</span>
                  <span className="font-medium">{formatCurrency(order.total)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-300">Dirección de envío:</span>
                  <span className="font-medium">{order.shippingAddress}</span>
                </div>
              </div>
              
              <div className="border-t border-gray-200 pt-4">
                <h3 className="font-medium text-gray-900 dark:text-white mb-2">Productos:</h3>
                <div className="space-y-1">
                  {order.items.map((item) => (
                    <div key={item.productId} className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-300">
                        {item.name} x {item.quantity}
                      </span>
                      <span className="font-medium">
                        {formatCurrency(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="text-sm text-gray-500 dark:text-gray-400 mb-6">
              Recibirás un email de confirmación en breve.
            </div>
            
            <a
              href="/"
              className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-medium transition-colors"
            >
              Volver a la tienda
            </a>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Checkout Form */}
          <div>
            <CheckoutForm
              items={cart.items}
              total={cart.total}
              userName={user?.name || ''}
              userAddress={user?.address || ''}
              onOrderComplete={handleOrderComplete}
            />
          </div>

          {/* Order Summary */}
          <div className="lg:sticky lg:top-4">
            <div className="bg-gray-50 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Resumen del Pedido
              </h2>
              
              <div className="space-y-3 mb-4">
                {cart.items.map((item) => (
                  <div key={item.productId} className="flex justify-between text-sm">
                    <span className="text-gray-600">
                      {item.name} x {item.quantity}
                    </span>
                    <span className="font-medium">
                      {formatCurrency(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
              
              <div className="border-t border-gray-200 pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-gray-900 dark:text-white">
                    Total:
                  </span>
                  <span className="text-2xl font-bold text-blue-600">
                    {formatCurrency(cart.total)}
                  </span>
                </div>
              </div>
              
              <div className="mt-4 text-xs text-gray-500 dark:text-gray-400">
                Los precios incluyen IVA
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Checkout;
