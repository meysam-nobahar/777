import { Link, useParams } from 'react-router-dom';
import { siteConfig } from '../config/site';
import { getProductBySlug } from '../data/products';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug);

  useDocumentMeta(
    product
      ? `${product.tradeName} | ${siteConfig.brandName}`
      : `Page not found | ${siteConfig.brandName}`,
    product
      ? `${product.tradeName} (${product.compound}) ${product.concentration}. Packaging information from the ${siteConfig.brandName} catalogue.`
      : 'The page you are looking for could not be found.',
    !product,
  );

  if (!product) {
    return (
      <div className="container not-found">
        <h1 className="not-found__title">Product not found</h1>
        <p className="not-found__text">
          We could not find a product at this address. The link may be mistyped or out of date.
        </p>
        <Link className="button" to="/#products">
          View Products
        </Link>
      </div>
    );
  }

  return (
    <div className="container product-page">
      <Link className="back-link" to="/#products">
        <span className="back-link__arrow" aria-hidden="true">
          ←
        </span>
        Back to products
      </Link>

      <div className="product-layout">
        <figure className="product-figure">
          <img
            className="product-figure__image"
            src={product.image.detail}
            width={product.image.detailWidth}
            height={product.image.detailHeight}
            alt={product.imageAlt}
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </figure>

        <div className="product-info">
          <p className="product-info__brand">{siteConfig.brandName}</p>
          <h1 className="product-info__title">{product.tradeName}</h1>
          <p className="product-info__compound">{product.compound}</p>

          <table className="spec-table">
            <caption className="visually-hidden">
              Packaging details for {product.tradeName}
            </caption>
            <tbody>
              <tr>
                <th scope="row">Trade name</th>
                <td>{product.tradeName}</td>
              </tr>
              <tr>
                <th scope="row">Compound</th>
                <td>{product.compound}</td>
              </tr>
              <tr>
                <th scope="row">Concentration</th>
                <td>{product.concentration}</td>
              </tr>
              <tr>
                <th scope="row">Packaging</th>
                <td>{product.packaging}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
