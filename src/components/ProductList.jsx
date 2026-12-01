import { useState, useEffect } from 'react';
import axios from 'axios';
import { ProgressSpinner } from 'primereact/progressspinner';
import ProductCard from './ProductCard';
import ProductForm from './ProductForm';

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get('https://fakestoreapi.com/products')
      .then((response) => {
        setProducts(response.data);
        setLoading(false);
      })
      .catch(() => {
        setError('Não foi possível carregar os produtos da API.');
        setLoading(false);
      });
  }, []);

  const handleAddProduct = (newProduct) => {
    setProducts([newProduct, ...products]);
  };

  return (
    <div className="p-4 max-w-screen-xl mx-auto">
      <ProductForm onAddProduct={handleAddProduct} />

      {loading && (
        <div className="flex justify-content-center p-6">
          <ProgressSpinner />
        </div>
      )}

      {error && (
        <p className="text-red-500 text-center font-bold">{error}</p>
      )}

      {!loading && !error && (
        <div className="grid">
          {products.map((product) => (
            <div key={product.id} className="col-12 sm:col-6 md:col-4 lg:col-3 p-2">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}