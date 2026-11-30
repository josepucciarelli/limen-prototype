/*
 * Mini mockups animados por servicio (paleta LIMEN). Solo HTML/SVG + CSS: sin imágenes ni librerías.
 * Se animan en loop suave y se detienen con "reducir movimiento".
 * Uso: <ServiceArt slug="paid-media" />
 */
import * as React from "react"

const Brand = () => (
  <div className="sa sa-brand">
    <span className="sa-axis sa-ax-x" />
    <span className="sa-axis sa-ax-y" />
    <span className="sa-lbl sa-l-top">Diferenciación</span>
    <span className="sa-lbl sa-l-right">Valor percibido</span>
    {[
      [22, 62], [30, 70], [26, 54], [36, 64], [18, 74], [40, 72], [33, 58],
    ].map(([x, y], i) => (
      <span key={i} className="sa-dot" style={{ left: x + "%", top: y + "%", animationDelay: i * 0.15 + "s" }} />
    ))}
    <svg className="sa-trail" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <path d="M30 64 C 45 55, 58 40, 72 26" />
    </svg>
    <span className="sa-me">
      <i />
      <b>Tu marca</b>
    </span>
  </div>
)

const Social = () => (
  <div className="sa sa-social">
    <div className="sa-phone">
      <div className="sa-ph-head">
        <span className="sa-av" />
        <span className="sa-handle">@tumarca</span>
        <span className="sa-follow">Seguir</span>
      </div>
      <div className="sa-grid">
        {Array.from({ length: 9 }, (_, i) => (
          <span key={i} className={"sa-tile" + (i === 4 ? " sa-tile-on" : "")} style={{ animationDelay: i * 0.32 + "s" }}>
            {i === 4 && <em>♥</em>}
          </span>
        ))}
      </div>
    </div>
    <div className="sa-cal">
      {["L", "M", "M", "J", "V"].map((d, i) => (
        <span key={i} className={i === 1 || i === 3 ? "sa-cal-on" : ""} style={{ animationDelay: i * 0.4 + "s" }}>
          {d}
        </span>
      ))}
    </div>
  </div>
)

const Camera = () => (
  <div className="sa sa-cam">
    <div className="sa-scene">
      <span className="sa-light" />
      <span className="sa-floor" />
      <span className="sa-shadow" />
      <span className="sa-prod" />
      <span className="sa-prod2" />
    </div>
    <span className="sa-thirds" />
    {["tl", "tr", "bl", "br"].map((c) => (
      <span key={c} className={"sa-corner sa-" + c} />
    ))}
    <span className="sa-focus" />
    <span className="sa-rec">
      <i /> REC
    </span>
    <span className="sa-meta">ISO 400 · f/2.8 · 1/125</span>
    <span className="sa-flash" />
  </div>
)

const Ads = () => (
  <div className="sa sa-ads">
    <div className="sa-tabs">
      <span className="sa-tab-on">Meta Ads</span>
      <span>Google Ads</span>
      <span>TikTok Ads</span>
    </div>
    <div className="sa-chart">
      {[34, 48, 42, 60, 56, 74, 88].map((h, i) => (
        <span key={i} className={"sa-bar" + (i === 6 ? " sa-bar-on" : "")} style={{ height: h + "%", animationDelay: i * 0.12 + "s" }} />
      ))}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path className="sa-line" d="M2 78 L18 66 L33 70 L48 50 L63 54 L78 34 L96 16" />
      </svg>
    </div>
    <div className="sa-legend">
      <span><i className="sa-k-g" />Inversión</span>
      <span><i className="sa-k-l" />Conversiones</span>
    </div>
  </div>
)

const Creators = () => (
  <div className="sa sa-ugc">
    {[0, 1, 2].map((i) => (
      <div key={i} className={"sa-card sa-card-" + i}>
        <div className="sa-c-media">
          <span className="sa-play" />
        </div>
        <div className="sa-c-row">
          <span className="sa-c-av" />
          <span className="sa-c-lines">
            <i />
            <i />
          </span>
        </div>
        {i === 1 && <span className="sa-badge">UGC</span>}
      </div>
    ))}
  </div>
)

const Experience = () => (
  <div className="sa sa-exp">
    {Array.from({ length: 14 }, (_, i) => (
      <span key={i} className="sa-conf" style={{ left: 6 + ((i * 37) % 88) + "%", animationDelay: (i * 0.37) % 3 + "s", animationDuration: 2.6 + (i % 4) * 0.5 + "s" }} />
    ))}
    <div className="sa-ticket">
      <div className="sa-t-main">
        <span className="sa-t-kick">Lanzamiento</span>
        <b>Tu marca</b>
        <span className="sa-t-meta">Asunción · 20:00</span>
      </div>
      <div className="sa-t-stub">
        {Array.from({ length: 12 }, (_, i) => (
          <i key={i} style={{ width: (i % 3) + 1 + "px" }} />
        ))}
      </div>
    </div>
  </div>
)

const Web = () => (
  <div className="sa sa-web">
    <div className="sa-win">
      <div className="sa-w-bar">
        <i />
        <i />
        <i />
        <span>tumarca.com.py</span>
      </div>
      <div className="sa-w-body">
        <span className="sa-w-hero" />
        <span className="sa-w-h1" />
        <span className="sa-w-h2" />
        <div className="sa-w-prods">
          {[0, 1, 2].map((i) => (
            <span key={i} style={{ animationDelay: 0.9 + i * 0.25 + "s" }}>
              <i />
            </span>
          ))}
        </div>
        <span className="sa-w-btn">Comprar</span>
      </div>
      <span className="sa-cursor" />
    </div>
  </div>
)

const ARTS = {
  "brand-strategy": Brand,
  "digital-marketing": Social,
  "content-production": Camera,
  "paid-media": Ads,
  "influencer-ugc": Creators,
  "brand-experiences": Experience,
  "web-ecommerce": Web,
}

export default function ServiceArt({ slug }) {
  const Art = ARTS[slug]
  return Art ? <Art /> : null
}

const E = "cubic-bezier(.22,1,.36,1)"
export const SA_CSS =
  ".sa{position:absolute;inset:0;overflow:hidden;background:radial-gradient(120% 90% at 70% 10%,#1a1b1b,#0C0D0D 70%);font-family:inherit;color:#f9f9f9}" +
  ".sa *{box-sizing:border-box}" +
  ".sa :where(span,i,b,em,div){display:block}" +
  // brand
  ".sa-axis{position:absolute;background:rgba(255,255,255,.14)}" +
  ".sa-ax-x{left:10%;right:8%;top:84%;height:1px}" +
  ".sa-ax-y{left:10%;top:10%;bottom:16%;width:1px}" +
  ".sa-lbl{position:absolute;font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:rgba(249,249,249,.45)}" +
  ".sa-l-top{left:12%;top:8%}" +
  ".sa-l-right{right:8%;top:88%}" +
  ".sa-dot{position:absolute;width:9px;height:9px;margin:-4.5px 0 0 -4.5px;border-radius:50%;background:#5a5b5b;animation:sa-pop 4s " + E + " infinite}" +
  ".sa-trail{position:absolute;inset:0;width:100%;height:100%}" +
  ".sa-trail path{fill:none;stroke:#DBFE01;stroke-width:.6;stroke-dasharray:2 2;opacity:.6;vector-effect:non-scaling-stroke;stroke-width:1.2}" +
  ".sa-me{position:absolute;left:30%;top:64%;animation:sa-move 4s " + E + " infinite}" +
  ".sa-me i{width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;background:#DBFE01;box-shadow:0 0 0 0 rgba(219,254,1,.5);animation:sa-ring 2s ease-out infinite}" +
  ".sa-me b{position:absolute;left:12px;top:-20px;white-space:nowrap;font-size:11px;font-weight:600;color:#DBFE01}" +
  "@keyframes sa-move{0%,12%{left:30%;top:64%}55%,100%{left:72%;top:26%}}" +
  "@keyframes sa-ring{to{box-shadow:0 0 0 14px rgba(219,254,1,0)}}" +
  "@keyframes sa-pop{0%,100%{transform:scale(1);opacity:.8}50%{transform:scale(.8);opacity:.5}}" +
  // social
  ".sa-social{display:flex;align-items:center;justify-content:center;gap:16px}" +
  ".sa-phone{width:46%;height:88%;border-radius:14px;border:1px solid rgba(255,255,255,.14);background:#111212;padding:8px;display:flex;flex-direction:column;gap:7px}" +
  ".sa-ph-head{display:flex !important;align-items:center;gap:6px;font-size:9.5px}" +
  ".sa-av{width:16px;height:16px;border-radius:50%;background:linear-gradient(135deg,#DBFE01,#7fa000)}" +
  ".sa-handle{flex:1;color:rgba(249,249,249,.8)}" +
  ".sa-follow{padding:2px 7px;border-radius:5px;background:#DBFE01;color:#0C0D0D;font-weight:600;font-size:8.5px}" +
  ".sa-grid{flex:1;display:grid !important;grid-template-columns:repeat(3,1fr);gap:3px}" +
  ".sa-tile{position:relative;border-radius:2px;background:#2a2b2b;animation:sa-post 3.2s " + E + " infinite both}" +
  ".sa-tile:nth-child(3n+1){background:#3a3b3b}.sa-tile:nth-child(2n){background:#222323}" +
  ".sa-tile-on{background:#DBFE01 !important}" +
  ".sa-tile em{position:absolute;inset:0;display:grid !important;place-items:center;font-style:normal;color:#0C0D0D;font-size:13px;animation:sa-heart 1.6s ease-in-out infinite}" +
  ".sa-cal{display:flex !important;flex-direction:column;gap:5px}" +
  ".sa-cal span{width:26px;height:26px;border-radius:6px;display:grid !important;place-items:center;font-size:10px;border:1px solid rgba(255,255,255,.12);color:rgba(249,249,249,.6)}" +
  ".sa-cal .sa-cal-on{background:rgba(219,254,1,.12);border-color:rgba(219,254,1,.5);color:#DBFE01;animation:sa-blink 2s ease-in-out infinite}" +
  "@keyframes sa-post{0%{opacity:0;transform:scale(.6)}18%,100%{opacity:1;transform:none}}" +
  "@keyframes sa-heart{0%,100%{transform:scale(1)}40%{transform:scale(1.35)}}" +
  "@keyframes sa-blink{0%,100%{opacity:1}50%{opacity:.45}}" +
  // camera
  ".sa-scene{position:absolute;inset:0;animation:sa-focus-blur 3.6s " + E + " infinite}" +
  ".sa-light{position:absolute;left:30%;top:-30%;width:60%;height:110%;background:radial-gradient(closest-side,rgba(255,255,255,.16),transparent)}" +
  ".sa-floor{position:absolute;left:0;right:0;bottom:0;height:34%;background:linear-gradient(#1f2020,#131414)}" +
  ".sa-shadow{position:absolute;left:34%;bottom:22%;width:36%;height:8%;border-radius:50%;background:rgba(0,0,0,.6);filter:blur(4px)}" +
  ".sa-prod{position:absolute;left:40%;bottom:26%;width:15%;height:46%;border-radius:6px 6px 4px 4px;background:linear-gradient(100deg,#b4d100,#DBFE01 40%,#8aa200)}" +
  ".sa-prod:before{content:'';position:absolute;left:30%;right:30%;top:-12%;height:12%;border-radius:3px 3px 0 0;background:#2a2b2b}" +
  ".sa-prod2{position:absolute;left:57%;bottom:26%;width:11%;height:28%;border-radius:40% 40% 4px 4px/18% 18% 4px 4px;background:linear-gradient(100deg,#3a3b3b,#6a6b6b 45%,#2a2b2b)}" +
  ".sa-thirds{position:absolute;inset:0;background:linear-gradient(90deg,transparent 33%,rgba(255,255,255,.1) 33% calc(33% + 1px),transparent 0 66%,rgba(255,255,255,.1) 66% calc(66% + 1px),transparent 0),linear-gradient(transparent 33%,rgba(255,255,255,.1) 33% calc(33% + 1px),transparent 0 66%,rgba(255,255,255,.1) 66% calc(66% + 1px),transparent 0)}" +
  ".sa-corner{position:absolute;width:16px;height:16px;border:2px solid rgba(249,249,249,.85)}" +
  ".sa-tl{left:8px;top:8px;border-right:0;border-bottom:0}.sa-tr{right:8px;top:8px;border-left:0;border-bottom:0}" +
  ".sa-bl{left:8px;bottom:8px;border-right:0;border-top:0}.sa-br{right:8px;bottom:8px;border-left:0;border-top:0}" +
  ".sa-focus{position:absolute;left:50%;top:50%;width:54px;height:54px;margin:-27px 0 0 -27px;border:1.5px solid #DBFE01;animation:sa-af 3.6s " + E + " infinite}" +
  ".sa-rec{position:absolute;left:30px;top:12px;display:flex !important;align-items:center;gap:5px;font-size:10px;letter-spacing:.1em}" +
  ".sa-rec i{width:7px;height:7px;border-radius:50%;background:#ff3b30;animation:sa-blink 1s steps(1) infinite}" +
  ".sa-meta{position:absolute;right:30px;bottom:12px;font-size:9.5px;color:rgba(249,249,249,.6);letter-spacing:.06em}" +
  ".sa-flash{position:absolute;inset:0;background:#fff;opacity:0;animation:sa-shot 3.6s linear infinite}" +
  "@keyframes sa-af{0%{transform:scale(1.8);opacity:0}20%{transform:scale(1);opacity:1}30%{transform:scale(1.08)}38%,100%{transform:scale(1);opacity:1}}" +
  "@keyframes sa-focus-blur{0%{filter:blur(4px)}30%,100%{filter:blur(0)}}" +
  "@keyframes sa-shot{0%,62%{opacity:0}64%{opacity:.85}72%,100%{opacity:0}}" +
  // ads
  ".sa-ads{padding:12px 14px;display:flex !important;flex-direction:column;gap:8px}" +
  ".sa-tabs{display:flex !important;gap:6px;font-size:9.5px}" +
  ".sa-tabs span{padding:3px 8px;border-radius:999px;border:1px solid rgba(255,255,255,.14);color:rgba(249,249,249,.6)}" +
  ".sa-tabs .sa-tab-on{border-color:rgba(219,254,1,.5);color:#DBFE01}" +
  ".sa-chart{position:relative;flex:1;display:flex !important;align-items:flex-end;gap:6%;padding:0 4px;border-bottom:1px solid rgba(255,255,255,.12)}" +
  ".sa-bar{flex:1;border-radius:2px 2px 0 0;background:#3a3b3b;transform-origin:bottom;animation:sa-grow 3.4s " + E + " infinite both}" +
  ".sa-bar-on{background:#DBFE01}" +
  ".sa-chart svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}" +
  ".sa-line{fill:none;stroke:#f9f9f9;stroke-width:1.6;vector-effect:non-scaling-stroke;stroke-dasharray:300;stroke-dashoffset:300;animation:sa-draw 3.4s " + E + " infinite}" +
  ".sa-legend{display:flex !important;gap:14px;font-size:9.5px;color:rgba(249,249,249,.6)}" +
  ".sa-legend span{display:flex !important;align-items:center;gap:5px}" +
  ".sa-legend i{width:8px;height:8px;border-radius:2px}.sa-k-g{background:#3a3b3b}.sa-k-l{background:#DBFE01}" +
  "@keyframes sa-grow{0%{transform:scaleY(0)}35%,100%{transform:scaleY(1)}}" +
  "@keyframes sa-draw{0%,15%{stroke-dashoffset:300}60%,100%{stroke-dashoffset:0}}" +
  // ugc
  ".sa-ugc{perspective:600px}" +
  ".sa-card{position:absolute;top:12%;left:50%;width:31%;height:78%;margin-left:-15.5%;border-radius:10px;background:#1b1c1c;border:1px solid rgba(255,255,255,.12);padding:6px;display:flex !important;flex-direction:column;gap:6px;box-shadow:0 12px 30px rgba(0,0,0,.5)}" +
  ".sa-card-0{animation:sa-fan0 4.5s " + E + " infinite}" +
  ".sa-card-1{z-index:2;border-color:rgba(219,254,1,.5);animation:sa-fan1 4.5s " + E + " infinite}" +
  ".sa-card-2{animation:sa-fan2 4.5s " + E + " infinite}" +
  ".sa-c-media{position:relative;flex:1;border-radius:6px;background:linear-gradient(160deg,#3d3e3e,#191a1a)}" +
  ".sa-card-1 .sa-c-media{background:linear-gradient(160deg,#4d5a00,#1b1c1c)}" +
  ".sa-play{position:absolute;left:50%;top:50%;width:0;height:0;margin:-7px 0 0 -4px;border-left:11px solid rgba(249,249,249,.9);border-top:7px solid transparent;border-bottom:7px solid transparent}" +
  ".sa-c-row{display:flex !important;align-items:center;gap:5px}" +
  ".sa-c-av{width:14px;height:14px;border-radius:50%;background:#5a5b5b}.sa-card-1 .sa-c-av{background:#DBFE01}" +
  ".sa-c-lines{flex:1;display:flex !important;flex-direction:column;gap:3px}" +
  ".sa-c-lines i{height:3px;border-radius:2px;background:rgba(255,255,255,.25)}.sa-c-lines i+i{width:60%;background:rgba(255,255,255,.12)}" +
  ".sa-badge{position:absolute;right:-8px;top:-8px;padding:3px 7px;border-radius:999px;background:#DBFE01;color:#0C0D0D;font-size:9px;font-weight:700}" +
  "@keyframes sa-fan0{0%,15%{transform:translateX(0) rotate(0)}45%,85%{transform:translateX(-78%) rotate(-10deg)}100%{transform:translateX(0) rotate(0)}}" +
  "@keyframes sa-fan1{0%,15%{transform:translateY(0)}45%,85%{transform:translateY(-6%) scale(1.04)}100%{transform:translateY(0)}}" +
  "@keyframes sa-fan2{0%,15%{transform:translateX(0) rotate(0)}45%,85%{transform:translateX(78%) rotate(10deg)}100%{transform:translateX(0) rotate(0)}}" +
  // experiences
  ".sa-exp{display:grid !important;place-items:center;perspective:700px}" +
  ".sa-conf{position:absolute;top:-6px;width:4px;height:4px;background:#DBFE01;animation:sa-fall 3s linear infinite}" +
  ".sa-conf:nth-child(3n){background:#f9f9f9;opacity:.6}" +
  ".sa-ticket{position:relative;width:70%;height:52%;display:flex !important;border-radius:10px;background:#DBFE01;color:#0C0D0D;box-shadow:0 18px 40px rgba(0,0,0,.55);animation:sa-tilt 5s ease-in-out infinite}" +
  ".sa-t-main{flex:1;padding:10px 12px;display:flex !important;flex-direction:column;justify-content:space-between}" +
  ".sa-t-kick{font-size:9px;letter-spacing:.16em;text-transform:uppercase;opacity:.7}" +
  ".sa-ticket b{font-size:clamp(16px,2vw,22px);font-weight:700;text-transform:uppercase;line-height:1}" +
  ".sa-t-meta{font-size:10px;opacity:.75}" +
  ".sa-t-stub{width:26%;border-left:2px dashed rgba(12,13,13,.35);display:flex !important;align-items:center;justify-content:center;gap:2px;padding:10px 6px}" +
  ".sa-t-stub i{height:60%;background:#0C0D0D}" +
  "@keyframes sa-tilt{0%,100%{transform:rotateY(-14deg) rotateX(6deg)}50%{transform:rotateY(14deg) rotateX(-4deg)}}" +
  "@keyframes sa-fall{0%{transform:translateY(0) rotate(0)}100%{transform:translateY(260px) rotate(540deg)}}" +
  // web
  ".sa-web{display:grid !important;place-items:center}" +
  ".sa-win{position:relative;width:88%;height:84%;border-radius:8px;border:1px solid rgba(255,255,255,.14);background:#111212;overflow:hidden}" +
  ".sa-w-bar{display:flex !important;align-items:center;gap:4px;height:18px;padding:0 7px;border-bottom:1px solid rgba(255,255,255,.08)}" +
  ".sa-w-bar i{width:6px;height:6px;border-radius:50%;background:#3a3b3b}" +
  ".sa-w-bar span{margin-left:8px;padding:1px 8px;border-radius:4px;background:#1d1e1e;font-size:8.5px;color:rgba(249,249,249,.55)}" +
  ".sa-w-body{position:relative;padding:8px;display:flex !important;flex-direction:column;gap:5px;height:calc(100% - 18px)}" +
  ".sa-w-hero{height:30%;border-radius:4px;background:linear-gradient(120deg,#2a2b2b,#1a1b1b);animation:sa-build 4s " + E + " infinite both}" +
  ".sa-w-h1{height:6px;width:55%;border-radius:3px;background:#f9f9f9;animation:sa-build 4s " + E + " .3s infinite both}" +
  ".sa-w-h2{height:4px;width:35%;border-radius:3px;background:rgba(255,255,255,.3);animation:sa-build 4s " + E + " .5s infinite both}" +
  ".sa-w-prods{flex:1;display:grid !important;grid-template-columns:repeat(3,1fr);gap:5px}" +
  ".sa-w-prods span{border-radius:4px;background:#1d1e1e;padding:4px;animation:sa-build 4s " + E + " infinite both}" +
  ".sa-w-prods i{height:70%;border-radius:3px;background:#2e2f2f}" +
  ".sa-w-btn{position:absolute;right:10px;bottom:9px;padding:3px 9px;border-radius:999px;font-size:8.5px;font-weight:600;background:#2e2f2f;color:#f9f9f9;animation:sa-btn 4s steps(1) infinite}" +
  ".sa-cursor{position:absolute;width:0;height:0;border-left:6px solid transparent;border-right:6px solid transparent;border-bottom:14px solid #f9f9f9;transform:rotate(-30deg);filter:drop-shadow(0 1px 2px #000);animation:sa-cur 4s " + E + " infinite}" +
  "@keyframes sa-build{0%{opacity:0;transform:translateY(6px)}20%,100%{opacity:1;transform:none}}" +
  "@keyframes sa-btn{0%,72%{background:#2e2f2f;color:#f9f9f9}73%,100%{background:#DBFE01;color:#0C0D0D}}" +
  "@keyframes sa-cur{0%,30%{left:30%;top:40%}70%,100%{left:calc(100% - 64px);top:calc(100% - 15px)}}" +
  "@media (prefers-reduced-motion:reduce){.sa,.sa *{animation:none !important}}"
