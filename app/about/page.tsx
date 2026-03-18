import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <div className="page-shell">
      <Navbar />

      <main>
        {/* HERO */}
        <section className="section section-blue">
          <div className="container about-hero-layout">
            <div className="about-hero-copy">
              <div className="kicker-line">
                <span className="eyebrow">About the Brand</span>
              </div>

              <h1 className="about-hero-title">
                The story behind Baddguy Entertainment
              </h1>

              <p className="about-hero-text">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>

            <aside className="about-rail">
              <div className="about-rail-card">
                <h3>Creator Spotlight</h3>

                <div className="creator-visual">
                  CREATOR PHOTO PLACEHOLDER
                </div>

                <div className="about-rail-info">
                  <div className="about-rail-row">
                    <span>Name</span>
                    <p>Jordan / Baddguy Entertainment</p>
                  </div>

                  <div className="about-rail-row">
                    <span>Location</span>
                    <p>Iowa</p>
                  </div>

                  <div className="about-rail-row">
                    <span>Focus</span>
                    <p>Books, fantasy worlds, creative content, editorial support</p>
                  </div>

                  <div className="about-rail-row">
                    <span>Style</span>
                    <p>Bold, cinematic, story-driven, comic-inspired</p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </section>

                {/* HOW IT STARTED */}
        <section className="section section-cream">
          <div className="container about-feature-section">
            <div className="about-feature-grid">
              <div className="about-feature-copy">
                <h2>How It Started</h2>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                  eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
                  ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
                  aliquip ex ea commodo consequat.
                </p>
              </div>

              <div className="about-feature-visual">
                HOW IT STARTED IMAGE PLACEHOLDER
              </div>
            </div>
          </div>
        </section>

        {/* MISSION */}
        <section className="section section-dark">
          <div className="container about-feature-section">
            <div className="about-feature-grid about-feature-grid-reverse">
              <div className="about-feature-copy">
                <h2>Mission</h2>
                <p>
                  Duis aute irure dolor in reprehenderit in voluptate velit esse
                  cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
                  cupidatat non proident, sunt in culpa qui officia deserunt mollit
                  anim id est laborum.
                </p>
              </div>

              <div className="about-feature-visual">
                MISSION IMAGE PLACEHOLDER
              </div>
            </div>
          </div>
        </section>

        {/* CREATIVE DIRECTION */}
        <section className="section section-cream">
          <div className="container about-feature-section">
            <div className="about-feature-grid">
              <div className="about-feature-copy">
                <h2>Creative Direction</h2>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                  eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis
                  autem vel eum iure reprehenderit qui in ea voluptate velit esse quam
                  nihil molestiae consequatur.
                </p>
              </div>

              <div className="about-feature-visual">
                CREATIVE DIRECTION IMAGE PLACEHOLDER
              </div>
            </div>
          </div>
        </section>

        {/* CORE VALUES */}
        <section className="section section-dark">
          <div className="container">
            <div className="about-values">
              <div className="about-values-head">
                <span className="subheading">Core Values</span>
                <h3>What shapes the brand</h3>
              </div>

              <div className="about-values-grid about-values-grid-wide">
                <div className="about-value-card">
                  <strong>Worldbuilding</strong>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                    eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  </p>
                </div>

                <div className="about-value-card">
                  <strong>Storytelling</strong>
                  <p>
                    Ut enim ad minim veniam, quis nostrud exercitation ullamco
                    laboris nisi ut aliquip ex ea commodo consequat.
                  </p>
                </div>

                <div className="about-value-card">
                  <strong>Creative Identity</strong>
                  <p>
                    Duis aute irure dolor in reprehenderit in voluptate velit esse
                    cillum dolore eu fugiat nulla pariatur.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}