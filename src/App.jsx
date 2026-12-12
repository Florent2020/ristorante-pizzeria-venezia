import { useEffect, useLayoutEffect, useRef } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import styled, { createGlobalStyle } from 'styled-components';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Menu from './pages/Menu';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
import { assets } from './data/restaurant';

// Document defaults only. Page and component layout lives in the owning file.
const DocumentStyle = createGlobalStyle`
  @font-face { font-family: Playfair; src: url('${assets}/fonts/playfair.woff2') format('woff2'); font-weight: 500 800; font-display: swap; }
  @font-face { font-family: InterLocal; src: url('${assets}/fonts/inter.woff2') format('woff2'); font-weight: 400 750; font-display: swap; }
  :root {
    --bg: rgb(17, 11, 9); --ink: rgb(255, 244, 235); --muted: rgb(208, 192, 181); --accent: rgb(241, 131, 110);
    --coral: rgb(230, 106, 84); --rule: rgb(73, 51, 43); --surface: rgb(33, 20, 16);
    --display: Playfair, Georgia, serif;
  }
  *, *::before, *::after { box-sizing: border-box; }
  html { scroll-behavior: smooth; scroll-padding-top: 88px; }
  body { margin: 0; background: var(--bg); color: var(--ink); font: 1rem/1.58 InterLocal, system-ui, sans-serif; }
  a { color: inherit; }
  img { display: block; max-width: 100%; height: auto; }
  figure, p, h1, h2, h3, dl, dd { margin: 0; }
  h1, h2, h3 { font: 680 1rem/1.08 var(--display); letter-spacing: -.04em; }
  h2 { font-size: clamp(2.7rem, 5.8vw, 5rem); }
  h1 em, h2 em { color: var(--accent); }
  button { font: inherit; color: inherit; }
  address { font-style: normal; }
  :focus-visible { outline: 3px solid rgb(255, 179, 152); outline-offset: 4px; }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { scroll-behavior: auto !important; animation: none !important; transition: none !important; }
  }
`;
const Main = styled.main`
  min-height: 48vh;
  &:focus:not(:focus-visible) { outline: none; }
`;
const SkipLink = styled.a`
  position: absolute; top: 10px; left: 10px; z-index: 8; padding: 8px;
  transform: translateY(-150%); color: rgb(21, 16, 13); background: white;
  &:focus { transform: none; }
`;
const metadata = {
  '/': ['Italienisch in Bonfeld', 'Pizza, Pasta und italienische Küche in Bonfeld.'],
  '/ueber-uns': ['Über uns', 'Lernen Sie unser Restaurant, den Wintergarten und den Biergarten kennen.'],
  '/speisekarte': ['Speisekarte', 'Entdecken Sie Pizza, Pasta, Antipasti und Desserts.'],
  '/galerie': ['Galerie', 'Fotos aus dem Ristorante Pizzeria Venezia in Bonfeld.'],
  '/kontakt': ['Kontakt', 'Reservieren, Öffnungszeiten prüfen und Anfahrt planen.'],
};

export default function App() {
  const { pathname, hash } = useLocation();
  const main = useRef(null);
  const previousPath = useRef(pathname);

  useLayoutEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    if (pathname !== previousPath.current) {
      main.current?.focus({ preventScroll: true });
      previousPath.current = pathname;
    }
  }, [pathname, hash]);

  useEffect(() => {
    const key = pathname.replace(/\/$/, '') || '/';
    const [title, description] = metadata[key] || ['Seite nicht gefunden', 'Ristorante Venezia in Bonfeld'];
    document.title = title + ' | Ristorante Pizzeria Venezia';
    document.querySelector('meta[name="description"]').content = description;
  }, [pathname]);

  return (
    <>
      <DocumentStyle />
      <SkipLink href="#main">Zum Inhalt</SkipLink>
      <Header key={pathname} />
      <Main id="main" ref={main} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ueber-uns" element={<About />} />
          <Route path="/speisekarte" element={<Menu />} />
          <Route path="/galerie" element={<Gallery />} />
          <Route path="/kontakt" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Main>
      <Footer />
    </>
  );
}
