import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import { Tag } from 'primereact/tag';

export default function ProductCard({ product }) {
  const header = (
    <div className="flex justify-content-center align-items-center p-3 bg-white" style={{ height: '200px' }}>
      <img
        alt={product.title}
        src={product.image || 'https://via.placeholder.com/150'}
        style={{ maxHeight: '160px', maxWidth: '100%', objectFit: 'contain' }}
      />
    </div>
  );

  const footer = (
    <div className="flex justify-content-between align-items-center pt-2">
      <span className="text-xl font-bold text-900">
        R$ {Number(product.price).toFixed(2)}
      </span>
      <Button label="Comprar" icon="pi pi-shopping-cart" size="small" />
    </div>
  );

  return (
    <Card
      title={
        <div className="text-base font-semibold line-clamp-2" style={{ minHeight: '2.8rem' }}>
          {product.title}
        </div>
      }
      subTitle={<Tag value={product.category} severity="info" />}
      header={header}
      footer={footer}
      className="h-full shadow-2 flex flex-column justify-content-between"
    >
      <p className="m-0 text-sm text-600" style={{
        display: '-webkit-box',
        WebkitLineClamp: 3,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden'
      }}>
        {product.description}
      </p>
    </Card>
  );
}