import { useState, useEffect } from 'react';
import eventBus from '../../shared/eventBus';
import { Product, CartItem } from '../../shared/types';
import Cart from './components/Cart';
import ProductList from './components/ProductList';
import './App.css';

function App() {
  const [products, setProducts] = useState<Product[]>([
    { id: '1', name: 'Sample Product', price: 29.99, description: 'A sample product' }
  ]);
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    // Listen for new products from admin
    const handleProductAdded = (product: Product) => {
      setProducts(prev => {
        const exists = prev.find(p => p.id === product.id);
        if (exists) return prev;
        return [...prev, product];
      });
    };

    eventBus.on('product:added', handleProductAdded);

    return () => {
      eventBus.off('product:added', handleProductAdded);
    };
  }, []);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });

    // Emit cart update event
    eventBus.emit('cart:updated', { productId: product.id, action: 'add' });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
    eventBus.emit('cart:updated', { productId, action: 'remove' });
  };

  return (
    <div className="visitor-app">
      <header>
        <h1>🛍️ Visitor Shop</h1>
        <p>Browse and add products to your cart</p>
      </header>
      
      <div className="content">
        <ProductList products={products} onAddToCart={addToCart} />
        <Cart items={cart} onRemove={removeFromCart} />
      </div>
    </div>
  );
}

export default App;
