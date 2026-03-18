import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link href="/" className="brand">
          <div className="brand-logo">
            <Image
              src="/logo.png"
              alt="Baddguy Entertainment logo"
              width={52}
              height={52}
            />
          </div>

          <div className="brand-text">
            <span className="brand-kicker">Fantasy • Storytelling • Editorial</span>
            <span className="brand-name">Baddguy Entertainment</span>
          </div>
        </Link>

        <nav className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/catalog">Catalog</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/contact" className="nav-cta">
            Work With Me
          </Link>
        </nav>
      </div>
    </header>
  );
}