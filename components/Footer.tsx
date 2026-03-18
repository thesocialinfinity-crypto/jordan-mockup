import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <div className="footer-brand-name">Baddguy Entertainment</div>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. This
            mockup is designed to feel cinematic, bold, and easy to rebuild in Wix.
          </p>
          <div className="footer-badges">
            <span className="footer-badge">Fantasy Worlds</span>
            <span className="footer-badge">Books</span>
            <span className="footer-badge">Creative Brand</span>
            <span className="footer-badge">Editorial</span>
          </div>
        </div>

        <div>
          <h4 className="footer-heading">Explore</h4>
          <div className="footer-links">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/catalog">Catalog</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>

        <div>
          <h4 className="footer-heading">Categories</h4>
          <div className="footer-links">
            <div>Anime-Inspired</div>
            <div>Manga-Inspired</div>
            <div>Comics</div>
            <div>Novels</div>
            <div>Character Worlds</div>
          </div>
        </div>

        <div>
          <h4 className="footer-heading">Contact</h4>
          <div className="footer-links">
            <div>baddguyent@gmail.com</div>
            <div>(515) 729-0885</div>
            <div>Iowa</div>
            <div>TikTok: @Baddguyentertainment</div>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <div>© 2026 Baddguy Entertainment. Website mockup concept.</div>

        <div className="footer-badges">
          <span className="footer-badge">Mockup Concept</span>
          <span className="footer-badge">Wix-Friendly</span>
          <span className="footer-badge">Creative Layout</span>
        </div>
      </div>
    </footer>
  );
}