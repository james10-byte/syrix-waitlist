import { useEffect } from 'react';
import { setLang, t, useLang } from './i18n';
import { SyrixLogo } from './components/brand';
import WaitlistForm from './components/WaitlistForm';
import { Closing, Faq, Footer, Preview, SyrixSection, WhaRiseSection } from './components/Sections';

function Nav() {
  const lang = useLang();
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <a href="#top" className="brand"><SyrixLogo size={28} />SYRIX</a>
        <nav className="nav-links">
          <a href="#syrix">{t('nav.syrix')}</a>
          <a href="#wharise">{t('nav.wharise')}</a>
          <a href="#faq">{t('nav.faq')}</a>
        </nav>
        <span className="spacer" />
        <div className="lang" role="group" aria-label="Language">
          <button aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
          <button aria-pressed={lang === 'fr'} onClick={() => setLang('fr')}>FR</button>
        </div>
        <a className="btn btn-primary" href="#join">{t('nav.join')}</a>
      </div>
    </header>
  );
}

export default function App() {
  const lang = useLang();
  useEffect(() => {
    document.title = lang === 'fr' ? "Liste d'attente · SYRIX CHAT & WhaRise" : 'Waitlist · SYRIX CHAT & WhaRise';
  }, [lang]);
  return (
    <>
      <Nav />
      <main id="top">
        <section className="hero">
          <div className="wrap hero-grid">
            <div>
              <p className="eyebrow">{t('hero.eyebrow')}</p>
              <h1 className="h1">{t('hero.title1')} {t('hero.title2')}</h1>
              <p className="lead">{t('hero.sub')}</p>
              <ul className="facts">
                <li>{t('hero.fact1')}</li>
                <li>{t('hero.fact2')}</li>
                <li>{t('hero.fact3')}</li>
              </ul>
              <WaitlistForm id="join" />
            </div>
            <Preview />
          </div>
        </section>
        <SyrixSection />
        <WhaRiseSection />
        <Faq />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
