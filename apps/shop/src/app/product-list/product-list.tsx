import { Button, Card, Price } from '@mfe/ui';
import { products } from '../data/products';

export function ProductList() {
  return (
    <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((product) => (
        <Card key={product.id}>
          <h3 className="text-lg font-semibold">{product.name}</h3>
          <p className="mt-1 text-sm text-gray-500">{product.description}</p>
          <div className="mt-3 flex items-center justify-between">
            <Price value={product.price} />
            <Button
              label="Add to Cart"
              onClick={() => console.log('Added to cart:', product.name)}
            />
          </div>
        </Card>
      ))}
    </div>
  );
}

export default ProductList;
