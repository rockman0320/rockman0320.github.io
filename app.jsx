// app.jsx — SparrowLabs home page. The four Block Kingdom heroes each
// introduce one layer of the page; all text lives in copy.jsx.

const heroImg = (name) => `tangledefense/heroes/${name}.webp`;

function TopBar({ t, lang, setLang }) {
  return (
    <header className="shell topbar">
      <a className="brand" href="#top" aria-label={t.brand.ko}>
        <span className="mark" aria-hidden="true" />
        <span className="brand-name">{t.brand.ko}<span className="en">{t.brand.en}</span></span>
      </a>
      <nav className="topnav" aria-label="sections">
        {t.guides.map((g) => <a key={g.id} href={`#${g.id}`}>{g.label}</a>)}
      </nav>
      <div className="lang" role="group" aria-label="Language">
        <button type="button" aria-pressed={lang === 'ko'} onClick={() => setLang('ko')}>한국어</button>
        <button type="button" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
      </div>
    </header>
  );
}

function SparrowTower({ label }) {
  const button = React.useRef(null);
  const canvas = React.useRef(null);
  React.useEffect(() => window.mountSparrowTower(button.current, canvas.current), []);
  return (
    <button ref={button} type="button" className="tower">
      <canvas ref={canvas} aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}

function Intro({ t }) {
  return (
    <React.Fragment>
      <div className="shell intro">
        <div>
          <div className="tagline">{t.hero.tagline}</div>
          <h1>
            {t.hero.titleA}<br />
            {t.hero.titleB} <span className="accent">{t.hero.titleAccent}</span> {t.hero.titleC}
          </h1>
          <p className="lede">{t.hero.lede}</p>
        </div>
        <SparrowTower label={t.hero.tower} />
      </div>
      <div className="shell">
        <h2 className="party-title">{t.hero.pick}</h2>
        <ul className="party">
          {t.guides.map((g) => (
            <li key={g.id}>
              <a href={`#${g.id}`}>
                <span className="tag"><b>{g.name}</b>{g.label}</span>
                <img src={heroImg(g.img)} width="240" height="240" alt="" />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="turf" aria-hidden="true" />
    </React.Fragment>
  );
}

// One layer of the ground, opened by its hero in a dialogue box.
function Layer({ t, id, ground, children }) {
  const g = t.guides.find((x) => x.id === id);
  return (
    <section id={id} className={`layer ${ground}`}>
      <div className="shell">
        <div className="guide">
          <img src={heroImg(g.img)} width="240" height="240" alt="" />
          <div className="talk panel">
            <div className="name"><b>{g.name}</b>{g.role}</div>
            <h2>{g.title}</h2>
            <p>{g.line}</p>
            <span className="next" aria-hidden="true" />
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}

const Badge = ({ p }) => <span className={p.live ? 'badge live' : 'badge'}>{p.status}</span>;

function Games({ t }) {
  return (
    <Layer t={t} id="games" ground="grass">
      <div className="games">
        {t.products.items.filter((p) => p.category === 'game').map((p) => (
          <article key={p.title} className="game panel">
            <div className="body">
              <div className="top">
                <img src={p.icon} width="256" height="256" alt="" />
                <div>
                  <h3>{p.title}</h3>
                  <div className="role">{p.role}</div>
                </div>
              </div>
              <Badge p={p} />
              <p className="copy">{p.copy}</p>
              <a className="cta" href={p.href}>{p.link}</a>
            </div>
            <div className="shots" aria-hidden="true">
              {p.shots.map((s) => <img key={s} src={s} width="480" height="1043" loading="lazy" alt="" />)}
            </div>
          </article>
        ))}
      </div>
    </Layer>
  );
}

function Apps({ t }) {
  return (
    <Layer t={t} id="apps" ground="soil">
      <div className="apps">
        {t.products.items.filter((p) => p.category === 'app').map((p) => (
          <article key={p.title} className="app panel">
            <img src={p.icon} width="512" height="512" loading="lazy" alt="" />
            <h3>{p.title}</h3>
            <div className="role">{p.role}</div>
            <p className="copy">{p.copy}</p>
            <Badge p={p} />
            <a className="cta" href={p.href}>{p.link}</a>
          </article>
        ))}
        <div className="slot"><b aria-hidden="true">?</b>{t.products.nextSlot}</div>
      </div>
    </Layer>
  );
}

function About({ t }) {
  return (
    <Layer t={t} id="about" ground="stone">
      <div className="about">
        <div>{t.about.paragraphs.map((p, i) => <p key={i}>{p}</p>)}</div>
        <dl className="stats panel">
          {t.hero.meta.map((m) => <div key={m.k}><dt>{m.k}</dt><dd>{m.v}</dd></div>)}
        </dl>
      </div>
    </Layer>
  );
}

function Contact({ t }) {
  return (
    <Layer t={t} id="contact" ground="deep">
      <div className="contact-rows panel">
        {t.contact.rows.map((r) => (
          <div key={r.k} className="contact-row">
            <div className="k">{r.k}</div>
            <div className="v">{r.v}</div>
            {r.disabled
              ? <span className="cta off">{r.cta}</span>
              : <a className="cta" href={r.href}>{r.cta}</a>}
          </div>
        ))}
      </div>
      <p className="chests-note">{t.trust.intro}</p>
      <div className="chests">
        {t.trust.cells.map((c) => <div key={c.k} className="slot">{c.v}</div>)}
      </div>
    </Layer>
  );
}

function Footer({ t }) {
  return (
    <footer className="shell">
      <div>{t.footer.left.join(' · ')}</div>
      <div>{t.footer.right}</div>
    </footer>
  );
}

function App() {
  // ?lang=ko|en picks the language; Korean is the default.
  const [lang, setLang] = React.useState(() => {
    const q = new URLSearchParams(window.location.search).get('lang');
    return COPY[q] ? q : 'ko';
  });
  const t = COPY[lang];
  React.useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  return (
    <React.Fragment>
      <div className="world" id="top">
        <TopBar t={t} lang={lang} setLang={setLang} />
        <Intro t={t} />
      </div>
      <main>
        <Games t={t} />
        <Apps t={t} />
        <About t={t} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
