import { useState, useEffect } from 'react';
import eventBus from '../../shared/eventBus';
import { Product } from '../../shared/types';
import ProductForm from './components/ProductForm';
import ProductManager from './components/ProductManager';
import './App.css';

function App() {
  const [products, setProducts] = useState<Product[]>([
    { id: '1', name: 'Sample Product', price: 29.99, description: 'A sample product' }
  ]);
  const [cartActivity, setCartActivity] = useState<string[]>([]);

  useEffect(() => {
    // Listen for cart updates from visitor app
    const handleCartUpdate = (data: { productId: string; action: string }) => {
      const product = products.find(p => p.id === data.productId);
      const message = `${data.action === 'add' ? '✅' : '❌'} ${product?.name || 'Product'} ${data.action === 'add' ? 'added to' : 'removed from'} cart`;
      setCartActivity(prev => [message, ...prev].slice(0, 5));
    };

    eventBus.on('cart:updated', handleCartUpdate);

    return () => {
      eventBus.off('cart:updated', handleCartUpdate);
    };
  }, [products]);

  const addProduct = (product: Product) => {
    setProducts(prev => [...prev, product]);
    // Emit event for visitor app
    eventBus.emit('product:added', product);
  };

  const deleteProduct = (productId: string) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
  };

  console.log('yeison')

  return (
    <div className="admin-app">
      <header>
        <h1>⚙️ Admin Panel yeison 2</h1>
        <p>Manage products and monitor activity</p>
      </header>

      <div className="content">
        <div className="main-section">
          <ProductForm onAddProduct={addProduct} />
          <ProductManager products={products} onDelete={deleteProduct} />
        </div>

        <div className="activity-panel">
          <h2>Cart Activity</h2>
          {cartActivity.length === 0 ? (
            <p className="empty">No activity yet</p>
          ) : (
            <ul className="activity-list">
              {cartActivity.map((activity, index) => (
                <li key={index}>{activity}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
