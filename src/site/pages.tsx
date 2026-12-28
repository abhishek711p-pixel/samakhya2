import React, {useEffect, useRef} from 'react';
import {about, company, details, groupInfo, groups, linkedin, partners, shortName, type Group} from './data';
import {CTA, Chev, Crumbs, DepthMark, Mark, PageHead, path, reduced, useScrollProgress} from './ui';

/* ---------- Home ---------- */

function Hero() {
  const stage = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLElement>(null);
  useEffect(() => {
    let alive = true, destroy: (() => void) | undefined, setP: ((p: number) => void) | undefined;
    const host = stage.current!;
    const idle = (cb: () => void) => ('requestIdleCallback' in window ? requestIdleCallback(cb, {timeout: 900}) : setTimeout(cb, 200));
    idle(() => import('../hero3d').then(({startHero}) => {
      if (!alive) return;
      const h = startHero(host, reduced);
      if (!h) return host.classList.add('flat');
      host.classList.add('live');
      destroy = h.destroy;
      setP = h.setProgress;
      onScroll();
    }));
    const onScroll = () => {
      const r = hero.current!.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height * 0.7)));
      hero.current!.style.setProperty('--p', p.toFixed(3));
      setP?.(p);
    };
    addEventListener('scroll', onScroll, {passive: true});
    onScroll();
    return () => {
      alive = false;
      removeEventListener('scroll', onScroll);
      destroy?.();
    };
  }, []);
  return (
    <section className="hero" ref={hero}>
      <div className="hero-word" aria-hidden="true">
        samkhya
      </div>
      <div className="hero-stage" ref={stage}>
        <DepthMark className="hero-fallback" />
      </div>
      <div className="wrap hero-copy">
        <p className="hero-tag">A division of CAL & Associates, USA</p>
        <h1>
          SAP services and solutions,
          <br />
          delivered the agile way.
        </h1>
        <p className="hero-lead">
          Implementation, development and support for every SAP product, from teams in Bengaluru, Hyderabad, Coimbatore and the USA.
        </p>
        <div className="hero-ctas">
          <a className="btn btn-green" href="/contact-us.html">
            Talk to us
          </a>
          <a className="btn btn-line" href="/our-expertise.html">
            See our expertise
          </a>
        </div>
      </div>
      <div className="hero-ticker" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1].map(n => (
            <span key={n}>
              {groups.expertise.map(k => (
                <React.Fragment key={k}>
                  {details[k].title}
                  <Mark className="tick-mark" />
                </React.Fragment>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Promises() {
  return (
    <section className="promises wrap">
      {about.promises.map(([h, t]) => (
        <div className="promise" key={h} data-reveal>
          <Mark className="promise-mark" />
          <h2>{h}</h2>
          <p>{t}</p>
        </div>
      ))}
    </section>
  );
}

function AboutBand() {
  return (
    <section className="aboutband wrap">
      <div className="ab-text" data-reveal>
        <h2 className="sec-title">Who we are</h2>
        <p className="ab-lead">{about.lead}</p>
        <p>{about.offices}</p>
        <p>{about.customers}</p>
        <a className="link" href="/about-us.html">
          More about Samkhya <Chev />
        </a>
      </div>
      <div className="ab-lists" data-reveal>
        <div>
          <h3>Customers in</h3>
          <ul>
            {about.regions.map(r => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Sectors</h3>
          <ul>
            {about.sectors.map(r => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Index of the seven SAP areas. A preview card follows the pointer and turns in 3D as it moves. */
function ExpertiseIndex() {
  const box = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const b = box.current!, c = card.current!;
    if (matchMedia('(hover: none)').matches) return;
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0, on = false;
    const loop = () => {
      const dx = x - cx;
      cx += dx * 0.16;
      cy += (y - cy) * 0.16;
      c.style.transform = `translate3d(${cx}px,${cy}px,0) rotateY(${Math.max(-24, Math.min(24, dx * 0.25))}deg) rotateX(${Math.max(-10, Math.min(10, -(y - cy) * 0.15))}deg)`;
      raf = on || Math.abs(dx) > 0.5 ? requestAnimationFrame(loop) : 0;
    };
    const move = (e: PointerEvent) => {
      const r = b.getBoundingClientRect();
      x = e.clientX - r.left;
      y = e.clientY - r.top;
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const over = (e: PointerEvent) => {
      const row = (e.target as HTMLElement).closest<HTMLElement>('[data-img]');
      if (!row) return;
      img.current!.src = row.dataset.img!;
      c.classList.add('show');
      on = true;
    };
    const out = () => {
      c.classList.remove('show');
      on = false;
    };
    b.addEventListener('pointermove', move);
    b.addEventListener('pointerover', over);
    b.addEventListener('pointerleave', out);
    return () => {
      cancelAnimationFrame(raf);
      b.removeEventListener('pointermove', move);
      b.removeEventListener('pointerover', over);
      b.removeEventListener('pointerleave', out);
    };
  }, []);
  return (
    <section className="xindex">
      <div className="wrap">
        <div className="sec-head" data-reveal>
          <h2 className="sec-title">Searching for SAP implementation?</h2>
          <p>{groupInfo.expertise.intro}</p>
        </div>
        <div className="xrows" ref={box}>
          {groups.expertise.map(k => (
            <a className="xrow" href={k} key={k} data-img={details[k].images.at(-1)}>
              <span className="xname">{shortName[k]}</span>
              <span className="xsum">{details[k].summary}</span>
              <Chev />
            </a>
          ))}
          <div className="xcard" ref={card} aria-hidden="true">
            <img ref={img} alt="" />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Services as a deck: each card pins, and the one beneath sinks back in depth as the next slides over it. */
function ServiceDeck() {
  const deck = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const cards = Array.from(deck.current!.querySelectorAll<HTMLElement>('.dcard'));
    if (reduced) return;
    const on = () => {
      cards.forEach((c, i) => {
        const next = cards[i + 1];
        if (!next) return;
        const top = c.getBoundingClientRect().top;
        const nt = next.getBoundingClientRect().top;
        const p = Math.min(1, Math.max(0, 1 - (nt - top) / (innerHeight * 0.75)));
        c.style.setProperty('--d', p.toFixed(3));
      });
    };
    on();
    addEventListener('scroll', on, {passive: true});
    addEventListener('resize', on);
    return () => {
      removeEventListener('scroll', on);
      removeEventListener('resize', on);
    };
  }, []);
  return (
    <section className="services">
      <div className="wrap">
        <div className="sec-head sec-head-dark" data-reveal>
          <h2 className="sec-title">Our services</h2>
          <p>{groupInfo.services.intro}</p>
        </div>
        <div className="deck" ref={deck}>
          {groups.services.map((k, i) => (
            <article className="dcard" key={k} style={{'--i': i} as React.CSSProperties}>
              <div className="dcard-text">
                <h3>{details[k].title}</h3>
                <p>{details[k].summary}</p>
                <a className="link link-light" href={k}>
                  Read more <Chev />
                </a>
              </div>
              <div className="dcard-img">
                <img src={details[k].images[0]} alt="" loading="lazy" decoding="async" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Principles() {
  return (
    <section className="principles wrap">
      <div className="pr-col" data-reveal>
        <h2>Mission</h2>
        <ul className="ticks">
          {about.mission.map(m => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      </div>
      <div className="pr-col" data-reveal>
        <h2>Vision</h2>
        <ul className="ticks">
          {about.vision.map(m => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      </div>
      <div className="pr-col" data-reveal>
        <h2>Values</h2>
        <dl>
          {about.values.map(([h, t]) => (
            <React.Fragment key={h}>
              <dt>{h}</dt>
              <dd>{t}</dd>
            </React.Fragment>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Tiles({group, limit}: {group: Group; limit?: number}) {
  return (
    <div className={`tiles tiles-${group}`}>
      {groups[group].slice(0, limit).map(k => (
        <a className="tile" href={k} key={k} data-tilt>
          <span className="tile-img">
            <img src={details[k].images.at(-1)} alt="" loading="lazy" decoding="async" />
          </span>
          <span className="tile-body">
            <span className="tile-title">{details[k].title}</span>
            <span className="tile-sum">{details[k].summary}</span>
          </span>
          <span className="tile-glare" />
        </a>
      ))}
    </div>
  );
}

function InsightsBand() {
  return (
    <section className="insights wrap">
      <div className="sec-head" data-reveal>
        <h2 className="sec-title">Insights</h2>
        <p>{groupInfo.insights.intro}</p>
      </div>
      <Tiles group="insights" />
    </section>
  );
}

/** Partners: the two partner cards swing in from depth and lock onto the Samkhya mark as the section scrolls through. */
function PartnerBand() {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref, 'pin');
  return (
    <section className="pnet" ref={ref}>
      <div className="pnet-stick">
        <div className="wrap pnet-head">
          <h2 className="pnet-title" aria-label="Partners">
            {'Partners'.split('').map((c, i) => (
              <span key={i} style={{'--k': i} as React.CSSProperties} aria-hidden="true">
                {c}
              </span>
            ))}
          </h2>
          <p>Two companies we build and deliver with, in India and worldwide.</p>
        </div>
        <div className="pnet-stage">
          <svg className="pnet-wires" viewBox="0 0 1000 400" preserveAspectRatio="none" aria-hidden="true">
            <path pathLength={1} d="M500 200 C 400 200, 330 120, 230 120" />
            <path pathLength={1} d="M500 200 C 600 200, 670 280, 770 280" />
          </svg>
          <div className="pnet-core" aria-hidden="true">
            <DepthMark />
          </div>
          {partners.map((pt, i) => (
            <a className={`pnode pnode-${i}`} href={pt.href} target="_blank" rel="noopener" key={pt.name}>
              <span className="pnode-plate">
                <img src={pt.logo} alt="" loading="lazy" decoding="async" />
              </span>
              <strong>{pt.name}</strong>
              <span className="pnode-text">{pt.text}</span>
              <span className="pnode-go">
                Visit site <Chev />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Home() {
  return (
    <>
      <Hero />
      <Promises />
      <AboutBand />
      <ExpertiseIndex />
      <ServiceDeck />
      <Principles />
      <InsightsBand />
      <PartnerBand />
      <CTA />
    </>
  );
}

/* ---------- Inner pages ---------- */

export function About() {
  return (
    <>
      <PageHead title="About us" lead={about.lead} crumbs={[['About us']]} />
      <section className="wrap split">
        <figure className="frame" data-tilt>
          <img src="/legacy/images/about-us.jpg" alt="The Samkhya team at work" />
        </figure>
        <div className="prose">
          <p>{about.offices}</p>
          <p>
            Samkhya is a division of{' '}
            <a href={company.cal} target="_blank" rel="noopener">
              CAL & Associates
            </a>
            , USA.
          </p>
          <p>{about.customers}</p>
          <p>Our customers work in {about.sectors.slice(0, -1).join(', ')} and {about.sectors.at(-1)}.</p>
        </div>
      </section>
      <Principles />
      <CTA />
    </>
  );
}

/** Splits a paragraph into its first sentence (shown large) and the rest. */
function split(p: string) {
  const m = p.match(/^(.+?[.!?])\s+(?=[A-Z])/);
  if (!m || m[1].length < 40) return [p, ''] as const;
  return [m[1], p.slice(m[0].length)] as const;
}

/** Each step writes its own scroll progress into --t, so its words light up as it passes. */
function useSteps(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const box = ref.current!;
    const steps = Array.from(box.querySelectorAll<HTMLElement>('.step'));
    const bar = box.querySelector<HTMLElement>('.story-bar');
    if (reduced) return steps.forEach(st => st.style.setProperty('--t', '1'));
    let raf = 0;
    const calc = () => {
      raf = 0;
      const h = innerHeight;
      let active = 0;
      steps.forEach((st, i) => {
        const r = st.getBoundingClientRect();
        const t = Math.min(1, Math.max(0, (h * 0.88 - r.top) / (h * 0.5)));
        st.style.setProperty('--t', t.toFixed(3));
        st.classList.toggle('on', r.top < h * 0.55 && r.bottom > h * 0.3);
        if (r.top < h * 0.55) active = i;
      });
      const br = box.getBoundingClientRect();
      bar?.style.setProperty('--p', Math.min(1, Math.max(0, (h * 0.5 - br.top) / br.height)).toFixed(3));
      box.dataset.active = String(active);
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
  }, [ref]);
}

export function Detail() {
  const d = details[path];
  const info = groupInfo[d.group];
  const sibs = groups[d.group];
  const story = useRef<HTMLElement>(null);
  useSteps(story);
  const paras = d.body.map((p, n) => (n === 0 && p.startsWith(d.summary) ? p.slice(d.summary.length).trim() : p)).filter(Boolean);
  return (
    <>
      <PageHead title={d.title} lead={d.summary} crumbs={[[info.label, info.index], [d.title]]} />
      <section className="wrap story" ref={story}>
        <div className="story-art">
          <div className="story-bar" aria-hidden="true" />
          <div className="story-frames">
            {d.images.map((src, n) => (
              <figure className={`frame frame-${n}`} key={src} data-tilt>
                <img src={src} alt={n === 0 ? d.title : ''} />
              </figure>
            ))}
          </div>
        </div>
        <div className="story-steps">
          {paras.map((p, n) => {
            const [lead, rest] = split(p);
            const words = lead.split(' ');
            return (
              <article className="step" key={n} style={{'--n': words.length} as React.CSSProperties}>
                <p className="step-lead">
                  {words.map((w, i) => (
                    <React.Fragment key={i}>
                      <span style={{'--i': i} as React.CSSProperties}>{w}</span>{' '}
                    </React.Fragment>
                  ))}
                </p>
                {rest && <p className="step-rest">{rest}</p>}
              </article>
            );
          })}
          {d.list.length > 0 && (
            <article className="step step-list" style={{'--n': 1} as React.CSSProperties}>
              <h2 className="list-title">What we cover</h2>
              <ul className="chips">
                {d.list.map((l, i) => (
                  <li key={l} style={{'--i': i} as React.CSSProperties}>
                    {l}
                  </li>
                ))}
              </ul>
            </article>
          )}
        </div>
      </section>
      <section className="wrap siblings">
        <h2 className="sec-title">More in {info.label.replace('Our ', '').toLowerCase()}</h2>
        <div className="sib-row">
          {sibs.map(k => (
            <a key={k} href={k} className="sib" aria-current={k === path ? 'page' : undefined}>
              {details[k].title}
            </a>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}

export function GroupIndex({group}: {group: Group}) {
  const info = groupInfo[group];
  return (
    <>
      <PageHead title={info.label} lead={info.intro} crumbs={[[info.label]]} />
      <section className="wrap">
        <Tiles group={group} />
      </section>
      <CTA />
    </>
  );
}

export function Partnership() {
  return (
    <>
      <PageHead
        title="Partnership"
        lead="We partner with Qwaj Technologies to serve clients worldwide, bringing together each other’s strengths and resources."
        crumbs={[['Partnership']]}
      />
      <section className="wrap partners">
        {partners.map(p => (
          <article className="partner" key={p.name} data-tilt>
            <img src={p.logo} alt="" />
            <h2>{p.name}</h2>
            <p>{p.text}</p>
            <a className="link" href={p.href} target="_blank" rel="noopener">
              Visit {p.name} <Chev />
            </a>
          </article>
        ))}
      </section>
      <CTA />
    </>
  );
}

export function Clients() {
  return (
    <>
      <PageHead
        title="Clients"
        lead="Fortune 500 companies and small and mid-size businesses across India, Singapore, Africa, Europe and the U.S."
        crumbs={[['Clients']]}
      />
      <section className="wrap">
        <figure className="clients-board" data-tilt>
          <img src="/legacy/images/clients/clients_2.png" alt="Logos of Samkhya’s clients" />
        </figure>
      </section>
      <CTA />
    </>
  );
}

export function Careers() {
  return (
    <>
      <PageHead
        title="Careers"
        lead="We are always looking for SAP consultants, developers and trainers who like hard problems."
        crumbs={[['Careers']]}
      >
        <div className="hero-ctas">
          <a className="btn btn-green" href={company.careersForm} target="_blank" rel="noopener">
            Send us your profile
          </a>
        </div>
      </PageHead>
      <section className="wrap split">
        <figure className="frame" data-tilt>
          <img src="/legacy/images/blog.jpg" alt="" />
        </figure>
        <div className="prose">
          <h2 className="list-title">How to apply</h2>
          <p>Fill in the profile form with your experience and the SAP modules you work with. Our team reviews every profile and contacts you when a role fits.</p>
          <p>
            Questions about a role? Write to <a href={`mailto:${company.email}`}>{company.email}</a>.
          </p>
        </div>
      </section>
    </>
  );
}

export function Blog() {
  return (
    <>
      <PageHead title="Blog" lead="Articles are coming soon. Until then, these are our latest posts on LinkedIn." crumbs={[['Blog']]} />
      <section className="wrap posts">
        {linkedin.map(([t, href]) => (
          <a className="post" href={href} target="_blank" rel="noopener" key={href} data-tilt>
            <span className="post-src">LinkedIn post</span>
            <strong>{t}</strong>
            <Chev />
          </a>
        ))}
      </section>
      <CTA />
    </>
  );
}

export function Contact() {
  return (
    <>
      <PageHead title="Contact Samkhya" lead="Tell us about your project and we will get back to you." crumbs={[['Contact']]}>
        <div className="contact-quick">
          <a href={`mailto:${company.email}`}>{company.email}</a>
          <a href={company.phoneHref}>{company.phone}</a>
        </div>
      </PageHead>
      <section className="wrap contact">
        <div className="offices">
          {company.offices.map(o => (
            <address key={o.city} className="office" data-tilt>
              <Mark className="office-mark" />
              <strong>{o.city}</strong>
              {o.lines.map(l => (
                <span key={l}>{l}</span>
              ))}
            </address>
          ))}
        </div>
        <div className="form-box">
          <h2 className="list-title">Send us a message</h2>
          <iframe src={company.contactForm} title="Contact form" loading="lazy" />
        </div>
      </section>
      <section className="wrap map-box">
        <h2 className="list-title">Find us in Bengaluru</h2>
        <iframe src={company.map} title="Samkhya Technologies on Google Maps" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      </section>
    </>
  );
}

export function NotFound() {
  return (
    <>
      <PageHead title="Page not found" lead="This page has moved or never existed." crumbs={[['Not found']]}>
        <div className="hero-ctas">
          <a className="btn btn-green" href="/">
            Go to the home page
          </a>
        </div>
      </PageHead>
    </>
  );
}

export {Crumbs};
