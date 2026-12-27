import Link from "next/link";
import { brand, spaces } from "@atrium/design-tokens";
export default function Home() {
  return (
    <>
      <header>
        <Link href="/" className="wordmark">
          <span className="mark">a</span>
          {brand.productName}
          <span className="preview">PREVIEW</span>
        </Link>
        <nav aria-label="Main navigation">
          <a href="#spaces">Our spaces</a>
          <Link href="/login">Log in</Link>
        </nav>
      </header>
      <main id="main">
        <section className="hero">
          <div>
            <p className="eyebrow">
              A LITTLE CONNECTION. A WORLD OF POSSIBILITY.
            </p>
            <h1>
              Your next chapter
              <br />
              starts with <em>people.</em>
            </h1>
            <p className="intro">
              Find a meaningful relationship. Meet a mentor. Build something
              together. There’s a space for every part of you.
            </p>
            <Link href="/register" className="button">
              Find your space
            </Link>
            <p className="caption">For adults 18+. Your spaces, your choice.</p>
          </div>
          <div className="art" aria-hidden="true">
            <div className="arch">
              <span className="orb one" />
              <span className="orb two" />
              <span className="orb three" />
              <div className="art-label">
                Connect.
                <br />
                Grow.
                <br />
                <em>Reach higher.</em>
              </div>
            </div>
            <span className="art-note">GOOD THINGS BEGIN WITH HELLO.</span>
          </div>
        </section>
        <section id="spaces" className="spaces">
          <div className="section-heading">
            <div>
              <p className="eyebrow">ONE ACCOUNT. YOUR OWN POSSIBILITIES.</p>
              <h2>Different intentions. Dedicated spaces.</h2>
            </div>
            <p>
              Separate profiles. Separate conversations.
              <br />
              You decide where you belong.
            </p>
          </div>
          <div className="cards">
            {spaces.map((space, i) => (
              <article key={space.id} style={{ borderTopColor: space.color }}>
                <span
                  className="space-symbol"
                  style={{ color: space.color }}
                  aria-hidden="true"
                >
                  {["♡", "✧", "◇", "◎"][i]}
                </span>
                <span className="badge">
                  {space.enabled
                    ? "First space · in development"
                    : "Coming later"}
                </span>
                <h3>{space.name}</h3>
                <p>{space.description}</p>
                <p className="privacy">A profile and inbox of its own.</p>
              </article>
            ))}
          </div>
        </section>
        <section className="promise">
          <h2>Every connection starts with trust.</h2>
          <p>
            Your participation in one space stays separate from the others. You
            choose what to share, and where.
          </p>
        </section>
      </main>
      <footer>
        <span>
          {brand.productName} · {brand.tagline}
        </span>
        <span>Development preview · Provisional brand</span>
      </footer>
    </>
  );
}
