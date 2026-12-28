import React from 'react';
import {createRoot} from 'react-dom/client';
import '@fontsource-variable/inter-tight';
import './site/site.css';
import {details, titles} from './site/data';
import {Footer, Header, path, useReveal, useTilt} from './site/ui';
import {About, Blog, Careers, Clients, Contact, Detail, GroupIndex, Home, NotFound, Partnership} from './site/pages';

function Page() {
  switch (path) {
    case '/':
      return <Home />;
    case '/about-us.html':
      return <About />;
    case '/our-expertise.html':
      return <GroupIndex group="expertise" />;
    case '/our-services.html':
      return <GroupIndex group="services" />;
    case '/insights.html':
      return <GroupIndex group="insights" />;
    case '/partnership.html':
      return <Partnership />;
    case '/clients.html':
      return <Clients />;
    case '/careers.html':
      return <Careers />;
    case '/blog.html':
      return <Blog />;
    case '/contact-us.html':
      return <Contact />;
    default:
      return details[path] ? <Detail /> : <NotFound />;
  }
}

function App() {
  useReveal();
  useTilt();
  return (
    <>
      <Header />
      <main id="main">
        <Page />
      </main>
      <Footer />
      <a className="made-by" href="https://anuchaaya-org.vercel.app/" target="_blank" rel="noopener">
        <span className="made-dot" aria-hidden="true" />
        Built by <strong>Anuchaaya</strong>
      </a>
      <div className="wipe" aria-hidden="true">
        <svg viewBox="0 0 83 100" preserveAspectRatio="none">
          <path d="M0 0H60L83 50 60 100H0Z" />
        </svg>
      </div>
    </>
  );
}

document.title = titles[path] ?? (details[path] ? `${details[path].title} | Samkhya Technologies` : 'Samkhya Technologies');
document.body.classList.toggle('is-home', path === '/');
try {
  if (sessionStorage.getItem('wipe')) {
    sessionStorage.removeItem('wipe');
    document.documentElement.classList.add('arrive');
  }
} catch {}
createRoot(document.getElementById('root')!).render(<App />);
