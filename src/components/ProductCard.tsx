import { Link } from 'react-router-dom';
import type { Product } from '../data/products';

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="product-card">
      <Link className="product-card__link" to={`/products/${product.slug}`}>
        <div className="product-card__media">
          <img
            className="product-card__image"
            src={product.image.card}
            width={product.image.cardWidth}
            height={product.image.cardHeight}
            alt={product.imageAlt}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="product-card__body">
          <h3 className="product-card__title">{product.tradeName}</h3>
          <p className="product-card__compound">{product.compound}</p>
          <p className="product-card__specs">
            <span className="product-card__strength">{product.concentration}</span>
            <span className="product-card__packaging">{product.packaging}</span>
          </p>
        </div>
      </Link>
    </article>
  );
}
