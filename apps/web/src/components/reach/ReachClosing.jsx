import React from 'react';
import { Link } from 'react-router-dom';
import { Glitch, Roll } from '@/components/reach/ReachUI';
import { whatsappLink, trackWhatsappClick } from '@/lib/whatsapp';

const EMAIL = 'hola.limen@gmail.com';

// Tarjeta de cierre con el fondo glitch + footer del sitio (reemplaza al Footer en las páginas "Reach").
// Su animación de entrada (crece y se enfoca) la maneja el scroll de cada página.
const ReachClosing = ({ kicker, title, ctaLabel, waMessage, source }) => {
  const [copied, setCopied] = React.useState(false);
  const copy = () => {
    try {
      navigator.clipboard?.writeText(EMAIL);
    } catch {
      /* el portapapeles puede estar bloqueado */
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <section className="cr-ctawrap">
      <div className="cr-cta">
        <div className="cr-cta-img">
          <Glitch className="cr-glitch" opts={{ accent: true, intensity: 0.66, clearCenter: 0.9, clearWidth: 0.26 }} />
        </div>
        <span className="cr-cta-tint" />
        <div className="cr-cta-text">
          <p>{kicker}</p>
          <h2>{title}</h2>
          <a
            className="cr-btn cr-btn-lg"
            href={whatsappLink(waMessage)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsappClick(source)}
          >
            <Roll>{ctaLabel}</Roll>
          </a>
        </div>
        <footer className="cr-foot">
          <span>&copy; {new Date().getFullYear()} LIMEN · Asunción, Paraguay</span>
          <button type="button" onClick={copy} className="cr-mail">
            {copied ? 'Copiado al portapapeles' : EMAIL}
          </button>
          <span className="cr-flinks">
            <Link to="/contact">Contacto</Link>
            <Link to="/privacy-policy">Privacidad</Link>
            <Link to="/terms-of-service">Términos</Link>
            <a href="https://www.instagram.com/limen.mkt/" target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          </span>
        </footer>
      </div>
    </section>
  );
};

export default ReachClosing;
