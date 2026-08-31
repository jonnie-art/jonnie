import { useMemo, useState } from "react";
import { ARTWORKS, CATEGORIES, type Category } from "./artworks";
import { ContactForm } from "./ContactForm";
import { useLikes } from "./useLikes";

type Filter = "全部" | Category;

const FILTERS: Filter[] = ["全部", ...CATEGORIES];

export default function App() {
  const [filter, setFilter] = useState<Filter>("全部");
  const { likes, toggle, likedCount } = useLikes();

  const visible = useMemo(
    () =>
      filter === "全部"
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
          <a href="#gallery">作品</a>
          <a href="#about">关于</a>
          <a href="#contact">联系</a>
          <span className="like-pill" aria-live="polite">
            ♥ {likedCount}
          </span>
        </nav>
      </header>

      <main>
        <section className="hero" id="top">
          <p className="eyebrow">独立艺术工作室</p>
          <h1>
            大胆而富有表现力的作品，
            <br />
            让空间开口说话。
          </h1>
          <p className="lede">
            Jonnie 是一间当代艺术工作室，在绘画、雕塑与数字媒介之间探索色彩、形态与光影。
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#gallery">
              浏览作品
            </a>
            <a className="btn btn-ghost" href="#contact">
              定制作品
            </a>
          </div>
        </section>

        <section className="gallery" id="gallery">
          <div className="section-head">
            <h2>精选作品</h2>
            <div className="filters" role="group" aria-label="筛选作品">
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
                        liked ? `取消喜欢 ${art.title}` : `喜欢 ${art.title}`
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
          <h2>关于工作室</h2>
          <p>
            我们相信艺术应当被生活所拥抱。Jonnie
            工作室创作限量系列与独一无二的定制作品。每一件作品都始于对材料的实验，
            最终成为一份邀约——邀你多驻足凝望片刻。
          </p>
          <div className="stats">
            <div>
              <strong>120+</strong>
              <span>件作品</span>
            </div>
            <div>
              <strong>18</strong>
              <span>场展览</span>
            </div>
            <div>
              <strong>7</strong>
              <span>年历程</span>
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <h2>联系我们</h2>
          <p className="lede">
            想要定制作品或到访工作室？给我们留言，我们会尽快回复。
          </p>
          <ContactForm />
        </section>
      </main>

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} Jonnie 艺术工作室</span>
        <span>以色彩与匠心创作。</span>
      </footer>
    </div>
  );
}
