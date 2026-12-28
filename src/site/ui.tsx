import React, {useEffect, useRef, useState} from 'react';
import {nav, groups, details, groupInfo, company, shortName, type Group} from './data';

export const path = (() => {
  const p = decodeURI(location.pathname).replace(/\/+$/, '') || '/';
  return p === '/index.html' ? '/' : p;
})();

export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/** The two chevrons of the logo, drawn flat. Used for bullets, arrows and the CSS 3D mark. */
export function Mark({className, title}: {className?: string; title?: string}) {
  return (
    <svg className={className} viewBox="0 0 83 100" role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <path d="M0 16.2 0 27.9 65.4 58.1 0 87.5 0 100 82.4 63.2 81.6 52.2Z" fill="currentColor" />
      <path d="M0 38.2 0 50 16.2 58.1 15.4 59.6 0 66.9 0 78.7 34.6 63.2 34.6 53.7Z" fill="currentColor" />
    </svg>
  );
}

export function Chev() {
  return <Mark className="chev" />;
}

/** Leaves the page with a green chevron wipe, then lets the browser navigate. */
function useWipeLinks() {
  useEffect(() => {
    const wipe = document.querySelector<HTMLElement>('.wipe');
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a');
      if (!a || !wipe || reduced || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (a.target === '_blank' || a.origin !== location.origin || a.hasAttribute('download')) return;
      const to = new URL(a.href);
      if (to.pathname === location.pathname && to.hash) return;
      if (to.pathname === location.pathname) return void e.preventDefault();
      e.preventDefault();
      try { sessionStorage.setItem('wipe', '1'); } catch {}
      wipe.classList.add('in');
      setTimeout(() => (location.href = a.href), 430);
    };
    document.addEventListener('click', onClick);
    // Coming back through the history cache should not show a covered page.
    const onShow = (e: PageTransitionEvent) => e.persisted && wipe?.classList.remove('in');
    addEventListener('pageshow', onShow);
    return () => {
      document.removeEventListener('click', onClick);
      removeEventListener('pageshow', onShow);
    };
  }, []);
}

/** Adds .is-in once an element scrolls into view, for the few entrances that carry meaning. */
export function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('[data-reveal]'));
    if (reduced) return els.forEach(el => el.classList.add('is-in'));
    const io = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && (e.target.classList.add('is-in'), io.unobserve(e.target))),
      {rootMargin: '0px 0px -12% 0px'},
    );
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/**
 * Writes the scroll progress of a section into --t (0 to 1).
 * 'pin': 0 when the section top reaches the viewport top, 1 when its bottom reaches the viewport bottom.
 * 'pass': 0 when the section enters from below, 1 when its top reaches the viewport top.
 */
export function useScrollProgress(ref: React.RefObject<HTMLElement | null>, mode: 'pin' | 'pass') {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced) return el.style.setProperty('--t', '1');
    let raf = 0;
    const calc = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const t = mode === 'pin' ? -r.top / Math.max(1, r.height - innerHeight) : 1 - r.top / innerHeight;
      el.style.setProperty('--t', Math.min(1, Math.max(0, t)).toFixed(4));
    };
    const on = () => raf || (raf = requestAnimationFrame(calc));
    calc();
    addEventListener('scroll', on, {passive: true});
    addEventListener('resize', on);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('scroll', on);
      removeEventListener('resize', on);
    };
  }, [ref, mode]);
}

/** Buttons that lean toward the pointer before it reaches them. */
function useMagnet(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const box = ref.current;
    if (!box || reduced || matchMedia('(hover: none)').matches) return;
    const btns = Array.from(box.querySelectorAll<HTMLElement>('.btn'));
    const move = (e: PointerEvent) =>
      btns.forEach(b => {
        const r = b.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        const d = Math.hypot(dx, dy), f = d < 140 ? (1 - d / 140) * 0.35 : 0;
        b.style.translate = `${(dx * f).toFixed(1)}px ${(dy * f).toFixed(1)}px`;
      });
    const leave = () => btns.forEach(b => (b.style.translate = ''));
    box.addEventListener('pointermove', move);
    box.addEventListener('pointerleave', leave);
    return () => {
      box.removeEventListener('pointermove', move);
      box.removeEventListener('pointerleave', leave);
    };
  }, [ref]);
}

/** Pointer tilt for cards: a small, real rotation toward the cursor. */
export function useTilt() {
  useEffect(() => {
    if (reduced || matchMedia('(hover: none)').matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-tilt]'));
    const offs = els.map(el => {
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty('--rx', `${(-y * 9).toFixed(2)}deg`);
        el.style.setProperty('--ry', `${(x * 11).toFixed(2)}deg`);
        el.style.setProperty('--mx', `${((x + 0.5) * 100).toFixed(1)}%`);
        el.style.setProperty('--my', `${((y + 0.5) * 100).toFixed(1)}%`);
      };
      const leave = () => {
        el.style.setProperty('--rx', '0deg');
        el.style.setProperty('--ry', '0deg');
      };
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerleave', leave);
      return () => {
        el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerleave', leave);
      };
    });
    return () => offs.forEach(f => f());
  }, []);
}

function Dropdown({group}: {group: Group}) {
  return (
    <div className="drop">
      <div className="drop-in">
        <a className="drop-all" href={groupInfo[group].index}>
          All {groupInfo[group].label.replace('Our ', '').toLowerCase()}
          <Chev />
        </a>
        {groups[group].map(k => (
          <a key={k} href={k} aria-current={k === path ? 'page' : undefined}>
            {details[k].title}
          </a>
        ))}
      </div>
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  useWipeLinks();
  useEffect(() => {
    const on = () => setSolid(scrollY > 24);
    on();
    addEventListener('scroll', on, {passive: true});
    return () => removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', esc);
    return () => removeEventListener('keydown', esc);
  }, [open]);
  const here = (href: string, group?: Group) =>
    href === path || (group && groups[group].includes(path)) ? 'page' : undefined;
  return (
    <header className={`top${solid ? ' solid' : ''}`}>
      <a className="skip" href="#main">Skip to content</a>
      <div className="bar">
        <a className="brand" href="/" aria-label="Samkhya Technologies home">
          <img src="/brand/logo.png" alt="" width="770" height="297" />
        </a>
        <nav className="links" aria-label="Main">
          {nav.map(n => (
            <div className={`item${n.group ? ' has-drop' : ''}`} key={n.href}>
              <a href={n.href} aria-current={here(n.href, n.group)}>
                {n.label}
              </a>
              {n.group && <Dropdown group={n.group} />}
            </div>
          ))}
        </nav>
        <a className="btn btn-ink talk" href="/contact-us.html">
          Talk to us
        </a>
        <button className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          <span />
          <span />
          <span className="sr">{open ? 'Close menu' : 'Open menu'}</span>
        </button>
      </div>
      <div className="menu" id="menu" hidden={!open}>
        <a href="/" aria-current={path === '/' ? 'page' : undefined}>Home</a>
        {nav.map(n => (
          <details key={n.href} open={n.group ? groups[n.group].includes(path) : undefined}>
            {n.group ? (
              <>
                <summary>{n.label}</summary>
                <div className="menu-sub">
                  <a href={n.href}>All {n.label.toLowerCase()}</a>
                  {groups[n.group].map(k => (
                    <a key={k} href={k} aria-current={k === path ? 'page' : undefined}>
                      {details[k].title}
                    </a>
                  ))}
                </div>
              </>
            ) : (
              <summary className="plain">
                <a href={n.href} aria-current={here(n.href)}>
                  {n.label}
                </a>
              </summary>
            )}
          </details>
        ))}
        <a href="/contact-us.html" className="btn btn-green">Talk to us</a>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="foot-frame wrap">
        <div className="foot-cols">
          <div className="fcol fcol-brand">
            <img src="/brand/logo-light.png" alt="Samkhya" width="770" height="297" />
            <p>SAP services and solutions. A division of CAL & Associates, USA.</p>
          </div>
          <div className="fcol">
            <h2>Explore</h2>
            <a href="/about-us.html">About</a>
            <a href="/our-services.html">Services</a>
            <a href="/partnership.html">Partnership</a>
            <a href="/careers.html">Careers</a>
          </div>
          <div className="fcol">
            <h2>Expertise</h2>
            {groups.expertise.slice(0, 4).map(k => (
              <a key={k} href={k}>
                {shortName[k]}
              </a>
            ))}
          </div>
          <div className="fcol">
            <h2>Say hello</h2>
            <a href={`mailto:${company.email}`}>{company.email}</a>
            <a href={company.phoneHref}>{company.phone}</a>
            <a href={company.linkedin} target="_blank" rel="noopener">
              LinkedIn
            </a>
          </div>
          <div className="fcol">
            <h2>Offices</h2>
            <p>Bengaluru, Coimbatore, Hyderabad and Katy, Texas.</p>
            <a href="/contact-us.html">Addresses and map</a>
          </div>
        </div>
        <div className="foot-base">
          <span>© {new Date().getFullYear()} Samkhya Technologies Pvt Ltd. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}

/** Extruded CSS version of the mark: stacked layers that lean toward the pointer. */
export function DepthMark({className = ''}: {className?: string}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    const move = (e: PointerEvent) => {
      el.style.setProperty('--px', (e.clientX / innerWidth - 0.5).toFixed(3));
      el.style.setProperty('--py', (e.clientY / innerHeight - 0.5).toFixed(3));
    };
    addEventListener('pointermove', move, {passive: true});
    return () => removeEventListener('pointermove', move);
  }, []);
  return (
    <div ref={ref} className={`depth ${className}`} aria-hidden="true">
      {Array.from({length: 9}, (_, i) => (
        <Mark key={i} className="depth-layer" />
      ))}
    </div>
  );
}

export function Crumbs({items}: {items: [string, string?][]}) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <a href="/">Home</a>
      {items.map(([label, href]) => (
        <React.Fragment key={label}>
          <Chev />
          {href ? <a href={href}>{label}</a> : <span aria-current="page">{label}</span>}
        </React.Fragment>
      ))}
    </nav>
  );
}

export function PageHead({title, lead, crumbs, children}: {title: string; lead?: string; crumbs: [string, string?][]; children?: React.ReactNode}) {
  return (
    <section className="phead">
      <div className="wrap phead-in">
        <div className="phead-text">
          <Crumbs items={crumbs} />
          <h1 className="phead-title">{title}</h1>
          {lead && <p className="phead-lead">{lead}</p>}
          {children}
        </div>
        <DepthMark className="phead-mark" />
      </div>
    </section>
  );
}

/** Closing call to action: sits on black, flush with the footer, and the words rise into place as it arrives. */
export function CTA() {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref, 'pass');
  useMagnet(ref);
  const words = 'Tell us what your SAP landscape needs next.'.split(' ');
  return (
    <section className="cta" ref={ref}>
      <div className="wrap cta-in">
        <h2 aria-label={words.join(' ')}>
          {words.map((w, i) => (
            <React.Fragment key={i}>
              <span className="w" aria-hidden="true">
                <span style={{'--k': i} as React.CSSProperties} className={i === words.length - 1 ? 'hl' : undefined}>
                  {w}
                </span>
              </span>{' '}
            </React.Fragment>
          ))}
        </h2>
        <div className="cta-row">
          <a className="btn btn-green" href="/contact-us.html">
            Talk to us
          </a>
          <a className="cta-call" href={company.phoneHref}>
            or call {company.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
