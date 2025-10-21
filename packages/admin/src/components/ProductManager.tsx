import { Product } from '../../../shared/types';

interface Props {
  products: Product[];
  onDelete: (productId: string) => void;
}

export default function ProductManager({ products, onDelete }: Props) {
  return (
    <div className="product-manager">
      <h2>Product Catalog ({products.length})</h2>
      {products.length === 0 ? (
        <p className="empty">No products yet. Add your first product above!</p>
      ) : (
        <div className="products-table">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Price</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(product => (
                <tr key={product.id}>
                  <td><strong>{product.name}</strong></td>
                  <td>${product.price.toFixed(2)}</td>
                  <td>{product.description}</td>
                  <td>
                    <button
                      onClick={() => onDelete(product.id)}
                      className="delete-btn"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
