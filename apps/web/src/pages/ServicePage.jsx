import React from 'react';
import { Helmet } from 'react-helmet';
import { Link, useParams } from 'react-router-dom';
import { services, getServiceBySlug } from '@/data/services';
import { serviceWhatsappLink, trackWhatsappClick } from '@/lib/whatsapp';
import ReachClosing from '@/components/reach/ReachClosing';
import { REACH_CSS, Roll, Glitch, pixelArt, clamp } from '@/components/reach/ReachUI';
import NotFound from '@/pages/NotFound';

const ext = { target: '_blank', rel: 'noopener noreferrer' };

const ServicePage = () => {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);
  if (!service) return <NotFound />;
  return <ServiceView key={service.slug} service={service} />;
};

const ServiceView = ({ service }) => {
  const rootRef = React.useRef(null);
  const [openFaq, setOpenFaq] = React.useState(0);
  const index = services.indexOf(service);
  const number = String(index + 1).padStart(2, '0');
  const waHref = serviceWhatsappLink(service.title);
  const onWhatsapp = (where) => () => trackWhatsappClick(`servicio_${service.slug}${where ? '_' + where : ''}`);
  const others = services.filter((s) => s.slug !== service.slug);
  const url = `https://limenagencia.com/servicios/${service.slug}`;
  const art = React.useMemo(() => service.includes.map((_, i) => pixelArt(900 + index * 50 + i * 7, 72, 40, 0.08)), [index, service]);

  // Datos estructurados: el servicio, sus preguntas frecuentes y la ruta de navegación.
  // Ayudan a Google y a los buscadores con IA a entender y citar la página.
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#servicio`,
        name: service.title,
        serviceType: service.title,
        description: `${service.headline} ${service.ideal}`,
        url,
        provider: { '@id': 'https://limenagencia.com/#organizacion' },
        areaServed: { '@type': 'Country', name: 'Paraguay' },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `Qué incluye ${service.title}`,
          itemListElement: service.includes.map((item) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: item.t, description: item.d },
          })),
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#preguntas`,
        mainEntity: service.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://limenagencia.com/' },
          { '@type': 'ListItem', position: 2, name: 'Servicios', item: 'https://limenagencia.com/#servicios' },
          { '@type': 'ListItem', position: 3, name: service.title, item: url },
        ],
      },
    ],
  };

  // Scroll: nav que pasa a "pastilla", problemas que se encienden uno por uno y tarjeta de cierre que crece.
  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const nav = root.querySelector('.cr-nav');
    const hero = root.querySelector('.cr-hero');
    const heroCopy = root.querySelector('.sp-hero-copy');
    const probs = root.querySelector('.sp-probs');
    const lines = Array.from(root.querySelectorAll('.sp-prob'));
    const cta = root.querySelector('.cr-cta');
    const ctaImg = root.querySelector('.cr-cta-img');
    const ctaText = root.querySelector('.cr-cta-text');
    let raf = 0;
    const tick = () => {
      raf = 0;
      const vh = window.innerHeight;
      const top = root.getBoundingClientRect().top;
      if (nav && hero) {
        const pill = -top > hero.offsetHeight * 0.6;
        nav.classList.toggle('cr-pill', pill);
        nav.style.marginTop = pill ? '0px' : Math.min(0, top) + 'px';
      }
      if (heroCopy && hero && !reduced) {
        const s = clamp(-top / hero.offsetHeight);
        heroCopy.style.transform = 'translateY(' + s * 70 + 'px)';
        heroCopy.style.opacity = String(1 - s * 1.2);
      }
      if (probs) {
        const r = probs.getBoundingClientRect();
        const p = reduced ? 1 : clamp((vh * 0.65 - r.top) / (r.height - vh * 0.35));
        lines.forEach((l, i) => {
          const lit = clamp(p * (lines.length + 0.6) - i);
          l.style.opacity = String(0.16 + 0.84 * lit);
          l.style.transform = 'translateX(' + (1 - lit) * 24 + 'px)';
          l.classList.toggle('sp-on', lit > 0.6);
        });
      }
      if (cta && ctaText) {
        const r = cta.getBoundingClientRect();
        const p = reduced ? 1 : 1 - Math.pow(1 - clamp((vh - r.top) / (vh * 0.85)), 3);
        cta.style.transform = 'scale(' + (0.9 + 0.1 * p) + ')';
        cta.style.borderRadius = 40 - 24 * p + 'px';
        if (ctaImg) ctaImg.style.transform = 'scale(' + (1.18 - 0.18 * p) + ')';
        ctaText.style.filter = 'blur(' + 14 * (1 - clamp((p - 0.35) / 0.65)) + 'px)';
        ctaText.style.opacity = String(clamp((p - 0.3) / 0.6));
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

  const toIncluye = (e) => {
    e.preventDefault();
    document.getElementById('incluye')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Helmet>
        <link rel="canonical" href={url} />
        <title>{`${service.title} | LIMEN`}</title>
        <meta name="description" content={`${service.headline} ${service.ideal}`} />
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Helmet>

      <div ref={rootRef} className="cr-root">
        <style>{REACH_CSS}</style>

        <div className="cr-navwrap">
          <nav className="cr-nav" aria-label="Principal">
            <Link className="cr-logo" to="/" aria-label="LIMEN, inicio">
              <img src="/images/limen-wordmark.png" alt="LIMEN" width="640" height="181" />
            </Link>
            <div className="cr-links">
              <Link to="/#servicios"><Roll>← Todos los servicios</Roll></Link>
            </div>
            <a className="cr-btn" href={waHref} {...ext} onClick={onWhatsapp('nav')}>
              <Roll>Consultar por WhatsApp</Roll>
            </a>
          </nav>
        </div>

        {/* Hero */}
        <section className="cr-hero sp-hero">
          <div className="cr-hero-card">
            <Glitch className="cr-glitch" opts={{ accent: true, intensity: 0.62, clearCenter: 0.9, clearWidth: 0.3 }} />
            <span className="cr-hero-shade sp-shade" />
            <div className="sp-hero-copy">
              <nav className="sp-crumb cr-in-word" aria-label="Ruta" style={{ animationDelay: '.15s' }}>
                <Link to="/#servicios">Servicios</Link>
                <span>/</span>
                <span>{service.title}</span>
              </nav>
              <span className="cr-eyebrow cr-in-word" style={{ animationDelay: '.25s' }}>
                Implementación estratégica · {number}
              </span>
              <h1 className="lm-glitch" data-text={service.title}>
                {service.title.split(' ').map((w, i) => (
                  <span key={w + i} className="cr-in-word" style={{ animationDelay: 0.35 + i * 0.08 + 's' }}>
                    {w}{' '}
                  </span>
                ))}
              </h1>
              <p className="sp-headline cr-in-word" style={{ animationDelay: '.7s' }}>{service.headline}</p>
              <div className="cr-hero-ctas sp-ctas cr-in-word" style={{ animationDelay: '.85s' }}>
                <a className="cr-btn cr-btn-lg" href={waHref} {...ext} onClick={onWhatsapp('hero')}>
                  <Roll>Consultar por WhatsApp →</Roll>
                </a>
                <a className="cr-btn cr-btn-ghost cr-btn-lg" href="#incluye" onClick={toIncluye}>
                  <Roll>Qué incluye</Roll>
                </a>
              </div>
            </div>
            <div className="sp-hero-foot">
              <div>
                <span className="sp-label">Ideal para</span>
                <p>{service.ideal}</p>
              </div>
              <div className="sp-tags">
                {service.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ¿Te pasa esto? */}
        <section className="sp-probs cr-dots">
          <div className="sp-pstage">
            <h2 className="cr-eyebrow">¿Te pasa esto?</h2>
            <ol className="sp-plist">
              {service.problems.map((p, i) => (
                <li key={p} className="sp-prob">
                  <span className="sp-pn">{String(i + 1).padStart(2, '0')}</span>
                  <span className="sp-ptext">{p}</span>
                </li>
              ))}
            </ol>
            <p className="sp-pfoot">
              Si te identificaste con alguna, <em>{service.title}</em> es para vos.
            </p>
          </div>
        </section>

        {/* Qué incluye */}
        <section className="cr-services sp-includes" id="incluye">
          <header className="cr-head">
            <span className="cr-eyebrow">Qué incluye</span>
            <h2 className="cr-h2 cr-h2-lg">Todo lo que <em>necesitás</em></h2>
          </header>
          <div className="cr-rows">
            {service.includes.map((it, i) => (
              <article key={it.t} className="cr-row sp-row">
                <div className="cr-row-title">
                  <span>({String(i + 1).padStart(2, '0')})</span>
                  <h3>{it.t}</h3>
                </div>
                <p className="sp-rdesc">{it.d}</p>
                <div className="cr-row-img sp-rimg">
                  <img src={art[i]} alt="" />
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Paso a paso */}
        <section className="cr-wall">
          <header className="cr-head">
            <span className="cr-eyebrow">Cómo trabajamos</span>
            <h2 className="cr-h2 cr-h2-lg">Paso a <em>paso</em></h2>
          </header>
          <ol className="cr-steps sp-steps">
            {service.steps.map((s, i) => (
              <li key={s.t} className={'cr-step' + (i === 0 ? ' cr-step-on' : '')}>
                <span className="cr-step-n">{String(i + 1).padStart(2, '0')}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Preguntas frecuentes */}
        <section className="sp-faq">
          <div className="sp-faq-grid">
            <div>
              <span className="cr-eyebrow">Preguntas frecuentes</span>
              <h2 className="cr-h2 sp-faq-title">Lo que suelen <em>preguntarnos</em></h2>
            </div>
            <div>
              {service.faqs.map((f, i) => {
                const open = openFaq === i;
                return (
                  <div key={f.q} className={'sp-qa' + (open ? ' sp-open' : '')}>
                    <button type="button" aria-expanded={open} onClick={() => setOpenFaq(open ? null : i)}>
                      <span>{f.q}</span>
                      <i aria-hidden="true">+</i>
                    </button>
                    <div className="sp-a">
                      <div>
                        <p>{f.a}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Otros servicios */}
        <section className="sp-others">
          <span className="cr-eyebrow">Otros servicios</span>
          <div className="sp-olist">
            {others.map((s) => (
              <Link key={s.slug} to={`/servicios/${s.slug}`}>
                <Roll>{s.title} →</Roll>
              </Link>
            ))}
          </div>
        </section>

        <ReachClosing
          kicker="Contanos qué necesitás y armamos el camino juntos."
          title={<>Hablemos de <em>tu marca</em></>}
          ctaLabel="Escribinos por WhatsApp →"
          waMessage={`Hola LIMEN, me interesa el servicio de ${service.title}.`}
          source={`servicio_${service.slug}_cta`}
        />
      </div>
    </>
  );
};

export default ServicePage;
