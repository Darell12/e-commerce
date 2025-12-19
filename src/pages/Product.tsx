import React from 'react';
import { useParams } from 'react-router-dom';
import Layout from '../components/common/Layout';
import ProductDetail from '../components/product/ProductDetail';
import { getProductById } from '../data/products';

const Product: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = getProductById(id || '');

  if (!product) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              Producto no encontrado
            </h1>
            <p className="text-gray-600">
              Lo sentimos, el producto que buscas no está disponible.
            </p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <ProductDetail product={product} />
    </Layout>
  );
};

export default Product;