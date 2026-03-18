import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function CatalogPage() {
  return (
    <div className="page-shell">
      <Navbar />

      <main>
        <section className="section section-cream">
          <div className="container">
            <div className="section-head">
              <div className="kicker-line">
                <span className="eyebrow">Catalog Page</span>
              </div>
              <h1>Books, releases, and creative items</h1>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>

            <div className="catalog-grid">
              <article className="card product-card">
                <div className="catalog-art">BOOK COVER PLACEHOLDER</div>
                <div className="product-content">
                  <div className="product-topline">
                    <span className="product-category">Featured Book</span>
                    <span className="product-price">$19.99</span>
                  </div>
                  <h3 className="product-title">Book Title Placeholder</h3>
                  <p className="product-copy">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
                  </p>
                  <div className="product-actions">
                    <span className="link-chip">Buy on Amazon</span>
                    <span className="link-chip">Details</span>
                  </div>
                </div>
              </article>

              <article className="card product-card">
                <div className="catalog-art">DIGITAL ITEM PLACEHOLDER</div>
                <div className="product-content">
                  <div className="product-topline">
                    <span className="product-category">Digital Drop</span>
                    <span className="product-price">$9.99</span>
                  </div>
                  <h3 className="product-title">Digital Story Pack</h3>
                  <p className="product-copy">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
                  </p>
                  <div className="product-actions">
                    <span className="link-chip">Buy Digital</span>
                    <span className="link-chip">More Info</span>
                  </div>
                </div>
              </article>

              <article className="card product-card">
                <div className="catalog-art">COLLECTOR ITEM PLACEHOLDER</div>
                <div className="product-content">
                  <div className="product-topline">
                    <span className="product-category">Creative Item</span>
                    <span className="product-price">$29.99</span>
                  </div>
                  <h3 className="product-title">Limited Drop Placeholder</h3>
                  <p className="product-copy">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
                  </p>
                  <div className="product-actions">
                    <span className="link-chip">Shop Item</span>
                    <span className="link-chip">View Details</span>
                  </div>
                </div>
              </article>

              <article className="card product-card">
                <div className="catalog-art">UPCOMING RELEASE PLACEHOLDER</div>
                <div className="product-content">
                  <div className="product-topline">
                    <span className="product-category">Coming Soon</span>
                    <span className="product-price">TBA</span>
                  </div>
                  <h3 className="product-title">Next Release Placeholder</h3>
                  <p className="product-copy">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
                  </p>
                  <div className="product-actions">
                    <span className="link-chip">Preview</span>
                    <span className="link-chip">Notify Me</span>
                  </div>
                </div>
              </article>

              <article className="card product-card">
                <div className="catalog-art">CHARACTER PRINT PLACEHOLDER</div>
                <div className="product-content">
                  <div className="product-topline">
                    <span className="product-category">Art Print</span>
                    <span className="product-price">$14.99</span>
                  </div>
                  <h3 className="product-title">Character Print</h3>
                  <p className="product-copy">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
                  </p>
                  <div className="product-actions">
                    <span className="link-chip">View Print</span>
                    <span className="link-chip">Shop Link</span>
                  </div>
                </div>
              </article>

              <article className="card product-card">
                <div className="catalog-art">EDITORIAL PLACEHOLDER</div>
                <div className="product-content">
                  <div className="product-topline">
                    <span className="product-category">Editorial</span>
                    <span className="product-price">From $50</span>
                  </div>
                  <h3 className="product-title">Editorial Support</h3>
                  <p className="product-copy">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
                  </p>
                  <div className="product-actions">
                    <span className="link-chip">Inquire</span>
                    <span className="link-chip">Package Info</span>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}