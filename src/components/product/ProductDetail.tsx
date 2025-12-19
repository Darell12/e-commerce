import React, { useState } from 'react';
import { Product } from '../../types';
import { useCart } from '../../hooks/useCart';
import { formatCurrency } from '../../utils/validation';
import { ShoppingCart, Plus, Minus } from 'lucide-react';

interface ProductDetailProps {
  product: Product;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product }) => {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const incrementQuantity = () => {
    if (quantity < product.stock) {
      setQuantity(quantity + 1);
    }
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Image */}
        <div className="aspect-square overflow-hidden rounded-lg bg-gray-100">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = 'https://via.placeholder.com/600x600?text=Producto';
            }}
          />
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            {product.name}
          </h1>
          
          <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
            {product.description}
          </p>

          <div className="mb-6">
            <span className="text-3xl font-bold text-blue-600">
              {formatCurrency(product.price)}
            </span>
          </div>

          <div className="mb-6">
            <span className="inline-block bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 px-3 py-1 rounded-full text-sm">
              Categoría: {product.category}
            </span>
          </div>

          <div className="mb-6">
            {product.stock > 0 ? (
              <p className="text-green-600 dark:text-green-400 font-medium">
                Stock disponible: {product.stock} unidades
              </p>
            ) : (
              <p className="text-red-600 font-medium">
                Producto sin stock
              </p>
            )}
          </div>

          {/* Quantity Selector */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Cantidad:
            </label>
            <div className="flex items-center space-x-3">
              <button
                onClick={decrementQuantity}
                disabled={quantity <= 1}
                className="p-2 rounded-md border border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Minus className="h-4 w-4" />
              </button>
              
              <span className="text-lg font-medium w-12 text-center">
                {quantity}
              </span>
              
              <button
                onClick={incrementQuantity}
                disabled={quantity >= product.stock}
                className="p-2 rounded-md border border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-8 py-3 rounded-md flex items-center justify-center space-x-2 font-medium transition-colors disabled:cursor-not-allowed"
          >
            <ShoppingCart className="h-5 w-5" />
            <span>
              {product.stock === 0 ? 'Sin stock' : 'Agregar al carrito'}
            </span>
          </button>

          {/* Additional Info */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Características principales:
            </h3>
            <ul className="space-y-2 text-gray-600">
              <li>• Alta calidad y durabilidad</li>
              <li>• Garantía del fabricante</li>
              <li>• Envío rápido y seguro</li>
              <li>• Soporte técnico especializado</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
