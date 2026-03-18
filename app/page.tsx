import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="page-shell">
      <Navbar />

      <main>
        <section className="hero">
          <div className="container hero-wrap">
            <div className="hero-left">
              <div className="hero-copy">
                <div className="kicker-line">
                  <span className="eyebrow">Homepage Mockup Direction</span>
                </div>

                <h1 className="hero-title">Enter the story. Escape reality.</h1>

                <p className="hero-text">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                  eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                  enim ad minim veniam, quis nostrud exercitation ullamco laboris
                  nisi ut aliquip ex ea commodo consequat.
                </p>

                <div className="hero-actions">
                  <Link href="/catalog" className="btn btn-primary">
                    View Books & Creative Items
                  </Link>
                  <Link href="/about" className="btn btn-secondary">
                    Meet the Creator
                  </Link>
                </div>

                <div className="hero-note">
                  <span className="hero-note-dot" />
                  <span>
                    Accent color is included here as a visual placeholder. It can
                    easily be changed later in the final Wix build.
                  </span>
                </div>
              </div>
            </div>

            <div className="hero-right">
              <div className="hero-visual-panel">
                <div className="hero-visual-box">
                  HERO VISUAL / COVER ART / LOGO-LED BRAND VISUAL PLACEHOLDER
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section section-dark section-full">
  <div className="hub-full">
    <div className="hub-grid">
              <aside className="panel">
                <div className="panel-inner sidebar-stack">
                  <div className="card">
                    <div className="card-inner">
                      <h3 className="menu-title">Explore Worlds</h3>
                      <div className="genre-list">
                        <div className="genre-pill"><span>Anime</span><span>→</span></div>
                        <div className="genre-pill"><span>Manga</span><span>→</span></div>
                        <div className="genre-pill"><span>Comics</span><span>→</span></div>
                        <div className="genre-pill"><span>Novels</span><span>→</span></div>
                        <div className="genre-pill"><span>Video Games</span><span>→</span></div>
                      </div>
                    </div>
                  </div>

                  <div className="card">
                    <div className="card-inner">
                      <h3 className="menu-title">Top Titles</h3>
                      <div className="mini-list">
                        <div className="mini-row">
                          <span className="mini-index">1.</span>
                          <span>Lorem ipsum dolor sit amet consectetur.</span>
                        </div>
                        <div className="mini-row">
                          <span className="mini-index">2.</span>
                          <span>Sed do eiusmod tempor incididunt ut labore.</span>
                        </div>
                        <div className="mini-row">
                          <span className="mini-index">3.</span>
                          <span>Ut enim ad minim veniam quis nostrud.</span>
                        </div>
                        <div className="mini-row">
                          <span className="mini-index">4.</span>
                          <span>Duis aute irure dolor in reprehenderit.</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </aside>

              <section className="panel">
                <div className="panel-inner center-stack">
                  <div className="card">
                    <div className="card-inner">
                      <div className="feature-placeholder">
                        COVER ART / FEATURED STORY PLACEHOLDER
                      </div>

                      <div className="feature-meta">
                        <span className="feature-tag">Featured Story</span>
                        <h2 className="feature-title">Current Release or Main Story Spotlight</h2>
                        <p className="feature-description">
                          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                          sed do eiusmod tempor incididunt ut labore et dolore magna
                          aliqua. Ut enim ad minim veniam, quis nostrud exercitation.
                        </p>
                        <div className="mock-arrow">Learn More →</div>
                      </div>
                    </div>
                  </div>

                  <div className="dual-grid">
                    <div className="card">
                      <div className="card-inner">
                        <div className="feature-placeholder">
                          ART / WORLD PREVIEW PLACEHOLDER
                        </div>
                        <div className="feature-meta">
                          <span className="feature-tag">Visual Archive</span>
                          <h3 className="feature-title">Featured Artwork</h3>
                          <p className="feature-description">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                            sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="card">
                      <div className="card-inner">
                        <div className="feature-placeholder">
                          SHOP / LINK HUB PLACEHOLDER
                        </div>
                        <div className="feature-meta">
                          <span className="feature-tag">Buy & Explore</span>
                          <h3 className="feature-title">Where to Read or Shop</h3>
                          <p className="feature-description">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                            sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <aside className="panel">
                <div className="panel-inner right-stack">
                  <div className="card">
                    <div className="card-inner">
                      <h3 className="menu-title">Character Spotlight</h3>

                      <div className="character-visual">
                        CHARACTER / HERO IMAGE PLACEHOLDER
                      </div>

                      <div className="character-meta">
                        <h4 className="character-name">Name Placeholder</h4>
                        <div>Story / Series / World Name</div>
                        <p>
                          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                          sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                        </p>

                        <div className="rating-row">
                          <span className="rating-badge">A</span>
                          <span className="rating-badge">R</span>
                          <span className="rating-badge">T</span>
                          <span className="rating-badge">L</span>
                          <span className="rating-badge">ORE</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="card">
                    <div className="card-inner">
                      <h3 className="menu-title">Brand Notes</h3>
                      <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                      </p>
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section className="section section-blue">
          <div className="container split-grid">
            <div className="split-copy">
              <div className="kicker-line">
                <span className="subheading">About the Brand</span>
              </div>
              <h2>Stories built from imagination, emotion, and escape.</h2>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris.
              </p>
              <p>
                Duis aute irure dolor in reprehenderit in voluptate velit esse
                cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
                cupidatat non proident.
              </p>
              <Link href="/about" className="btn btn-dark">
                View Full About Page
              </Link>
            </div>

            <div className="split-visual-wrap">
              <div className="split-visual">ABOUT / CREATOR VISUAL PLACEHOLDER</div>
            </div>
          </div>
        </section>

        <section className="section section-cream">
          <div className="container">
            <div className="section-head">
              <div className="kicker-line">
                <span className="subheading">Featured Catalog</span>
              </div>
              <h2>Books, drops, and creative items.</h2>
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
                  <h3 className="product-title">Title Placeholder</h3>
                  <p className="product-copy">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
                  </p>
                  <div className="product-actions">
                    <span className="link-chip">Buy Now</span>
                    <span className="link-chip">Details</span>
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
                  <h3 className="product-title">Limited Drop</h3>
                  <p className="product-copy">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
                  </p>
                  <div className="product-actions">
                    <span className="link-chip">Shop Item</span>
                    <span className="link-chip">View More</span>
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
                  <h3 className="product-title">Next Release</h3>
                  <p className="product-copy">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
                  </p>
                  <div className="product-actions">
                    <span className="link-chip">Preview</span>
                    <span className="link-chip">Notify Me</span>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section section-dark">
          <div className="container split-grid">
            <div className="split-visual-wrap">
              <div className="split-visual">WORLD / CHARACTER VISUAL PLACEHOLDER</div>
            </div>

            <div className="split-copy">
              <div className="kicker-line">
                <span className="subheading">Universe Spotlight</span>
              </div>
              <h2>Characters, lore, and worlds that feel bigger than the page.</h2>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
                ad minim veniam.
              </p>
              <p>
                Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse
                quam nihil molestiae consequatur.
              </p>
              <Link href="/catalog" className="btn btn-primary">
                Explore the Catalog
              </Link>
            </div>
          </div>
        </section>

        <section className="section-tight">
          <div className="container">
            <div className="cta-band">
              <div>
                <h3>Ready to turn the concept into the final build?</h3>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                  eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>
              </div>

              <Link href="/contact" className="btn btn-dark">
                Contact Baddguy Entertainment
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}