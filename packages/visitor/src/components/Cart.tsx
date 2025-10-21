import { CartItem } from '../../../shared/types';

interface Props {
  items: CartItem[];
  onRemove: (productId: string) => void;
}

export default function Cart({ items, onRemove }: Props) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="cart">
      <h2>Shopping Cart ({items.length})</h2>
      {items.length === 0 ? (
        <p className="empty">Your cart is empty</p>
      ) : (
        <>
          <div className="cart-items">
            {items.map(item => (
              <div key={item.id} className="cart-item">
                <div className="item-info">
                  <strong>{item.name}</strong>
                  <span className="quantity">x{item.quantity}</span>
                </div>
                <div className="item-actions">
                  <span className="price">${(item.price * item.quantity).toFixed(2)}</span>
                  <button onClick={() => onRemove(item.id)} className="remove-btn">
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="cart-total">
            <strong>Total:</strong>
            <strong>${total.toFixed(2)}</strong>
          </div>
        </>
      )}
    </div>
  );
}
