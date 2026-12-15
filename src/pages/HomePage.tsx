import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { siteConfig } from '../config/site';
import { products } from '../data/products';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const equiImage = products.find((product) => product.slug === 'real-equi')!.image;

export default function HomePage() {
  useDocumentMeta(
    `${siteConfig.brandName} | Product Catalogue`,
    siteConfig.catalogueDescription,
  );

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero__inner">
          <span className="hero__rule" aria-hidden="true" />
          <h1 id="hero-title" className="hero__title">
            {siteConfig.brandName}
          </h1>
          <p className="hero__lead">{siteConfig.catalogueDescription}</p>
          <div className="hero__actions">
            <Link className="button" to="/#products">
              View Products
            </Link>
          </div>
          <figure className="hero__figure">
            <img
              className="hero__image"
              src={equiImage.detail}
              width={equiImage.detailWidth}
              height={equiImage.detailHeight}
              alt="Real / EQUI cartons and ampoules from the Real 777 Labs packaging artwork."
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </figure>
        </div>
      </section>

      <section id="products" className="products-section" aria-labelledby="products-title">
        <div className="container">
          <div className="section-heading">
            <h2 id="products-title" className="section-title">
              Products
            </h2>
            <p className="section-heading__text">
              Five products from the {siteConfig.brandName} catalogue.
            </p>
          </div>

          <ul className="products-grid">
            {products.map((product) => (
              <li key={product.slug} className="products-grid__item">
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="about" className="about-section" aria-labelledby="about-title">
        <div className="container about__inner">
          <h2 id="about-title" className="section-title">
            About {siteConfig.brandName}
          </h2>
          <div className="about__copy">
            <p>{siteConfig.brandAbout}</p>
          </div>
        </div>
      </section>
    </>
  );
}
