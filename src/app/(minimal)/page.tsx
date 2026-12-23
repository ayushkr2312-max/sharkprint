import type { CSSProperties } from 'react';
import { FooterMark, Logo } from '@/components/minimal/Brand';
import { GlyphIcon } from '@/components/minimal/home/glyphs';
import { Analyst, Check, Content, Creators, Hq, Platforms, Scales, Sources, Week } from '@/components/minimal/home/Scenes';
import { Intro } from '@/components/minimal/Intro';
import { Menu } from '@/components/minimal/Menu';
import { ModeToggle } from '@/components/minimal/ModeToggle';
import { Motion } from '@/components/minimal/Motion';
import { SharkMark } from '@/components/ui/Icon';
import { START, SWITCHES } from '@/content/home';
import { HERO, PILLARS } from '@/content/minimal';
import { PILLAR_PAGES } from '@/content/pillarPages';
import './home.css';

const i = (n: number) => ({ '--i': n }) as CSSProperties;
// The address is the page's own, whatever the pillar is called.
const slug = (p: (typeof PILLARS)[number]) => PILLAR_PAGES.find((page) => page.id === p.id)!.slug;
const NAV = PILLARS.map((p) => [p.name, '#' + slug(p)] as [string, string]);

/** Sharkprint as one flow chart. The headline opens onto a set of scales, then a single line runs
 *  down the page through every scene: what goes in, the five pillars, the person who checks it,
 *  a match week and how it starts. The charts explain; words only name things. */
export default function Home() {
  return (
    <>
      <Intro />
      <a href="#main" className="skip">Skip to content</a>
      <header className="nav band">
        <div className="container nav__inner">
          <Logo />
          <nav aria-label="Pillars" className="nav__deck">
            <span aria-hidden="true" className="nav__lock"><i /><i /><i /><i /></span>
            <ul className="nav__links">
              {NAV.map(([label, href], n) => (
                <li key={href}><a href={href}><span>{String(n + 1).padStart(2, '0')}</span>{label}</a></li>
              ))}
            </ul>
          </nav>
          <div className="nav__end">
            <ModeToggle />
            <Menu links={NAV} />
          </div>
        </div>
      </header>
      <main id="main">
        {/* The portal: the hero and the scales share one frame. Scrolling zooms the headline
            through the "o" of its first line, a window onto the blue and the black shark, lands
            you there, tips the scales and only then lets the page move on (Motion.tsx). */}
        <div className="portal">
        {/* Hero: the headline, and who it's from. */}
        <section id="top" className="hero band" aria-labelledby="hero-title">
          <div className="container hero__in">
            <span aria-hidden="true" className="hero__window">
              <span className="portal__scene">
                <span className="portal__ribs" />
                <SharkMark className="portal__shark" />
              </span>
            </span>
            <h1 id="hero-title" className="hero__title">
              {HERO.title.map((t, n) => {
                const k = n === 0 ? t.lastIndexOf('o') : -1;
                return (
                  <span key={t} className={`ln ln--${n + 1}`}>
                    <span style={i(n)}>
                      {k < 0 ? t : <>{t.slice(0, k)}<span className="hero__o">o<i className="hero__base" /></span>{t.slice(k + 1)}</>}
                    </span>
                    {n === 0 && ' '}
                  </span>
                );
              })}
            </h1>
            <div className="hero__foot"><p className="hero__lead">{HERO.lead}</p></div>
          </div>
        </section>

        <Scales />
        </div>

        <Sources />
        <Analyst href="/pillars/analyst" />
        <Hq href="/pillars/hq" />
        <Content href="/pillars/content" />
        <Creators href="/pillars/creators" />
        <Platforms href="/pillars/platforms" />
        <Check />
        <Week />

        {/* How it starts: five steps down the same line, which ends going round. */}
        <section id="start" className="start band" aria-labelledby="start-name">
          <h2 id="start-name" className="visually-hidden">How it starts</h2>
          <ol className="go">
            <li aria-hidden="true" className="go__line"><span className="go__fill" /></li>
            {START.map(([name, g, what]) => (
              <li key={name} className="go__step">
                <span className="go__node"><GlyphIcon id={g} /></span>
                <div className="go__name"><b>{name}</b><span>{what}</span></div>
              </li>
            ))}
          </ol>
        </section>

        {/* Questions, in light blue: each is a switch, on for yes and off for no. */}
        <section id="faq" className="section band field asks" aria-labelledby="faq-name">
          <span aria-hidden="true" className="texture" />
          <div className="container">
            <h2 id="faq-name" className="visually-hidden">Questions</h2>
            <div className="asks__list">
              {SWITCHES.map(({ q, on, a }, n) => (
                <details key={q} className="ask" data-reveal="" style={i(n)}>
                  <summary><span>{q}</span><span className={on ? 'sw is-on' : 'sw'}><span className="visually-hidden">{on ? 'Yes' : 'No'}</span></span></summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer band">
        <div className="container">
          <div className="footer__inner">
            <Logo />
            <nav aria-label="Footer">
              <ul>
                {PILLARS.map((p) => <li key={p.id}><a href={`/pillars/${slug(p)}`}>{p.name}</a></li>)}
              </ul>
            </nav>
          </div>
          <FooterMark />
          <small>© 2026 Finishers Sharkprint. Every number on this page is a sample for a fictional org.</small>
        </div>
      </footer>
      <Motion />
    </>
  );
}
