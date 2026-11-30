/*
 * Piezas compartidas del diseño "Reach" de LIMEN (home y páginas de servicio).
 * Estructura y coreografía de scroll adaptadas de "Crimson Reach Template" de Kedhareswer Naidu
 * (licencia MIT, ver CRIMSON-REACH-LICENSE.txt). Paleta, tipografía, contenido y fondo glitch: LIMEN.
 */
import * as React from "react"
import { startGlitchBackground } from "@/lib/glitchBackground"

// #region motion (del template)
export const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v)
export const seg = (p, a, b) => clamp((p - a) / (b - a))
export const easeOut = (t) => 1 - Math.pow(1 - t, 3)
export const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
export const mix = (a, b, t) => a + (b - a) * t
export const wordLevel = (i, n, r) => clamp(r * (n + 4) - i, 0, 1)
export const loopOffset = (i, active, n) => {
  let d = (((i - active) % n) + n) % n
  if (d > n / 2) d -= n
  return d
}
export const countAt = (target, p) => Math.round(target * easeOut(clamp(p)))

export function journeyFrame(p, w, h, reduced = false) {
  const phone = w < 760
  const F = phone ? w * 0.92 : Math.min(1100, w * 0.78)
  const H0 = phone ? Math.min(h * 0.36, F * 0.62) : Math.min(520, h * 0.6)
  const Hs = phone ? H0 : Math.min(464, h * 0.53)
  const g = phone ? 8 : 36
  const cw = phone ? Math.min(w * 0.46, 210) : (F - 2 * g) / 3
  const ch = phone ? cw * 1.41 : Hs
  const fan = phone ? w * 0.27 : cw * 0.98
  const split = reduced ? 1 : easeInOut(seg(p, 0.06, 0.22))
  const tilt = reduced ? 1 : easeInOut(seg(p, 0.5, 0.66))
  const panels = [0, 1, 2].map((i) => {
    const flip = reduced ? 1 : easeInOut(seg(p, 0.24 + i * 0.04, 0.46 + i * 0.04))
    const gap = g * split
    const pw = (F - 2 * gap) / 3
    const pwF = mix(pw, cw, flip)
    const phF = mix(mix(H0, Hs, split), ch, flip)
    const x0 = (i - 1) * (pw + gap)
    const x = mix(x0, (i - 1) * fan, flip) * (1 + 0.04 * tilt)
    const rz = [-12, 0, 8][i] * tilt
    const y = [26, 0, 12][i] * tilt * (phone ? 0.6 : 1)
    return { x, y, w: pwF, h: phF, ry: 180 * flip, rz, cut: split, bgX: -(i * (F / 3) + (F / 3 - pwF) / 2) }
  })
  return { F, H0, panels, titleO: reduced ? 1 : mix(0.3, 1, seg(p, 0, 0.14)) }
}

export function featuredFrame(p, big, reduced = false) {
  const t = reduced ? 1 : easeInOut(seg(p, 0.1, 0.5))
  const c = reduced ? 1 : easeOut(seg(p, 0.3, 0.68))
  return { scale: mix(big, 1, t), lift: 1 - t, carY: 1 - c, carO: c, subO: reduced ? 1 : seg(p, 0.5, 0.68) }
}
// #endregion

// #region arte pixelado LIMEN (reemplaza las fotos del template)
export function rng(seed) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
// Barras verticales que "chorrean" en grises, con bloques lima: la misma estética del isotipo y del fondo glitch.
export function pixelArt(seed, cols, rows, lime = 0.06, density = 1) {
  const c = document.createElement("canvas")
  c.width = cols
  c.height = rows
  const x = c.getContext("2d")
  const r = rng(seed)
  x.fillStyle = "#0C0D0D"
  x.fillRect(0, 0, cols, rows)
  let col = 0
  while (col < cols) {
    const w = 1 + Math.floor(Math.pow(r(), 1.6) * 6)
    const pos = (col + w / 2) / cols
    const env = density * (0.35 + 0.65 * Math.exp(-Math.pow((pos - 0.5) / 0.38, 2)))
    const amp = r() < 0.2 ? 0 : env * (0.3 + 0.7 * r())
    const top = Math.floor(rows * r() * 0.45)
    const len = Math.floor(rows * (0.3 + 0.7 * r()))
    for (let i = 0; i < w && col < cols; i++, col++) {
      for (let y = top; y < Math.min(rows, top + len); y++) {
        const t = (y - top) / len
        const v = amp * (1 - t * 0.75) * (0.55 + 0.45 * r())
        if (v < 0.05) continue
        if (r() < lime * amp) x.fillStyle = "#DBFE01"
        else {
          const g = Math.round(14 + v * 190)
          x.fillStyle = "rgb(" + g + "," + g + "," + (g + 1) + ")"
        }
        x.fillRect(col, y, 1, 1)
      }
    }
  }
  // cortes horizontales tipo glitch
  for (let k = 0; k < 3 + Math.floor(r() * 4); k++) {
    const y = Math.floor(r() * rows)
    const sx = Math.floor(r() * cols * 0.5)
    const w = Math.floor(cols * (0.1 + r() * 0.4))
    x.fillStyle = r() < 0.5 ? "#DBFE01" : "rgba(249,249,249,.55)"
    x.fillRect(sx, y, w, 1)
  }
  return c.toDataURL()
}
// #endregion

export function Roll({ children }) {
  return (
    <span className="cr-roll">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  )
}

export function Glitch({ opts, className }) {
  const ref = React.useRef(null)
  React.useEffect(() => (ref.current ? startGlitchBackground(ref.current, opts) : undefined), [])
  return <canvas ref={ref} aria-hidden="true" className={className} />
}

export function Odometer({ value, digits }) {
  const s = String(value).padStart(digits, "0")
  return (
    <span className="cr-odo" aria-label={String(value)}>
      {s.split("").map((d, i) => (
        <span key={i} className="cr-odo-col" aria-hidden="true">
          <span style={{ transform: "translateY(" + -Number(d) * 10 + "%)" }}>
            {"0123456789".split("").map((k) => (
              <span key={k}>{k}</span>
            ))}
          </span>
        </span>
      ))}
    </span>
  )
}


export const SANS = "'Holand Century',ui-sans-serif,system-ui,sans-serif"
export const EASE = "cubic-bezier(.22,1,.36,1)"

// Estilos base (home) + página de servicio. Se inyectan con <style> para que el HTML prerenderizado ya venga con estilo.
export const REACH_CSS =
    ".cr-root{--bg:#0C0D0D;--ink:#f9f9f9;--mute:rgba(249,249,249,.58);--line:rgba(255,255,255,.09);--lime:#DBFE01;--glow:0 0 14px rgba(255,255,255,.35);position:relative;width:100%;background:var(--bg);color:var(--ink);font-family:" + SANS + ";overflow-x:clip;-webkit-font-smoothing:antialiased;animation:cr-fade .9s ease-out both}" +
  "html,body{margin:0;background:#0C0D0D}" +
  ".cr-root *{box-sizing:border-box}" +
  ".cr-root img{max-width:none;display:block}" +
  ".cr-root :where(a,button){color:inherit;font:inherit;text-decoration:none;background:none;border:0;padding:0;cursor:pointer}" +
  ".cr-root :where(h1,h2,h3,p,ul,ol,figure,blockquote){margin:0;padding:0}" +
  ".cr-root em{font-style:normal;color:var(--lime)}" +
  ".cr-lime{color:var(--lime)}" +
  ".cr-dots{background-image:radial-gradient(rgba(255,255,255,.07) 1px,transparent 1.2px);background-size:22px 22px}" +
  ".cr-roll{display:inline-grid;overflow:hidden;line-height:1.2;vertical-align:top}" +
  ".cr-roll>span{grid-area:1/1;transition:transform .5s " + EASE + "}" +
  ".cr-roll>span+span{transform:translateY(105%)}" +
  ".cr-eyebrow{display:block;margin-bottom:18px;font-size:12px;letter-spacing:.22em;text-transform:uppercase;color:var(--lime)}" +
  // nav
  ".cr-navwrap{position:sticky;top:0;height:0;z-index:40}" +
  ".cr-nav{position:absolute;left:50%;top:32px;transform:translateX(-50%);width:calc(100% - 64px);height:70px;display:flex;align-items:center;justify-content:space-between;padding:0 22px 0 32px;border-radius:16px 16px 0 0;background:linear-gradient(rgba(0,0,0,.55),rgba(0,0,0,0));border:1px solid transparent;transition:width .7s " + EASE + ",height .7s " + EASE + ",top .7s " + EASE + ",background .5s,border-color .5s,border-radius .7s,box-shadow .5s,padding .7s " + EASE + "}" +
  ".cr-nav.cr-pill{top:16px;width:min(820px,calc(100% - 32px));height:54px;padding:0 9px 0 20px;border-radius:12px;background:rgba(20,21,21,.86);border-color:rgba(255,255,255,.1);box-shadow:0 10px 30px rgba(0,0,0,.45);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}" +
  ".cr-logo img{height:26px;width:auto;transition:height .5s " + EASE + "}" +
  ".cr-nav.cr-pill .cr-logo img{height:21px}" +
  ".cr-links{position:absolute;left:50%;transform:translateX(-50%);display:flex;gap:30px;font-size:14px;letter-spacing:.02em}" +
  ".cr-links a{opacity:.82;transition:opacity .3s}" +
  ".cr-btn{display:inline-flex;align-items:center;height:36px;padding:0 15px;border-radius:999px;background:var(--lime);color:#0C0D0D;font-size:13px;font-weight:600;box-shadow:0 2px 14px rgba(219,254,1,.18);transition:transform .3s " + EASE + ",background .3s,box-shadow .3s}" +
  ".cr-btn-lg{height:52px;padding:0 26px;font-size:16px}" +
  ".cr-btn-ghost{background:transparent;color:var(--ink);border:1px solid rgba(255,255,255,.28);box-shadow:none}" +
  // hero
  ".cr-hero{position:relative;padding:32px;min-height:600px}" +
  ".cr-hero-card{position:relative;height:100%;border-radius:16px;overflow:hidden;background:#0C0D0D;border:1px solid rgba(255,255,255,.06)}" +
  ".cr-glitch{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none}" +
  ".cr-hero-shade{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse 48% 52% at 50% 50%,rgba(12,13,13,.88),rgba(12,13,13,.5) 50%,rgba(12,13,13,0) 100%)}" +
  ".cr-hero-copy{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 24px;will-change:transform,opacity}" +
  ".cr-kicker{margin-bottom:26px;padding:8px 16px;border-radius:999px;border:1px solid rgba(219,254,1,.25);background:rgba(219,254,1,.08);color:var(--lime);font-size:12.5px;letter-spacing:.16em;text-transform:uppercase}" +
  ".cr-hero h1{font-weight:600;font-size:clamp(36px,5vw,76px);line-height:1.02;letter-spacing:-.02em;text-transform:uppercase;color:#fff}" +
  ".cr-line{display:block}" +
  ".cr-hero-copy p{margin-top:22px;max-width:640px;font-size:clamp(17px,1.5vw,22px);color:rgba(249,249,249,.82)}" +
  ".cr-hero-ctas{display:flex;gap:12px;flex-wrap:wrap;justify-content:center;margin-top:36px}" +
  ".cr-in-word{display:inline-block;white-space:pre;animation:cr-word 1.1s " + EASE + " both}" +
  ".cr-hero-copy p.cr-in-word{white-space:normal}" +
  ".cr-hero-ctas.cr-in-word{display:flex;white-space:normal}" +
  ".cr-hero-foot{position:absolute;left:28px;right:28px;bottom:22px;display:flex;justify-content:space-between;align-items:center;font-size:12.8px;color:rgba(249,249,249,.55);letter-spacing:.04em}" +
  ".cr-explore{display:grid;overflow:hidden;height:1.2em;font-size:13.5px}" +
  ".cr-explore>span{grid-area:1/1;animation:cr-explore 3.2s " + EASE + " infinite}" +
  ".cr-explore>span+span{animation-name:cr-explore2}" +
  // glitch de texto (RGB split en lima / blanco)
  ".lm-glitch{position:relative}" +
  ".lm-glitch:before,.lm-glitch:after{content:attr(data-text);position:absolute;inset:0;pointer-events:none;opacity:0}" +
  ".lm-glitch:before{color:#fff;animation:lm-g1 5.5s steps(1) 2s infinite}" +
  ".lm-glitch:after{color:#7fa000;animation:lm-g2 5.5s steps(1) 2s infinite}" +
  // manifesto
  ".cr-manifesto{position:relative;height:170vh}" +
  ".cr-mstage{position:sticky;top:0;height:100vh;display:flex;flex-direction:column;padding:clamp(100px,14vh,130px) 24px 56px}" +
  ".cr-mtext{max-width:1080px;margin:auto;text-align:center;font-size:clamp(28px,3.8vw,56px);line-height:1.12;letter-spacing:-.02em;color:var(--ink)}" +
  ".cr-word{opacity:.22;transition:opacity .25s linear}" +
  ".cr-trust{display:flex;align-items:center;gap:32px;max-width:1300px;width:100%;margin:0 auto}" +
  ".cr-badge{flex:none;display:flex;align-items:center;gap:12px;font-size:12px;line-height:1.3;letter-spacing:.04em;text-transform:uppercase;color:var(--mute)}" +
  ".cr-badge-bars{width:22px;height:26px;background:repeating-linear-gradient(90deg,var(--lime) 0 3px,transparent 3px 6px);-webkit-mask:linear-gradient(#000 40%,transparent);mask:linear-gradient(#000 40%,transparent)}" +
  ".cr-marquee{flex:1;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}" +
  ".cr-mtrack{display:flex;width:max-content;animation:cr-marq 30s linear infinite}" +
  ".cr-mset{display:flex;align-items:center;gap:80px;padding-right:80px}" +
  ".cr-mlogo{width:150px;height:40px;object-fit:contain;opacity:.75}" +
  // journey
  ".cr-journey{position:relative;height:230vh}" +
  ".cr-jstage{position:sticky;top:0;height:100vh;overflow:hidden;perspective:1600px}" +
  ".cr-h2{font-weight:600;letter-spacing:-.02em;line-height:1.02;color:var(--ink);text-align:center;text-transform:uppercase}" +
  ".cr-jtitle{position:absolute;left:0;right:0;top:clamp(84px,12vh,112px);font-size:clamp(28px,3vw,46px);padding:0 20px}" +
  ".cr-jcards{position:absolute;left:50%;top:56%;width:0;height:0;transform-style:preserve-3d}" +
  ".cr-panel{position:absolute;left:0;top:0;transform-style:preserve-3d;will-change:transform}" +
  ".cr-flip{position:relative;width:100%;height:100%;transform-style:preserve-3d}" +
  ".cr-face{position:absolute;inset:0;border-radius:10px;-webkit-backface-visibility:hidden;backface-visibility:hidden;overflow:hidden}" +
  ".cr-front{background-repeat:no-repeat;background-color:#0C0D0D;image-rendering:pixelated;border:1px solid rgba(255,255,255,.06)}" +
  ".cr-back{transform:rotateY(180deg);container-type:inline-size;box-shadow:0 30px 60px rgba(0,0,0,.55)}" +
  ".cr-back-in{position:absolute;inset:0;padding:9cqw 9cqw 9cqw;display:flex;flex-direction:column}" +
  ".cr-back-top{display:flex;align-items:center;gap:3cqw;font-size:max(10px,3.6cqw);letter-spacing:.14em;text-transform:uppercase;opacity:.75}" +
  ".cr-jicon{flex:none;width:8cqw;height:8cqw}" +
  ".cr-back-in h3{font-size:10cqw;line-height:1.02;font-weight:700;letter-spacing:-.02em;white-space:pre-line;margin-top:auto;margin-bottom:5cqw}" +
  ".cr-back-in p{font-size:max(11px,4.3cqw);line-height:1.35;opacity:.82}" +
  ".cr-back-link{margin-top:7cqw;font-size:max(11px,4.3cqw);font-weight:600}" +
  ".cr-tone-silver{color:#111;background:repeating-linear-gradient(115deg,rgba(255,255,255,.08) 0 1px,transparent 1px 3px),linear-gradient(165deg,#f1f1f1,#b4b4b4 70%,#a2a2a2)}" +
  ".cr-tone-lime{color:#0C0D0D;background:repeating-linear-gradient(90deg,rgba(0,0,0,.05) 0 2px,transparent 2px 9px),linear-gradient(180deg,#e6ff3d,#DBFE01 55%,#b4d100)}" +
  ".cr-tone-dark{color:#e6e6e2;background:linear-gradient(165deg,#242525,#131414);border:1px solid rgba(255,255,255,.09)}" +
  ".cr-tone-dark .cr-back-link{color:var(--lime)}" +
  // services
  ".cr-services{position:relative;padding:60px 24px 120px}" +
  ".cr-head{text-align:center;padding:0 20px}" +
  ".cr-h2-lg{font-size:clamp(38px,4.6vw,68px)}" +
  ".cr-head p{margin-top:18px;font-size:clamp(15px,1.25vw,18px);color:var(--mute)}" +
  ".cr-rows{max-width:1230px;margin:72px auto 0;border-top:1px solid var(--line)}" +
  ".cr-row{display:grid;grid-template-columns:1fr 1fr 380px;gap:28px;padding:40px 0;border-bottom:1px solid var(--line)}" +
  ".cr-row-title span{display:block;font-size:15px;color:var(--lime);margin-bottom:10px;letter-spacing:.04em}" +
  ".cr-row h3{font-size:clamp(28px,2.5vw,36px);line-height:1.02;font-weight:600;letter-spacing:-.01em;white-space:pre-line;text-transform:uppercase;transition:color .4s}" +
  ".cr-row-title p{margin-top:14px;max-width:300px;font-size:15px;line-height:1.45;color:var(--mute)}" +
  ".cr-row ul{list-style:none;font-size:16px;line-height:1.7;padding-top:30px;color:rgba(249,249,249,.85)}" +
  ".cr-row-img{position:relative;border-radius:8px;overflow:hidden;aspect-ratio:16/9;align-self:start;margin-top:4px;background:#0C0D0D;border:1px solid rgba(255,255,255,.07)}" +
  ".cr-row-img img{width:100%;height:100%;object-fit:cover;image-rendering:pixelated;transition:transform .9s " + EASE + "}" +
  ".cr-row-go{position:absolute;right:12px;bottom:10px;padding:6px 12px;border-radius:999px;background:rgba(12,13,13,.82);font-size:12.5px;color:var(--lime);opacity:0;transform:translateY(6px);transition:opacity .4s,transform .4s " + EASE + "}" +
  ".cr-vision{display:flex;width:max-content;margin:52px auto 0}" +
  // featured / clientes
  ".cr-feat{position:relative;height:200vh}" +
  ".cr-fstage{position:sticky;top:0;height:100vh;overflow:hidden}" +
  ".cr-fhead{position:absolute;left:0;right:0;top:96px;text-align:center;z-index:2;pointer-events:none}" +
  ".cr-ftitle{display:inline-block;font-weight:600;font-size:clamp(36px,4vw,58px);line-height:1;letter-spacing:-.02em;text-transform:uppercase;transform-origin:50% 50%;will-change:transform}" +
  ".cr-fsub{margin-top:14px;font-size:clamp(14px,1.25vw,18px);color:var(--mute);opacity:0}" +
  ".cr-fcar{position:absolute;left:0;right:0;top:clamp(200px,28vh,250px);bottom:0;will-change:transform,opacity}" +
  ".cr-ftrack{position:relative;width:min(580px,78vw);margin:0 auto}" +
  ".cr-work{position:absolute;left:0;top:0;width:100%;cursor:pointer;transform:translateX(calc(var(--d) * 88%)) scale(.6);transform-origin:50% 28%;opacity:.38;transition:transform .8s " + EASE + ",opacity .8s " + EASE + "}" +
  ".cr-work[data-d=c]{position:relative;transform:none;opacity:1;cursor:default}" +
  ".cr-work[data-d=far]{opacity:0;pointer-events:none}" +
  ".cr-work-img{position:relative;border-radius:8px;overflow:hidden;aspect-ratio:580/330;background:radial-gradient(rgba(255,255,255,.06) 1px,transparent 1.2px) 0 0/18px 18px,linear-gradient(160deg,#171818,#0f1010);border:1px solid rgba(255,255,255,.08);transition:border-color .5s}" +
  // halo lima detrás del logo, como un foco; respira despacio
  ".cr-work-glow{position:absolute;left:50%;top:50%;width:70%;height:120%;transform:translate(-50%,-50%);background:radial-gradient(closest-side,rgba(219,254,1,.16),rgba(219,254,1,.05) 55%,transparent);animation:cr-glow 6s ease-in-out infinite alternate;pointer-events:none}" +
  ".cr-work[data-d=s] .cr-work-glow{opacity:.4}" +
  ".cr-work-logo{position:absolute;left:50%;top:50%;width:46%;height:42%;object-fit:contain;transform:translate(-50%,-50%);transition:transform .6s " + EASE + "}" +
  ".cr-work h3{margin-top:16px;font-size:clamp(16px,1.4vw,21px);font-weight:600}" +
  ".cr-tags{display:flex;gap:6px;margin-top:12px}" +
  ".cr-tags span{font-size:12px;padding:5px 11px;border:1px solid rgba(219,254,1,.3);border-radius:999px;color:var(--lime)}" +
  ".cr-arrow{position:absolute;z-index:3;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:rgba(36,37,37,.9);border:1px solid rgba(255,255,255,.14);font-size:15px;transition:background .3s,color .3s,transform .3s " + EASE + "}" +
  ".cr-prev{left:-52px;top:calc((min(580px,78vw)) * 330 / 580 / 2 - 18px)}" +
  ".cr-next{right:-52px;top:calc((min(580px,78vw)) * 330 / 580 / 2 - 18px)}" +
  // método
  ".cr-wall{padding:80px 24px 120px}" +
  ".cr-steps{list-style:none;max-width:1230px;margin:64px auto 0;display:grid;grid-template-columns:repeat(3,1fr);gap:16px}" +
  ".cr-step{position:relative;padding:30px 28px 34px;border-radius:12px;background:#131414;border:1px solid rgba(255,255,255,.08);transition:transform .5s " + EASE + ",border-color .4s}" +
  ".cr-step-n{display:block;font-size:56px;font-weight:700;line-height:1;color:#3a3b3b;margin-bottom:56px}" +
  ".cr-step-on .cr-step-n{color:var(--lime)}" +
  ".cr-step-on{border-color:rgba(219,254,1,.35)}" +
  ".cr-step h3{font-size:24px;font-weight:600;line-height:1.15}" +
  ".cr-step p{margin-top:12px;font-size:16px;line-height:1.5;color:var(--mute)}" +
  // contact
  ".cr-contact{padding:60px 24px 140px}" +
  ".cr-cgrid{max-width:1230px;margin:80px auto 0;display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:center}" +
  ".cr-people{display:flex;justify-content:center;gap:16px}" +
  ".cr-person{width:min(280px,42vw);aspect-ratio:280/350;padding:26px 22px 20px;display:flex;flex-direction:column;align-items:center;text-align:center;border-radius:14px;background:linear-gradient(170deg,#222323,#131414);border:1px solid rgba(255,255,255,.1);box-shadow:0 30px 60px rgba(0,0,0,.6);transform:rotate(-8deg) translateY(30px);opacity:0;transition:transform 1.1s " + EASE + ",opacity .8s,box-shadow .5s}" +
  ".cr-person+.cr-person{transform:rotate(8deg) translateY(30px);transition-delay:.08s}" +
  ".cr-in .cr-person{transform:rotate(-4deg) translateY(0);opacity:1}" +
  ".cr-in .cr-person+.cr-person{transform:rotate(3deg) translateY(-6px)}" +
  ".cr-avatar{width:42%;aspect-ratio:1;border-radius:50%;overflow:hidden;display:grid;place-items:center;background:#0C0D0D;box-shadow:0 0 0 6px rgba(219,254,1,.16);border:1px solid rgba(219,254,1,.4)}" +
  ".cr-avatar img{width:52%;height:auto}" +
  ".cr-avatar-k img{filter:brightness(0)}" +
  ".cr-avatar-k{background:var(--lime);font-weight:700;font-size:clamp(34px,3.6vw,48px);color:#0C0D0D}" +
  ".cr-person h3{margin-top:16px;font-weight:600;font-size:clamp(24px,2.3vw,34px);line-height:1;letter-spacing:-.01em;text-transform:uppercase;color:#fff}" +
  ".cr-person p{margin-top:10px;font-size:13px;opacity:.6}" +
  ".cr-plinks{margin-top:auto;display:flex;gap:18px;font-size:13px;opacity:.9}" +
  ".cr-stats{display:flex;flex-direction:column}" +
  ".cr-stat{display:grid;grid-template-columns:120px 1fr;gap:20px;padding:26px 0;border-bottom:1px solid var(--line)}" +
  ".cr-stat:last-child{border-bottom:0}" +
  ".cr-num{font-weight:700;font-size:clamp(42px,3.7vw,56px);line-height:1;letter-spacing:-.02em;white-space:nowrap;color:var(--lime)}" +
  ".cr-odo{display:inline-flex}" +
  ".cr-odo-col{display:inline-block;height:1em;overflow:hidden}" +
  ".cr-odo-col>span{display:flex;flex-direction:column;transition:transform .7s " + EASE + "}" +
  ".cr-odo-col>span>span{height:1em;line-height:1}" +
  ".cr-stat h3{font-size:19px;font-weight:600}" +
  ".cr-stat p{margin-top:8px;font-size:15px;line-height:1.5;color:var(--mute);max-width:430px}" +
  // cierre
  ".cr-ctawrap{padding:0 32px 32px}" +
  ".cr-cta{position:relative;height:max(560px,92vh);border-radius:16px;overflow:hidden;background:#0C0D0D;border:1px solid rgba(255,255,255,.06);transform-origin:50% 100%;will-change:transform}" +
  ".cr-cta-img{position:absolute;inset:0;transform-origin:50% 40%}" +
  ".cr-cta-tint{position:absolute;inset:0;pointer-events:none;background:radial-gradient(52% 50% at 50% 46%,rgba(12,13,13,.9),rgba(12,13,13,.45) 60%,transparent),linear-gradient(transparent 70%,rgba(12,13,13,.85))}" +
  ".cr-cta-text{position:absolute;left:0;right:0;top:44%;transform:translateY(-50%);text-align:center;padding:0 20px}" +
  ".cr-cta-text p{font-size:clamp(17px,1.5vw,22px);color:var(--lime);letter-spacing:.02em}" +
  ".cr-cta-text h2{margin:12px auto 32px;max-width:900px;font-weight:600;font-size:clamp(34px,4.4vw,66px);line-height:1.02;letter-spacing:-.02em;text-transform:uppercase;color:#fff}" +
  ".cr-foot{position:absolute;left:32px;right:32px;bottom:24px;display:flex;justify-content:space-between;align-items:center;gap:16px;padding-top:16px;border-top:1px solid rgba(255,255,255,.12);font-size:14.5px;color:rgba(249,249,249,.75)}" +
  ".cr-flinks{display:flex;gap:28px}" +
  ".cr-mail{transition:color .3s}" +
  "@media (hover:hover) and (pointer:fine){" +
  ".cr-root a:hover .cr-roll>span,.cr-root button:hover .cr-roll>span{transform:translateY(-105%)}" +
  ".cr-root a:hover .cr-roll>span+span,.cr-root button:hover .cr-roll>span+span{transform:translateY(0)}" +
  ".cr-links a:hover{opacity:1}" +
  ".cr-root .cr-btn:hover{background:#e9ff52;transform:translateY(-1px);box-shadow:0 4px 24px rgba(219,254,1,.35)}" +
  ".cr-root .cr-btn-ghost:hover{background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.5);box-shadow:none}" +
  ".cr-row:hover .cr-row-img img{transform:scale(1.06)}" +
  ".cr-row:hover h3{color:var(--lime)}" +
  ".cr-row:hover .cr-row-go{opacity:1;transform:none}" +
  ".cr-work[data-d=c]:hover .cr-work-img{border-color:rgba(219,254,1,.35)}" +
  ".cr-work[data-d=c]:hover .cr-work-logo{animation:cr-logo-glitch .5s steps(1) 1}" +
  ".cr-work[data-d=s]:hover{opacity:.6}" +
  ".cr-arrow:hover{background:var(--lime);color:#0C0D0D;transform:scale(1.08)}" +
  ".cr-step:hover{transform:translateY(-4px);border-color:rgba(219,254,1,.5)}" +
  ".cr-in .cr-people:hover .cr-person{transform:rotate(0) translateY(-8px);box-shadow:0 40px 80px rgba(0,0,0,.7)}" +
  ".cr-flinks a:hover,.cr-mail:hover{color:var(--lime)}" +
  "}" +
  "@keyframes cr-fade{from{opacity:0}to{opacity:1}}" +
  "@keyframes cr-word{from{opacity:0;filter:blur(10px);transform:translateY(12px)}to{opacity:1;filter:none;transform:none}}" +
  "@keyframes cr-explore{0%,40%{transform:none}55%,100%{transform:translateY(-110%)}}" +
  "@keyframes cr-explore2{0%,40%{transform:translateY(110%)}55%,100%{transform:none}}" +
  "@keyframes cr-marq{to{transform:translateX(-50%)}}" +
  "@keyframes cr-glow{from{opacity:.65;transform:translate(-50%,-50%) scale(.92)}to{opacity:1;transform:translate(-50%,-50%) scale(1.06)}}" +
  "@keyframes cr-logo-glitch{0%{transform:translate(-50%,-50%)}15%{transform:translate(calc(-50% - 6px),-50%);filter:drop-shadow(4px 0 0 rgba(219,254,1,.8))}30%{transform:translate(calc(-50% + 5px),-50%);filter:drop-shadow(-4px 0 0 rgba(219,254,1,.8));clip-path:inset(10% 0 40% 0)}45%{transform:translate(-50%,-50%);clip-path:inset(55% 0 5% 0)}60%{transform:translate(calc(-50% - 3px),-50%);filter:none;clip-path:none}100%{transform:translate(-50%,-50%)}}" +
  "@keyframes lm-g1{0%,86%,100%{opacity:0;transform:none;clip-path:none}87%{opacity:.9;transform:translate(-4px,0);clip-path:inset(12% 0 58% 0)}89%{opacity:.9;transform:translate(5px,0);clip-path:inset(62% 0 8% 0)}91%{opacity:.9;transform:translate(-2px,0);clip-path:inset(38% 0 40% 0)}93%{opacity:0}}" +
  "@keyframes lm-g2{0%,86%,100%{opacity:0;transform:none;clip-path:none}88%{opacity:.85;transform:translate(4px,0);clip-path:inset(48% 0 22% 0)}90%{opacity:.85;transform:translate(-5px,0);clip-path:inset(6% 0 70% 0)}92%{opacity:0}}" +
  "@media (max-width:860px){" +
  ".cr-hero{padding:12px}" +
  ".cr-nav{top:12px;width:calc(100% - 24px);padding:0 10px 0 18px;height:60px}" +
  ".cr-links{display:none}" +
  ".cr-nav .cr-btn{font-size:12px;padding:0 12px}" +
  ".cr-hero-foot{left:16px;right:16px;bottom:16px;font-size:11px}" +
  ".cr-hero-foot>span:first-child,.cr-hero-foot>span:last-child{display:none}" +
  ".cr-hero-foot{justify-content:center}" +
  ".cr-btn-lg{height:48px;font-size:14.5px;padding:0 20px}" +
  ".cr-hero-ctas{flex-direction:column;align-items:center;width:100%}" +
  ".cr-ftitle{font-size:30px}" +
  ".cr-trust{flex-direction:column;gap:18px}" +
  ".cr-mlogo{width:110px;height:32px}" +
  ".cr-row{grid-template-columns:1fr;gap:14px;padding:30px 0}" +
  ".cr-row ul{padding-top:0;columns:2;font-size:14px}" +
  ".cr-row-go{opacity:1;transform:none}" +
  ".cr-prev{left:-6px}" +
  ".cr-next{right:-6px}" +
  ".cr-steps{grid-template-columns:1fr}" +
  ".cr-step-n{margin-bottom:28px}" +
  ".cr-cgrid{grid-template-columns:1fr;gap:50px;margin-top:56px}" +
  ".cr-stat{grid-template-columns:84px 1fr;gap:14px}" +
  ".cr-ctawrap{padding:0 12px 12px}" +
  ".cr-foot{left:16px;right:16px;flex-direction:column;align-items:flex-start;gap:8px;font-size:13px}" +
  ".cr-flinks{gap:16px}" +
  "}" +
  "@media (prefers-reduced-motion:reduce){" +
  ".cr-root,.cr-root *,.lm-glitch:before,.lm-glitch:after{animation:none !important;transition-duration:.01ms !important}" +
  ".cr-in-word{opacity:1}" +
  "}" +
  // página de servicio
  ".sp-hero{height:min(100svh,980px);min-height:640px}" +
  ".sp-shade{background:radial-gradient(ellipse 58% 60% at 50% 48%,rgba(12,13,13,.92),rgba(12,13,13,.55) 55%,rgba(12,13,13,.1) 100%)}" +
  ".sp-hero-copy{position:absolute;inset:0 0 120px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:90px 24px 0;will-change:transform,opacity}" +
  ".sp-crumb{display:flex;gap:10px;margin-bottom:26px;font-size:13.5px;color:rgba(249,249,249,.55)}" +
  ".sp-crumb a{transition:color .3s}.sp-crumb span:last-child{color:var(--ink)}" +
  ".sp-hero h1{font-weight:700;font-size:clamp(46px,8.4vw,128px);line-height:.95;letter-spacing:-.03em;text-transform:uppercase;color:#fff}" +
  ".sp-hero h1.lm-glitch:after{color:var(--lime)}" +
  ".sp-headline{margin-top:24px;max-width:660px;font-size:clamp(17px,1.6vw,23px);line-height:1.4;color:rgba(249,249,249,.85);white-space:normal !important}" +
  ".sp-hero-foot{position:absolute;left:28px;right:28px;bottom:24px;display:flex;justify-content:space-between;align-items:flex-end;gap:24px;padding-top:18px;border-top:1px solid rgba(255,255,255,.1)}" +
  ".sp-label{display:block;margin-bottom:6px;font-size:11.5px;letter-spacing:.18em;text-transform:uppercase;color:rgba(249,249,249,.45)}" +
  ".sp-hero-foot p{max-width:520px;font-size:15.5px;line-height:1.4;color:rgba(249,249,249,.85)}" +
  ".sp-tags{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end}" +
  ".sp-tags span{font-size:13px;padding:7px 13px;border-radius:999px;border:1px solid rgba(219,254,1,.3);color:var(--lime);background:rgba(12,13,13,.6)}" +
  // problemas
  ".sp-probs{position:relative;height:150vh}" +
  ".sp-pstage{position:sticky;top:0;height:100vh;display:flex;flex-direction:column;justify-content:center;max-width:1180px;margin:0 auto;padding:90px 24px 40px}" +
  ".sp-plist{list-style:none;display:flex;flex-direction:column;gap:clamp(18px,3vh,34px)}" +
  ".sp-prob{display:grid;grid-template-columns:80px 1fr;align-items:baseline;gap:20px;padding-bottom:clamp(18px,3vh,34px);border-bottom:1px solid var(--line);opacity:.16;transition:opacity .2s linear}" +
  ".sp-pn{font-size:18px;color:rgba(249,249,249,.4);transition:color .4s}" +
  ".sp-on .sp-pn{color:var(--lime)}" +
  ".sp-ptext{font-size:clamp(26px,3.5vw,52px);line-height:1.1;letter-spacing:-.02em}" +
  ".sp-pfoot{margin-top:clamp(24px,5vh,48px);font-size:clamp(16px,1.4vw,20px);color:var(--mute)}" +
  // incluye
  ".sp-includes{padding-top:120px}" +
  ".sp-row{grid-template-columns:1fr 1fr 220px;align-items:center}" +
  ".sp-row h3{font-size:clamp(24px,2.2vw,32px)}" +
  ".sp-rdesc{font-size:clamp(16px,1.3vw,19px);line-height:1.5;color:rgba(249,249,249,.78)}" +
  ".sp-rimg{margin-top:0}" +
  // pasos
  ".sp-steps{grid-template-columns:repeat(4,1fr)}" +
  // faq
  ".sp-faq{padding:40px 24px 120px}" +
  ".sp-faq-grid{max-width:1230px;margin:0 auto;display:grid;grid-template-columns:1fr 1.6fr;gap:64px}" +
  ".sp-faq-title{text-align:left;font-size:clamp(32px,3.4vw,52px)}" +
  ".sp-qa{border-bottom:1px solid var(--line)}" +
  ".sp-qa button{width:100%;display:flex;justify-content:space-between;align-items:center;gap:24px;padding:26px 0;text-align:left;font-size:clamp(17px,1.5vw,21px)}" +
  ".sp-qa i{flex:none;font-style:normal;width:36px;height:36px;display:grid;place-items:center;border-radius:50%;border:1px solid rgba(219,254,1,.35);color:var(--lime);font-size:20px;transition:transform .45s " + EASE + ",background .3s,color .3s}" +
  ".sp-open i{transform:rotate(45deg);background:var(--lime);color:#0C0D0D}" +
  ".sp-a{display:grid;grid-template-rows:0fr;transition:grid-template-rows .5s " + EASE + "}" +
  ".sp-open .sp-a{grid-template-rows:1fr}" +
  ".sp-a>div{overflow:hidden}" +
  ".sp-a p{padding:0 56px 26px 0;font-size:16.5px;line-height:1.55;color:var(--mute)}" +
  // otros
  ".sp-others{max-width:1230px;margin:0 auto;padding:0 24px 80px;text-align:center}" +
  ".sp-olist{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}" +
  ".sp-olist a{padding:12px 20px;border-radius:999px;border:1px solid rgba(255,255,255,.16);font-size:15px;transition:border-color .3s,color .3s}" +
  "@media (hover:hover) and (pointer:fine){" +
  ".sp-crumb a:hover{color:var(--lime)}" +
  ".sp-olist a:hover{border-color:var(--lime);color:var(--lime)}" +
  ".sp-qa button:hover i{background:rgba(219,254,1,.12)}" +
  ".sp-open button:hover i{background:var(--lime)}" +
  "}" +
  "@media (max-width:860px){" +
  ".sp-hero{min-height:720px}" +
  ".sp-hero-copy{inset:0 0 170px;padding-top:70px}" +
  ".sp-hero-foot{left:16px;right:16px;bottom:16px;flex-direction:column;align-items:flex-start;gap:14px}" +
  ".sp-tags{justify-content:flex-start}" +
  ".sp-prob{grid-template-columns:44px 1fr;gap:12px}" +
  ".sp-row{grid-template-columns:1fr;align-items:start}" +
  ".sp-rimg{display:none}" +
  ".sp-steps{grid-template-columns:1fr}" +
  ".sp-faq-grid{grid-template-columns:1fr;gap:28px}" +
  "}"
