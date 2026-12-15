import { Link } from 'react-router-dom';
import { siteConfig } from '../config/site';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function NotFoundPage() {
  useDocumentMeta(
    `Page not found | ${siteConfig.brandName}`,
    'The page you are looking for could not be found.',
    true,
  );

  return (
    <div className="container not-found">
      <p className="not-found__code" aria-hidden="true">
        404
      </p>
      <h1 className="not-found__title">Page not found</h1>
      <p className="not-found__text">
        The address may be mistyped, or the page may have moved. You can return to the catalogue
        home page or browse the products.
      </p>
      <div className="not-found__actions">
        <Link className="button" to="/">
          Back to Home
        </Link>
        <Link className="button button--secondary" to="/#products">
          View Products
        </Link>
      </div>
    </div>
  );
}
