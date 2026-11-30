import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { services } from '@/data/services';
import { whatsappLink, trackWhatsappClick } from '@/lib/whatsapp';
import ReachClosing from '@/components/reach/ReachClosing';
import ServiceArt, { SA_CSS } from '@/components/reach/ServiceArt';
import {
  REACH_CSS, Roll, Glitch, Odometer, pixelArt,
  clamp, seg, easeOut, mix, wordLevel, loopOffset, countAt, journeyFrame, featuredFrame,
} from '@/components/reach/ReachUI';

// Título en dos líneas para el diseño; el resto sale de services.js (el mismo contenido de cada página de servicio).
const SERVICES = services.map((s) => ({
  slug: s.slug,
  title: s.title.replace(/ (?=\S+$)/, '\n'),
  short: s.short,
  items: s.includes.map((i) => i.t),
}));

const CLIENTS = [
  { id: 'macstore', name: 'MacStore', logo: '/images/marcas/macstore.png' },
  { id: 'zuba', name: 'Zuba', logo: '/images/marcas/zuba.png' },
  { id: 'eleva', name: 'Eleva by Zuba', logo: '/images/marcas/eleva.png' },
];

const JOURNEY = [
  { tone: 'silver', plan: 'GROWTH', kicker: 'Consolidación inicial', title: 'LIMEN\nGROWTH', body: 'Para verte profesional y ordenar tu presencia digital. Inversión única: estrategia, diseño y producción.' },
  { tone: 'lime', plan: 'SCALE', kicker: 'Expansión estratégica', title: 'LIMEN\nSCALE', body: 'Marketing estratégico mensual: actuamos como partners de tu crecimiento. No solo estar activos: escalar.' },
  { tone: 'dark', plan: null, kicker: 'Diagnóstico', title: '¿No sabés por\ndónde empezar?', body: 'Te armamos un diagnóstico estratégico y definimos juntos el camino.' },
];

const STEPS = [
  { t: 'Diagnóstico y dirección', d: 'Analizamos posicionamiento, competencia y objetivos para definir una hoja de ruta clara.' },
  { t: 'Implementación integrada', d: 'Activamos las áreas necesarias bajo una misma dirección estratégica.' },
  { t: 'Optimización y escala', d: 'Medimos, ajustamos y crecemos según resultados reales.' },
];

const STATS = [
  { n: services.length, label: 'Servicios integrados', body: 'De la estrategia de marca a la pauta y la web, bajo una misma dirección.' },
  { n: 3, label: 'Pasos de método', body: 'Diagnóstico, implementación y optimización: siempre en ese orden.' },
  { n: 2, label: 'Formas de crecer', body: 'GROWTH para consolidar, SCALE para expandir. Elegís según tu momento.' },
];

const MANIFESTO = 'El desafío no es la falta de ideas, sino la falta de dirección. Somos una creative network que opera desde la estrategia, la claridad y el criterio.';
const LIME_WORDS = new Set(['dirección.', 'estrategia,', 'claridad', 'criterio.']);

const Icon = ({ kind }) => {
  const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.3, strokeLinecap: 'round', strokeLinejoin: 'round' };
  return (
    <svg className="cr-jicon" viewBox="0 0 24 24" aria-hidden="true">
      {kind === 'silver' && <path {...p} d="M4 20V10M10 20V4M16 20v-7M22 20H2" />}
      {kind === 'lime' && <path {...p} d="M3 17l6-6 4 4 8-8M15 7h6v6" />}
      {kind === 'dark' && (
        <g {...p}>
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.5-4.5" />
        </g>
      )}
    </svg>
  );
};

const ext = { target: '_blank', rel: 'noopener noreferrer' };

const Home = () => {
  const rootRef = React.useRef(null);
  const [work, setWork] = React.useState(0);
  const [counts, setCounts] = React.useState([0, 0, 0]);
  const [clock, setClock] = React.useState('');
  const words = React.useMemo(() => MANIFESTO.split(' '), []);
  // Arte pixelado generado por código (misma estética que el isotipo y el fondo glitch)
  const art = React.useMemo(
    () => ({
      dune: pixelArt(7, 180, 86, 0.025, 1),
      work: CLIENTS.map((_, i) => pixelArt(501 + i * 31, 116, 66, 0.05, 0.8)),
    }),
    []
  );

  React.useEffect(() => {
    const f = () => {
      try {
        setClock(new Date().toLocaleTimeString('es-PY', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Asuncion' }));
      } catch {
        setClock('');
      }
    };
    f();
    const t = window.setInterval(f, 15000);
    return () => window.clearInterval(t);
  }, []);

  // Coreografía de scroll: un requestAnimationFrame por scroll que escribe transformaciones directo en el DOM.
  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const $ = (s) => root.querySelector(s);
    const $$ = (s) => Array.from(root.querySelectorAll(s));
    const nav = $('.cr-nav'), hero = $('.cr-hero'), heroCopy = $('.cr-hero-copy');
    const manifesto = $('.cr-manifesto'), wordEls = $$('.cr-word');
    const journey = $('.cr-journey'), jtitle = $('.cr-jtitle'), panels = $$('.cr-panel'), fronts = $$('.cr-front'), flips = $$('.cr-flip');
    const feat = $('.cr-feat'), ftitle = $('.cr-ftitle'), fcar = $('.cr-fcar'), fsub = $('.cr-fsub');
    const contact = $('.cr-contact'), cta = $('.cr-cta'), ctaImg = $('.cr-cta-img'), ctaText = $('.cr-cta-text');
    let raf = 0;
    let last = '';
    const tick = () => {
      raf = 0;
      const vh = window.innerHeight;
      const vw = root.clientWidth;
      const rootTop = root.getBoundingClientRect().top;
      if (nav && hero) {
        const pill = -rootTop > hero.offsetHeight * 0.72;
        nav.classList.toggle('cr-pill', pill);
        nav.style.marginTop = pill ? '0px' : Math.min(0, rootTop) + 'px';
      }
      if (hero && heroCopy && !reduced) {
        const s = clamp(-rootTop / hero.offsetHeight);
        heroCopy.style.transform = 'translateY(' + s * 80 + 'px)';
        heroCopy.style.opacity = String(1 - s * 1.3);
      }
      if (manifesto) {
        const r = manifesto.getBoundingClientRect();
        const rev = reduced ? 1 : clamp((vh * 0.6 - r.top) / (r.height - vh * 0.3));
        wordEls.forEach((w, i) => (w.style.opacity = String(0.22 + 0.78 * wordLevel(i, wordEls.length, rev))));
      }
      if (journey) {
        const r = journey.getBoundingClientRect();
        const f = journeyFrame((vh * 0.35 - r.top) / (r.height - vh * 0.65), vw, vh, reduced);
        if (jtitle) jtitle.style.opacity = String(f.titleO);
        f.panels.forEach((q, i) => {
          const el = panels[i];
          if (!el) return;
          el.style.width = q.w + (q.cut < 0.02 ? 1 : 0) + 'px';
          el.style.height = q.h + 'px';
          el.style.transform = 'translate(' + (q.x - q.w / 2) + 'px,' + (q.y - q.h / 2) + 'px) rotate(' + q.rz + 'deg)';
          if (flips[i]) flips[i].style.transform = 'rotateY(' + q.ry + 'deg)';
          if (fronts[i]) {
            fronts[i].style.backgroundSize = f.F + 'px ' + f.H0 + 'px';
            fronts[i].style.backgroundPosition = q.bgX + 'px 50%';
            const rr = 10 * q.cut + 'px';
            fronts[i].style.borderRadius = i === 0 ? '10px ' + rr + ' ' + rr + ' 10px' : i === 2 ? rr + ' 10px 10px ' + rr : rr;
          }
        });
      }
      if (feat && ftitle && fcar) {
        const r = feat.getBoundingClientRect();
        const f = featuredFrame((vh * 0.35 - r.top) / (r.height - vh * 0.65), vw < 760 ? 1.15 : 2.1, reduced);
        ftitle.style.transform = 'translateY(' + f.lift * (vh * 0.5 - 130) + 'px) scale(' + f.scale + ')';
        fcar.style.transform = 'translateY(' + f.carY * vh * 0.6 + 'px)';
        fcar.style.opacity = String(f.carO);
        if (fsub) fsub.style.opacity = String(f.subO);
      }
      if (contact) {
        const r = contact.getBoundingClientRect();
        const p = reduced ? 1 : clamp((vh - r.top) / (vh * 0.9));
        const next = STATS.map((s) => countAt(s.n, p));
        const key = next.join(',') + (p > 0.35 ? 't' : '');
        if (key !== last) {
          last = key;
          setCounts(next);
          contact.classList.toggle('cr-in', p > 0.35);
        }
      }
      if (cta && ctaImg && ctaText) {
        const r = cta.getBoundingClientRect();
        const p = reduced ? 1 : easeOut(clamp((vh - r.top) / (vh * 0.85)));
        cta.style.transform = 'scale(' + mix(0.9, 1, p) + ')';
        cta.style.borderRadius = mix(40, 16, p) + 'px';
        ctaImg.style.transform = 'scale(' + mix(1.18, 1, p) + ')';
        ctaText.style.filter = 'blur(' + mix(14, 0, seg(p, 0.35, 1)) + 'px)';
        ctaText.style.opacity = String(mix(0, 1, seg(p, 0.3, 0.9)));
      }
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Navegación interna con scroll suave; el href real (/#id) queda para buscadores y para abrir en otra pestaña.
  const go = (id) => (e) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    window.history.replaceState(null, '', '/#' + id);
  };
  const nW = CLIENTS.length;

  return (
    <>
      <Helmet>
        <link rel="canonical" href="https://limenagencia.com/" />
        <title>LIMEN | Sistema estratégico para marcas en expansión</title>
        <meta name="description" content="LIMEN es un sistema estratégico que integra dirección, implementación y escalabilidad para marcas que buscan crecer con criterio." />
      </Helmet>

      <div ref={rootRef} className="cr-root">
        <style>{REACH_CSS + SA_CSS}</style>

        <div className="cr-navwrap">
          <nav className="cr-nav" aria-label="Principal">
            <Link className="cr-logo" to="/" aria-label="LIMEN, inicio" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <img src="/images/limen-wordmark.png" alt="LIMEN" width="640" height="181" />
            </Link>
            <div className="cr-links">
              <a href="/#services" onClick={go('services')}><Roll>Sistema</Roll></a>
              <a href="/#servicios" onClick={go('servicios')}><Roll>Servicios</Roll></a>
              <a href="/#metodo" onClick={go('metodo')}><Roll>Método</Roll></a>
              <a href="/#contacto" onClick={go('contacto')}><Roll>Contacto</Roll></a>
            </div>
            <a className="cr-btn" href={whatsappLink()} {...ext} onClick={() => trackWhatsappClick('nav_home')}>
              <Roll>Agendá tu diagnóstico</Roll>
            </a>
          </nav>
        </div>

        {/* Hero: fondo glitch de LIMEN */}
        <section className="cr-hero" style={{ height: '100svh' }}>
          <div className="cr-hero-card">
            <Glitch className="cr-glitch" opts={{ accent: true, intensity: 0.7, clearCenter: 0.85, clearWidth: 0.24 }} />
            <span className="cr-hero-shade" />
            <div className="cr-hero-copy">
              <span className="cr-kicker cr-in-word" style={{ animationDelay: '0.2s' }}>Creatividad con propósito</span>
              <h1>
                {['Sistema y estrategia para', 'Marcas en Expansión'].map((line, l) => (
                  <span key={line} className={'cr-line' + (l ? ' cr-lime lm-glitch' : '')} data-text={l ? line : undefined}>
                    {line.split(' ').map((w, i) => (
                      <span key={w + i} className="cr-in-word" style={{ animationDelay: 0.35 + (l * 4 + i) * 0.07 + 's' }}>
                        {w}{' '}
                      </span>
                    ))}
                  </span>
                ))}
              </h1>
              <p className="cr-in-word" style={{ animationDelay: '1.05s' }}>
                Estrategia, creatividad y performance para escalar con <span className="cr-lime">dirección.</span>
              </p>
              <div className="cr-hero-ctas cr-in-word" style={{ animationDelay: '1.2s' }}>
                <a className="cr-btn cr-btn-lg" href={whatsappLink()} {...ext} onClick={() => trackWhatsappClick('hero_home')}>
                  <Roll>Agendá tu diagnóstico estratégico →</Roll>
                </a>
                <a className="cr-btn cr-btn-ghost cr-btn-lg" href="/#servicios" onClick={go('servicios')}>
                  <Roll>Ver servicios</Roll>
                </a>
              </div>
            </div>
            <div className="cr-hero-foot">
              <span>{clock ? clock + ' · Asunción' : ' '}</span>
              <span className="cr-explore" aria-hidden="true">
                <span>Scroll para explorar</span>
                <span>Scroll para explorar</span>
              </span>
              <span>ASU, PY</span>
            </div>
          </div>
        </section>

        {/* Manifiesto (quiénes somos) */}
        <section className="cr-manifesto cr-dots" id="about">
          <div className="cr-mstage">
            <p className="cr-mtext" aria-label={MANIFESTO}>
              {words.map((w, i) => (
                <span key={w + i} className={'cr-word' + (LIME_WORDS.has(w) ? ' cr-lime' : '')} aria-hidden="true">
                  {w}{' '}
                </span>
              ))}
            </p>
            <div className="cr-trust">
              <div className="cr-badge">
                <span className="cr-badge-bars" aria-hidden="true" />
                <span>Marcas que<br />confían en LIMEN</span>
              </div>
              <div className="cr-marquee">
                <div className="cr-mtrack">
                  {[0, 1].map((k) => (
                    <div key={k} className="cr-mset" aria-hidden={k === 1}>
                      {[0, 1, 2, 0, 1, 2].map((c, i) => (
                        <img key={i} className="cr-mlogo" src={CLIENTS[c].logo} alt={k || i > 2 ? '' : CLIENTS[c].name} loading="lazy" />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sistema LIMEN: el bloque de pixeles se corta y se da vuelta en los dos planes + diagnóstico */}
        <section className="cr-journey cr-dots" id="services">
          <div className="cr-jstage">
            <h2 className="cr-h2 cr-jtitle">¿En qué <em>momento</em> está tu marca?</h2>
            <div className="cr-jcards">
              {JOURNEY.map((c) => (
                <div key={c.tone} className="cr-panel">
                  <div className="cr-flip">
                    <div className="cr-face cr-front" style={{ backgroundImage: 'url(' + art.dune + ')' }} />
                    <div className={'cr-face cr-back cr-tone-' + c.tone}>
                      <div className="cr-back-in">
                        <div className="cr-back-top">
                          <Icon kind={c.tone} />
                          <span>{c.kicker}</span>
                        </div>
                        <h3>{c.title}</h3>
                        <p>{c.body}</p>
                        <a
                          className="cr-back-link"
                          href={whatsappLink(c.plan ? `Hola LIMEN, me interesa LIMEN ${c.plan} para mi marca.` : undefined)}
                          {...ext}
                          onClick={() => trackWhatsappClick(c.plan ? `plan_${c.plan.toLowerCase()}` : 'plan_diagnostico')}
                        >
                          {c.plan ? `Quiero ${c.plan}` : 'Agendar diagnóstico'} →
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Servicios */}
        <section className="cr-services" id="servicios">
          <header className="cr-head">
            <span className="cr-eyebrow">Implementaciones estratégicas</span>
            <h2 className="cr-h2 cr-h2-lg">Nuestros <em>servicios</em></h2>
            <p>Activamos solo lo que tu marca necesita, bajo una misma dirección.</p>
          </header>
          <div className="cr-rows">
            {SERVICES.map((s, i) => (
              <Link key={s.slug} className="cr-row" to={`/servicios/${s.slug}`}>
                <div className="cr-row-title">
                  <span>({String(i + 1).padStart(2, '0')})</span>
                  <h3>{s.title}</h3>
                  <p>{s.short}</p>
                </div>
                <ul>
                  {s.items.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <div className="cr-row-img">
                  <ServiceArt slug={s.slug} />
                  <span className="cr-row-go">Ver servicio →</span>
                </div>
              </Link>
            ))}
          </div>
          <a className="cr-btn cr-vision" href={whatsappLink()} {...ext} onClick={() => trackWhatsappClick('servicios_diagnostico')}>
            <Roll>Conversemos sobre tu marca</Roll>
          </a>
        </section>

        {/* Marcas */}
        <section className="cr-feat">
          <div className="cr-fstage">
            <div className="cr-fhead">
              <h2 className="cr-ftitle"><em>Marcas</em> en expansión</h2>
              <p className="cr-fsub">Algunas de las marcas con las que trabajamos</p>
            </div>
            <div className="cr-fcar">
              <div className="cr-ftrack">
                {CLIENTS.map((w, i) => {
                  const d = loopOffset(i, work, nW);
                  return (
                    <article
                      key={w.id}
                      className="cr-work"
                      data-d={Math.abs(d) > 1 ? 'far' : d === 0 ? 'c' : 's'}
                      style={{ '--d': d }}
                      onClick={() => d !== 0 && setWork((((work + d) % nW) + nW) % nW)}
                    >
                      <div className="cr-work-img">
                        <img className="cr-work-art" src={art.work[i]} alt="" />
                        <img className="cr-work-logo" src={w.logo} alt={w.name} loading="lazy" />
                      </div>
                      <h3>{w.name}</h3>
                      <div className="cr-tags"><span>Caso de estudio · próximamente</span></div>
                    </article>
                  );
                })}
                <button type="button" className="cr-arrow cr-prev" aria-label="Marca anterior" onClick={() => setWork((work - 1 + nW) % nW)}>←</button>
                <button type="button" className="cr-arrow cr-next" aria-label="Marca siguiente" onClick={() => setWork((work + 1) % nW)}>→</button>
              </div>
            </div>
          </div>
        </section>

        {/* Método */}
        <section className="cr-wall" id="metodo">
          <header className="cr-head">
            <span className="cr-eyebrow">Método</span>
            <h2 className="cr-h2 cr-h2-lg">Estrategia con <em>criterio</em></h2>
            <p>Del diagnóstico a la implementación.</p>
          </header>
          <ol className="cr-steps">
            {STEPS.map((s, i) => (
              <li key={s.t} className={'cr-step' + (i === 0 ? ' cr-step-on' : '')}>
                <span className="cr-step-n">{String(i + 1).padStart(2, '0')}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Contacto */}
        <section className="cr-contact" id="contacto">
          <header className="cr-head">
            <h2 className="cr-h2 cr-h2-lg"><em>Hablemos</em></h2>
            <p>Contanos en qué momento está tu marca.</p>
          </header>
          <div className="cr-cgrid">
            <div className="cr-people">
              <div className="cr-person">
                <span className="cr-avatar"><img src="/images/limen-wordmark.png" alt="" /></span>
                <h3>Creative<br />network</h3>
                <p>Estrategia, creatividad y performance</p>
                <div className="cr-plinks">
                  <a href="mailto:hola.limen@gmail.com">✉ Email</a>
                  <Link to="/contact">→ Contacto</Link>
                </div>
              </div>
              <div className="cr-person">
                <span className="cr-avatar cr-avatar-k">L.</span>
                <h3>Agendá tu<br />diagnóstico</h3>
                <p>Respondemos por WhatsApp</p>
                <div className="cr-plinks">
                  <a href={whatsappLink()} {...ext} onClick={() => trackWhatsappClick('contacto_home')}>✆ WhatsApp</a>
                  <a href="https://www.instagram.com/limen.mkt/" {...ext}>◎ Instagram</a>
                </div>
              </div>
            </div>
            <div className="cr-stats">
              {STATS.map((s, i) => (
                <div key={s.label} className="cr-stat">
                  <span className="cr-num"><Odometer value={counts[i]} digits={2} /></span>
                  <div>
                    <h3>{s.label}</h3>
                    <p>{s.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ReachClosing
          kicker="El próximo nivel no es casualidad."
          title={<>Es estrategia implementada con <em>método</em>.</>}
          ctaLabel="Conversemos sobre tu marca →"
          source="cta_home"
        />
      </div>
    </>
  );
};

export default Home;
