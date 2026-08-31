import { useMemo, useState } from "react";
import { ARTWORKS, CATEGORIES, type Category } from "./artworks";
import { ContactForm } from "./ContactForm";
import { useLikes } from "./useLikes";

type Filter = "All" | Category;

const FILTERS: Filter[] = ["All", ...CATEGORIES];

export default function App() {
  const [filter, setFilter] = useState<Filter>("All");
  const { likes, toggle, likedCount } = useLikes();

  const visible = useMemo(
    () =>
      filter === "All"
        ? ARTWORKS
        : ARTWORKS.filter((art) => art.category === filter),
    [filter],
  );

  return (
    <div className="app">
      <header className="site-header">
        <a className="brand" href="#top">
          <span className="brand-mark">J</span>
          <span className="brand-name">Jonnie</span>
        </a>
        <nav className="site-nav">
          <a href="#gallery">Gallery</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <span className="like-pill" aria-live="polite">
            ♥ {likedCount}
          </span>
        </nav>
      </header>

      <main>
        <section className="hero" id="top">
          <p className="eyebrow">Independent Art Studio</p>
          <h1>
            Bold, expressive work
            <br />
            for spaces that speak.
          </h1>
          <p className="lede">
            Jonnie is a contemporary studio exploring color, form, and light
            across painting, sculpture, and digital media.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#gallery">
              Explore the gallery
            </a>
            <a className="btn btn-ghost" href="#contact">
              Commission a piece
            </a>
          </div>
        </section>

        <section className="gallery" id="gallery">
          <div className="section-head">
            <h2>Selected works</h2>
            <div className="filters" role="group" aria-label="Filter artworks">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  className={`chip ${filter === f ? "chip-active" : ""}`}
                  aria-pressed={filter === f}
                  onClick={() => setFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="grid">
            {visible.map((art) => {
              const liked = Boolean(likes[art.id]);
              return (
                <article className="card" key={art.id}>
                  <div
                    className="thumb"
                    style={{
                      background: `linear-gradient(135deg, ${art.palette[0]}, ${art.palette[1]})`,
                    }}
                  >
                    <button
                      type="button"
                      className={`like ${liked ? "like-on" : ""}`}
                      aria-pressed={liked}
                      aria-label={
                        liked ? `Unlike ${art.title}` : `Like ${art.title}`
                      }
                      onClick={() => toggle(art.id)}
                    >
                      {liked ? "♥" : "♡"}
                    </button>
                  </div>
                  <div className="card-body">
                    <h3>{art.title}</h3>
                    <p className="meta">
                      {art.category} · {art.year}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="about" id="about">
          <h2>About the studio</h2>
          <p>
            Founded on the belief that art should be lived with, the Jonnie
            studio produces limited series and one-of-a-kind commissions. Each
            piece begins as an experiment in material and ends as an invitation
            to look a little longer.
          </p>
          <div className="stats">
            <div>
              <strong>120+</strong>
              <span>works created</span>
            </div>
            <div>
              <strong>18</strong>
              <span>exhibitions</span>
            </div>
            <div>
              <strong>7</strong>
              <span>years running</span>
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <h2>Get in touch</h2>
          <p className="lede">
            Interested in a commission or a studio visit? Send a note and
            we&rsquo;ll get back to you.
          </p>
          <ContactForm />
        </section>
      </main>

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} Jonnie Art Studio</span>
        <span>Made with color and care.</span>
      </footer>
    </div>
  );
}
