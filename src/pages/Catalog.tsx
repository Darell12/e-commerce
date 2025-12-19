import React from 'react';
import Layout from '../components/common/Layout';
import ProductGrid from '../components/product/ProductGrid';
import { getProducts } from '../data/products';

const Catalog: React.FC = () => {
  const allProducts = getProducts();

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Catálogo de Productos
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explora nuestra completa colección de productos tecnológicos. 
            Encuentra todo lo que necesitas para estar a la vanguardia de la tecnología.
          </p>
        </div>
        
        <ProductGrid 
          products={allProducts} 
          title="Todos los Productos"
        />
      </div>
    </Layout>
  );
};

export default Catalog;