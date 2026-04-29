import { FONTS } from "../constants/fonts";

export const globalCss = `
  *{margin:0;padding:0;box-sizing:border-box}
  :root{
    --brand-green:#67B97D;
    --brand-green-deep:#4A8F61;
    --brand-blue:#0076FA;
    --brand-purple:#9F6DFF;
    --brand-navy:#2E4F72;
    --brand-red:#D86A6A;
    --brand-red-deep:#BF5656;
    --brand-ink:#102119;
    --brand-ink-soft:#5f746d;
    --brand-muted-accent:#b6bab8;
    --brand-green-soft:rgba(103,185,125,.14);
    --brand-blue-soft:rgba(0,118,250,.14);
    --brand-purple-soft:rgba(159,109,255,.14);
    --brand-red-soft:rgba(216,106,106,.14);
    --motion-ease-soft:cubic-bezier(.16,1,.3,1);
    --motion-ease-premium:cubic-bezier(.22,1,.36,1);
    --motion-duration-fast:220ms;
    --motion-duration-base:420ms;
    --motion-duration-slow:780ms;
    --layout-max-width:1200px;
    --layout-gutter:24px;
    --layout-grid-max-width:1260px;
    --layout-trust-max-width:980px;
    --section-space-sm:72px;
    --section-space-md:96px;
    --section-space-lg:124px;
    --section-space-xl:156px;
    --shadow-soft:0 12px 26px rgba(70,88,79,.06);
    --shadow-surface:0 22px 56px rgba(70,88,79,.09);
    --shadow-layer:0 30px 86px rgba(58,76,68,.12);
  }
  html{scroll-behavior:smooth}
  html,body{min-height:100%}
  html,body{max-width:100%;overflow-x:clip}
  body{
    background:
      radial-gradient(circle at top left, rgba(103,185,125,.16), transparent 26%),
      radial-gradient(circle at top right, rgba(159,109,255,.16), transparent 24%),
      radial-gradient(circle at 18% 72%, rgba(0,118,250,.12), transparent 24%),
      radial-gradient(circle at 50% 30%, rgba(255,255,255,.74), transparent 34%),
      linear-gradient(180deg, #f7f7f2 0%, #edf2ec 52%, #f4f0ea 100%);
    color:#111;
    overflow-x:clip;
  }
  body::before{
    content:"";
    position:fixed;
    inset:0;
    background:
      linear-gradient(rgba(255,255,255,.18), rgba(255,255,255,.08)),
      repeating-linear-gradient(135deg, rgba(255,255,255,.08) 0 1px, transparent 1px 22px);
    opacity:.55;
    pointer-events:none;
    z-index:-2;
  }
  body::after{
    content:"";
    position:fixed;
    inset:0;
    background:
      radial-gradient(circle at 20% 20%, rgba(255,255,255,.55), transparent 20%),
      radial-gradient(circle at 80% 10%, rgba(103,185,125,.11), transparent 18%),
      radial-gradient(circle at 72% 72%, rgba(159,109,255,.12), transparent 22%),
      radial-gradient(circle at 14% 86%, rgba(0,118,250,.08), transparent 18%);
    pointer-events:none;
    z-index:-1;
  }
  .landing-shell{
    position:relative;
    isolation:isolate;
    max-width:100%;
    overflow-x:clip;
  }
  .landing-shell::before{
    content:"";
    position:absolute;
    inset:0;
    pointer-events:none;
    background:
      radial-gradient(circle at 18% 8%, rgba(103,185,125,.12), transparent 22%),
      radial-gradient(circle at 84% 12%, rgba(159,109,255,.10), transparent 20%),
      radial-gradient(circle at 50% 34%, rgba(255,255,255,.34), transparent 26%),
      radial-gradient(circle at 22% 72%, rgba(0,118,250,.06), transparent 20%);
    opacity:.95;
    z-index:-1;
  }
  .landing-band{
    position:relative;
    max-width:100%;
    overflow-x:clip;
  }
  .landing-band > *{
    position:relative;
    z-index:1;
  }
  .flow-step{
    position:relative;
    z-index:1;
  }
  .flow-step + .flow-step{
    margin-top:-18px;
  }
  .flow-step::before{
    content:"";
    position:absolute;
    left:0;
    right:0;
    top:-1px;
    height:32px;
    pointer-events:none;
    background:linear-gradient(180deg, rgba(244,242,236,0), rgba(244,242,236,.08) 54%, rgba(244,242,236,0) 100%);
    opacity:.8;
    z-index:0;
  }
  .landing-band-dark .flow-step::before{
    background:linear-gradient(180deg, rgba(17,17,17,0), rgba(17,17,17,.16) 52%, rgba(17,17,17,0) 100%);
  }
  .flow-step-problem{z-index:2}
  .flow-step-bridge{margin-top:-36px;z-index:3}
  .flow-step-how{margin-top:-28px;z-index:2}
  .flow-step-features{margin-top:-12px}
  .flow-step-comparison{z-index:2}
  .flow-step-pricing{z-index:2}
  .flow-step-waitlist{margin-top:-14px;z-index:2}
  .flow-step-contact{margin-top:-10px}
  .flow-step-legal{margin-top:-6px}
  .flow-step-footer{margin-top:-8px}
  .landing-band-intro::before{
    content:"";
    position:absolute;
    inset:0 0 auto 0;
    height:min(1880px, 100%);
    pointer-events:none;
    background:
      radial-gradient(circle at 16% 10%, rgba(103,185,125,.14), transparent 24%),
      radial-gradient(circle at 84% 14%, rgba(159,109,255,.12), transparent 20%),
      radial-gradient(circle at 50% 36%, rgba(255,255,255,.38), transparent 28%),
      linear-gradient(180deg, rgba(247,247,242,.34) 0%, rgba(244,242,236,.14) 48%, rgba(244,242,236,0) 100%);
    z-index:0;
  }
  .landing-band-intro::after{
    content:"";
    position:absolute;
    left:0;
    right:0;
    bottom:0;
    height:240px;
    pointer-events:none;
    background:linear-gradient(180deg, rgba(244,242,236,0), rgba(244,242,236,.55) 48%, rgba(244,242,236,.82) 100%);
    z-index:0;
  }
  .landing-band-story::before{
    content:"";
    position:absolute;
    inset:0;
    pointer-events:none;
    background:
      radial-gradient(circle at 22% 18%, rgba(103,185,125,.06), transparent 18%),
      radial-gradient(circle at 78% 24%, rgba(0,118,250,.05), transparent 18%),
      linear-gradient(180deg, rgba(255,255,255,.12) 0%, rgba(255,255,255,0) 28%, rgba(255,255,255,.08) 100%);
    z-index:0;
  }
  .landing-band-story::after{
    content:"";
    position:absolute;
    left:0;
    right:0;
    top:0;
    height:120px;
    pointer-events:none;
    background:linear-gradient(180deg, rgba(244,242,236,.22) 0%, rgba(244,242,236,0) 100%);
    z-index:0;
  }
  .landing-band-dark{
    position:relative;
  }
  .landing-band-dark::before{
    content:"";
    position:absolute;
    left:0;
    right:0;
    top:-120px;
    height:220px;
    pointer-events:none;
    background:linear-gradient(180deg, rgba(244,240,234,0) 0%, rgba(244,240,234,.26) 24%, rgba(17,17,17,.18) 64%, rgba(17,17,17,.72) 100%);
    z-index:0;
  }
  .landing-band-dark::after{
    content:"";
    position:absolute;
    left:0;
    right:0;
    bottom:-120px;
    height:220px;
    pointer-events:none;
    background:linear-gradient(180deg, rgba(17,17,17,.72) 0%, rgba(17,17,17,.18) 38%, rgba(244,240,234,.18) 76%, rgba(244,240,234,0) 100%);
    z-index:0;
  }
  .landing-band-dark > *{z-index:1}
  ::selection{background:rgba(103,185,125,.16)}
  @keyframes pulse{0%,100%{opacity:.4}50%{opacity:.85}}
  @keyframes fadeUp{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:translateY(0)}}
  @keyframes fadeUpSlow{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:translateY(0)}}
  @keyframes badgeIn{from{opacity:0;transform:translateY(14px) scale(.96)}to{opacity:1;transform:translateY(0) scale(1)}}
  @keyframes floatSoft{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(0,-7px,0)}}
  @keyframes floatSoftWide{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(0,-10px,0)}}
  @keyframes glowPulseSoft{0%,100%{opacity:.72}50%{opacity:1}}
  @keyframes surfaceShimmer{0%{transform:translateX(-26%);opacity:0}20%{opacity:.32}100%{transform:translateX(126%);opacity:0}}
  .bp{display:inline-flex;align-items:center;gap:8px;padding:14px 28px;border-radius:980px;background:linear-gradient(135deg, var(--brand-green), color-mix(in srgb, var(--brand-blue) 72%, var(--brand-green) 28%));color:#fff;font-family:${FONTS.text};font-size:15px;font-weight:600;border:1px solid rgba(255,255,255,.22);cursor:pointer;transition:all .3s cubic-bezier(.16,1,.3,1);text-decoration:none;letter-spacing:-.15px;backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);box-shadow:var(--shadow-surface), 0 10px 24px rgba(103,185,125,.14)}
  .bp:hover{transform:translateY(-2px);box-shadow:var(--shadow-layer), 0 12px 28px rgba(103,185,125,.18)}
  .bs{display:inline-flex;align-items:center;gap:8px;padding:14px 28px;border-radius:980px;background:rgba(255,255,255,.32);color:var(--brand-ink);font-family:${FONTS.text};font-size:15px;font-weight:600;border:1px solid rgba(255,255,255,.45);cursor:pointer;transition:all .25s ease;text-decoration:none;backdrop-filter:blur(18px) saturate(150%);-webkit-backdrop-filter:blur(18px) saturate(150%);letter-spacing:-.15px;box-shadow:var(--shadow-soft)}
  .bs:hover{background:rgba(255,255,255,.46);transform:translateY(-2px);box-shadow:var(--shadow-surface)}
  .bp-green{display:inline-flex;align-items:center;gap:8px;padding:14px 28px;border-radius:980px;background:linear-gradient(135deg, var(--brand-green), var(--brand-purple));color:#fff;font-family:${FONTS.text};font-size:15px;font-weight:700;border:1px solid rgba(255,255,255,.4);cursor:pointer;transition:all .3s cubic-bezier(.16,1,.3,1);text-decoration:none;letter-spacing:-.15px;backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);box-shadow:var(--shadow-surface), 0 10px 22px rgba(103,185,125,.12)}
  .bp-green:hover{transform:translateY(-2px);box-shadow:var(--shadow-layer), 0 12px 24px rgba(103,185,125,.14)}
  .glass-panel{background:rgba(255,255,255,.34);border:1px solid rgba(255,255,255,.46);backdrop-filter:blur(22px) saturate(155%);-webkit-backdrop-filter:blur(22px) saturate(155%);box-shadow:var(--shadow-surface), inset 0 1px 0 rgba(255,255,255,.32)}
  .glass-panel-soft{background:rgba(255,255,255,.24);border:1px solid rgba(255,255,255,.36);backdrop-filter:blur(18px) saturate(145%);-webkit-backdrop-filter:blur(18px) saturate(145%);box-shadow:var(--shadow-soft)}
  .glass-panel-dark{background:rgba(33,37,35,.48);border:1px solid rgba(219,255,239,.10);backdrop-filter:blur(24px) saturate(150%);-webkit-backdrop-filter:blur(24px) saturate(150%);box-shadow:0 22px 56px rgba(0,0,0,.24)}
  .glass-input{background:rgba(255,255,255,.42);border:1px solid rgba(255,255,255,.5);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px)}
  .brand-gradient-accent{display:inline-block;background:linear-gradient(135deg, var(--brand-ink) 0%, var(--brand-navy) 52%, var(--brand-green-deep) 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;color:transparent;filter:drop-shadow(0 2px 10px rgba(46,79,114,.07))}
  .brand-gradient-accent-on-dark{display:inline-block;background:linear-gradient(135deg, #f1f6f2 0%, #b9edd1 38%, #9F6DFF 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;color:transparent;filter:drop-shadow(0 2px 10px rgba(159,109,255,.1))}
  .glass-section{position:relative}
  .glass-section::before{content:"";position:absolute;inset:0;background:linear-gradient(180deg, rgba(255,255,255,.15), rgba(255,255,255,.04));pointer-events:none}
  .sect{padding:var(--section-space, var(--section-space-lg)) var(--layout-gutter);max-width:var(--layout-max-width);margin:0 auto;min-width:0}
  section[id],div[id]{scroll-margin-top:112px}
  .section-eyebrow{text-wrap:balance}
  .section-title{text-wrap:balance}
  .section-title-lg{text-wrap:balance}
  .section-lead{text-wrap:pretty}
  .section-card{}
  .card-title{text-wrap:balance}
  .card-copy{text-wrap:pretty}
  .card-icon{}
  .hero-card{}
  .hero-badge{}
  .hero-copy{}
  .hero-meta{}
  .hero-actions{}
  .hero-stage{}
  .trust-shell{}
  .trust-brand{}
  .nav-wrap{}
  .nav-panel{}
  .nav-brandmark{}
  .nav-glow-menu{min-width:0}
  .mobile-glow-menu{width:100%}
  .nav-cta{}
  .nav-toggle{}
  .mobile-nav-panel{}
  .mobile-nav-link{}
  .mockup-stage{}
  .mobile-mockup-card{}
  .mobile-mockup-title{}
  .mobile-mockup-meta{}
  .mobile-mockup-row{}
  .schools-icon{}
  .social-pill{}
  .problem-layout-grid{display:grid;grid-template-columns:minmax(0,.92fr) minmax(0,1.08fr);gap:28px;align-items:center}
  .problem-section{--section-space:var(--section-space-md)}
  .problem-section::after{
    content:"";
    position:absolute;
    left:0;
    right:0;
    bottom:-1px;
    height:120px;
    pointer-events:none;
    background:linear-gradient(180deg, rgba(244,242,236,0), rgba(244,242,236,.34) 56%, rgba(244,242,236,.02) 100%);
    z-index:0;
  }
  .problem-section .sect{padding-bottom:40px}
  .problem-story-shell{
    position:relative;
    display:grid;
    gap:34px;
  }
  .problem-story-header{
    display:grid;
    grid-template-columns:minmax(0,1.12fr) minmax(320px,.88fr);
    gap:36px;
    align-items:start;
  }
  .problem-story-heading-wrap{display:grid;align-content:start}
  .problem-story-heading{
    display:grid;
    gap:6px;
    max-width:700px;
    font-size:clamp(3rem, 5.2vw, 4.5rem);
    font-weight:600;
    letter-spacing:-.075em;
    line-height:1.04;
    padding-bottom:.1em;
    color:#16293b;
    text-wrap:balance;
    overflow:visible;
  }
  .problem-story-heading span{
    display:block;
    padding-bottom:.02em;
  }
  .problem-story-heading .brand-gradient-accent,
  .problem-story-bridge-copy .brand-gradient-accent{
    padding-bottom:.08em;
  }
  .problem-story-lead{
    max-width:430px;
    padding-top:48px;
    font-size:16px;
    line-height:1.78;
    letter-spacing:-.018em;
    color:var(--brand-ink-soft);
  }
  .problem-scene-shell{
    position:relative;
  }
  .problem-scene-shell::before{
    content:"";
    position:absolute;
    inset:4% 8% 8%;
    border-radius:42px;
    background:
      radial-gradient(circle at 18% 24%, rgba(103,185,125,.14), transparent 24%),
      radial-gradient(circle at 84% 20%, rgba(159,109,255,.14), transparent 24%),
      radial-gradient(circle at 50% 50%, rgba(255,255,255,.34), transparent 54%);
    filter:blur(26px);
    opacity:.9;
    pointer-events:none;
  }
  .problem-scene-frame{
    position:relative;
    overflow:hidden;
    aspect-ratio:1881 / 808;
    border-radius:34px;
    border:1px solid rgba(255,255,255,.74);
    background:
      linear-gradient(180deg, rgba(255,255,255,.82), rgba(255,255,255,.46)),
      linear-gradient(135deg, rgba(255,255,255,.24), rgba(255,255,255,.08));
    box-shadow:
      0 30px 72px rgba(67,84,77,.12),
      inset 0 1px 0 rgba(255,255,255,.82);
    backdrop-filter:blur(18px) saturate(135%);
    -webkit-backdrop-filter:blur(18px) saturate(135%);
  }
  .problem-scene-frame::before{
    content:"";
    position:absolute;
    inset:0;
    background:
      linear-gradient(180deg, rgba(255,255,255,.08), transparent 18%),
      radial-gradient(circle at 12% 18%, rgba(255,255,255,.18), transparent 18%);
    pointer-events:none;
    z-index:1;
  }
  .problem-scene-image{
    position:relative;
    z-index:0;
    display:block;
    width:100%;
    height:100%;
    object-fit:cover;
    object-position:center top;
    transform:scale(1.01);
    transform-origin:center top;
    filter:saturate(1.06) contrast(1.035);
  }
  .problem-story-grid{
    display:grid;
    grid-template-columns:repeat(3,minmax(0,1fr));
    gap:42px;
    align-items:stretch;
  }
  .problem-story-stage{
    position:relative;
    display:grid;
    grid-template-rows:auto minmax(312px, 1fr) auto;
    gap:22px;
    align-content:stretch;
    min-height:0;
  }
  .problem-story-stage-head{
    display:flex;
    align-items:flex-start;
    gap:16px;
    min-height:66px;
  }
  .problem-story-stage-number{
    display:grid;
    place-items:center;
    width:48px;
    height:48px;
    border-radius:999px;
    flex-shrink:0;
    background:linear-gradient(180deg, rgba(255,255,255,.9), rgba(250,247,255,.72));
    border:1px solid rgba(255,255,255,.72);
    box-shadow:0 16px 40px rgba(137,104,255,.12);
    font-family:${FONTS.mono};
    font-size:22px;
    font-weight:700;
    letter-spacing:-.06em;
    color:#7f62ff;
  }
  .problem-story-stage-title{
    max-width:240px;
    padding-top:4px;
    font-family:${FONTS.display};
    font-size:31px;
    line-height:1.02;
    letter-spacing:-.05em;
    color:var(--brand-ink);
  }
  .problem-story-stage-connector{
    position:absolute;
    top:22px;
    left:calc(100% - 6px);
    width:120px;
    height:1px;
    background:linear-gradient(90deg, rgba(155,139,236,.26), rgba(155,139,236,.74) 70%, rgba(155,139,236,.18));
    pointer-events:none;
  }
  .problem-story-stage-connector::before{
    content:"";
    position:absolute;
    right:-1px;
    top:50%;
    width:8px;
    height:8px;
    border-radius:50%;
    background:#8f73ff;
    transform:translateY(-50%);
    box-shadow:0 0 0 6px rgba(143,115,255,.08);
  }
  .problem-story-stage-connector::after{
    content:"";
    position:absolute;
    right:-10px;
    top:50%;
    width:12px;
    height:12px;
    transform:translateY(-50%);
    background:linear-gradient(135deg, rgba(143,115,255,.84), rgba(103,185,125,.74));
    clip-path:polygon(0 0, 100% 50%, 0 100%);
    opacity:.8;
  }
  .problem-story-stage:last-child .problem-story-stage-connector{display:none}
  .problem-story-cluster{
    position:relative;
    min-height:312px;
    height:100%;
    border-radius:34px;
    background:
      radial-gradient(circle at 50% 50%, rgba(255,255,255,.55), rgba(255,255,255,.14) 58%, transparent 82%),
      linear-gradient(180deg, rgba(255,255,255,.22), rgba(255,255,255,.06));
    border:1px solid rgba(255,255,255,.4);
    overflow:hidden;
  }
  .problem-story-avatar-core{
    position:absolute;
    left:50%;
    top:50%;
    transform:translate(-50%,-50%);
    width:132px;
    height:132px;
    display:grid;
    place-items:center;
  }
  .problem-story-avatar-ring{
    position:absolute;
    inset:0;
    border-radius:50%;
    background:radial-gradient(circle, rgba(173,161,255,.18), rgba(173,161,255,.05) 62%, transparent 70%);
    box-shadow:inset 0 0 0 1px rgba(255,255,255,.36);
  }
  .problem-story-avatar-mark{
    position:relative;
    z-index:1;
    display:grid;
    place-items:center;
    width:72px;
    height:72px;
    border-radius:50%;
    background:linear-gradient(180deg, rgba(168,144,255,.28), rgba(129,106,235,.16));
    color:#8b73ff;
    box-shadow:0 14px 34px rgba(137,104,255,.16);
  }
  .problem-story-avatar-mark svg{width:34px;height:34px}
  .problem-fragment-chip{
    position:absolute;
    display:inline-flex;
    align-items:center;
    gap:8px;
    min-height:42px;
    padding:0 14px;
    border-radius:14px;
    background:rgba(255,255,255,.84);
    border:1px solid rgba(255,255,255,.82);
    box-shadow:0 18px 34px rgba(94,112,103,.08);
    font-family:${FONTS.text};
    font-size:13px;
    font-weight:600;
    letter-spacing:-.02em;
    color:#415166;
    backdrop-filter:blur(14px);
    -webkit-backdrop-filter:blur(14px);
  }
  .problem-fragment-chip svg{width:15px;height:15px}
  .problem-fragment-chip[data-tone="violet"]{color:#7f62ff}
  .problem-fragment-chip[data-tone="green"]{color:#2daa67}
  .problem-fragment-chip[data-tone="blue"]{color:#477cff}
  .problem-chip-notes{left:22px;top:26px}
  .problem-chip-photos{right:20px;top:26px}
  .problem-chip-hours{left:6px;top:118px}
  .problem-chip-reflections{right:-4px;top:118px}
  .problem-chip-events{left:18px;bottom:28px}
  .problem-chip-confirmations{right:8px;bottom:28px}
  .problem-story-collapse{
    position:relative;
    min-height:312px;
    height:100%;
    display:grid;
    place-items:center;
    overflow:hidden;
    border-radius:34px;
    background:
      radial-gradient(circle at 32% 52%, rgba(143,115,255,.11), transparent 42%),
      radial-gradient(circle at 76% 42%, rgba(143,115,255,.08), transparent 36%),
      linear-gradient(180deg, rgba(255,255,255,.16), rgba(255,255,255,.04));
    border:1px solid rgba(255,255,255,.34);
  }
  .problem-story-collapse-object{
    position:relative;
    width:236px;
    height:162px;
    transform:translateX(-22px);
    filter:drop-shadow(0 28px 48px rgba(137,104,255,.14));
  }
  .problem-story-collapse-face{
    position:absolute;
    border-radius:22px;
    border:1px solid rgba(255,255,255,.56);
    box-shadow:inset 0 1px 0 rgba(255,255,255,.46);
  }
  .problem-story-collapse-face-main{
    inset:18px 34px 18px 0;
    background:
      linear-gradient(180deg, rgba(164,146,255,.3), rgba(164,146,255,.1)),
      linear-gradient(135deg, rgba(255,255,255,.42), rgba(255,255,255,.06));
    clip-path:polygon(0 8%, 84% 0, 100% 26%, 100% 76%, 84% 100%, 0 92%);
  }
  .problem-story-collapse-face-side{
    top:28px;
    right:0;
    width:86px;
    bottom:28px;
    background:
      linear-gradient(180deg, rgba(173,161,255,.22), rgba(173,161,255,.08)),
      linear-gradient(135deg, rgba(255,255,255,.34), rgba(255,255,255,.04));
    clip-path:polygon(0 10%, 100% 0, 100% 100%, 0 90%);
  }
  .problem-story-collapse-core{
    position:absolute;
    inset:44px 78px 44px 40px;
    border-radius:14px;
    background:linear-gradient(180deg, rgba(255,255,255,.42), rgba(255,255,255,.14));
    opacity:.4;
  }
  .problem-story-block-glow{
    position:absolute;
    width:320px;
    height:240px;
    border-radius:50%;
    background:radial-gradient(circle, rgba(143,115,255,.16), transparent 72%);
    filter:blur(16px);
    opacity:.8;
  }
  .problem-story-particle-trail{
    position:absolute;
    left:46%;
    top:50%;
    width:46%;
    height:38%;
    transform:translateY(-50%);
    background:linear-gradient(90deg, rgba(143,115,255,.22), rgba(143,115,255,.06) 38%, transparent 100%);
    filter:blur(18px);
    opacity:.8;
  }
  .problem-story-pixels{
    position:absolute;
    inset:0;
    pointer-events:none;
  }
  .problem-story-pixel{
    position:absolute;
    border-radius:2px;
    background:linear-gradient(135deg, rgba(143,115,255,.84), rgba(103,185,125,.58));
    box-shadow:0 0 0 1px rgba(255,255,255,.16);
    animation:problemPixelDrift 4.2s ease-in-out infinite;
    opacity:.85;
  }
  .problem-story-review-card{
    display:grid;
    gap:18px;
    padding:20px;
    min-height:312px;
    border-radius:24px;
    background:linear-gradient(180deg, rgba(255,255,255,.9), rgba(250,248,255,.76));
    border:1px solid rgba(255,255,255,.82);
    box-shadow:0 24px 54px rgba(83,94,108,.09);
  }
  .problem-story-review-head{
    display:grid;
    grid-template-columns:auto 1fr auto;
    align-items:center;
    gap:12px;
  }
  .problem-story-review-badge{
    display:grid;
    place-items:center;
    width:34px;
    height:34px;
    border-radius:12px;
    background:rgba(143,115,255,.1);
    color:#7f62ff;
  }
  .problem-story-review-title{
    font-family:${FONTS.display};
    font-size:16px;
    font-weight:600;
    letter-spacing:-.03em;
    color:#243347;
  }
  .problem-story-review-menu{
    font-family:${FONTS.text};
    font-size:18px;
    color:rgba(36,51,71,.48);
    letter-spacing:-.08em;
  }
  .problem-story-progress-block{display:grid;gap:10px}
  .problem-story-progress-meta{
    display:flex;
    align-items:center;
    justify-content:space-between;
    gap:12px;
    font-family:${FONTS.text};
    font-size:12px;
    font-weight:600;
    color:#6a7990;
  }
  .problem-story-progress-meta strong{
    font-size:26px;
    line-height:1;
    letter-spacing:-.04em;
    color:#ff6f6f;
  }
  .problem-story-progress-bar{
    width:100%;
    height:8px;
    overflow:hidden;
    border-radius:999px;
    background:rgba(175,184,196,.28);
  }
  .problem-story-progress-bar span{
    display:block;
    width:28%;
    height:100%;
    border-radius:inherit;
    background:linear-gradient(90deg, #8f73ff, #7f62ff);
  }
  .problem-story-warning-list{display:grid;gap:10px}
  .problem-story-warning-item{
    display:flex;
    align-items:center;
    gap:10px;
    font-family:${FONTS.text};
    font-size:13px;
    font-weight:500;
    color:#6b7990;
  }
  .problem-story-warning-item svg{
    width:14px;
    height:14px;
    color:#ff7e7e;
    flex-shrink:0;
  }
  .problem-story-review-note{
    padding:16px 15px;
    border-radius:16px;
    background:linear-gradient(180deg, rgba(146,121,255,.12), rgba(146,121,255,.06));
    font-family:${FONTS.text};
    font-size:13px;
    line-height:1.62;
    color:#415166;
  }
  .problem-story-footnote{
    max-width:270px;
    padding-top:14px;
    border-top:2px solid rgba(143,115,255,.42);
    font-family:${FONTS.text};
    font-size:13px;
    line-height:1.62;
    color:#6f7d91;
  }
  .problem-story-bridge-note{
    position:relative;
    display:grid;
    grid-template-columns:auto minmax(0,1fr) 1px minmax(280px,.8fr);
    align-items:center;
    gap:22px;
    min-height:112px;
    padding:24px 28px;
    border-radius:28px;
    overflow:hidden;
    border:1px solid rgba(255,255,255,.74);
    background:
      linear-gradient(180deg, rgba(255,255,255,.82), rgba(255,255,255,.46)),
      linear-gradient(135deg, rgba(255,255,255,.24), rgba(255,255,255,.08));
    box-shadow:
      0 30px 72px rgba(67,84,77,.12),
      inset 0 1px 0 rgba(255,255,255,.82);
    backdrop-filter:blur(18px) saturate(135%);
    -webkit-backdrop-filter:blur(18px) saturate(135%);
  }
  .problem-story-bridge-note::before{
    content:"";
    position:absolute;
    inset:0;
    background:
      linear-gradient(180deg, rgba(255,255,255,.18), transparent 20%),
      radial-gradient(circle at 12% 18%, rgba(255,255,255,.42), transparent 20%);
    pointer-events:none;
    z-index:0;
  }
  .problem-story-bridge-icon{
    position:relative;
    z-index:1;
    display:grid;
    place-items:center;
    width:68px;
    height:68px;
    border-radius:50%;
    background:radial-gradient(circle, rgba(143,115,255,.14), rgba(143,115,255,.06));
    color:#8b73ff;
    box-shadow:inset 0 0 0 1px rgba(255,255,255,.6);
  }
  .problem-story-bridge-copy strong{
    position:relative;
    z-index:1;
    font-family:${FONTS.display};
    font-size:34px;
    line-height:1.1;
    letter-spacing:-.05em;
    color:var(--brand-ink);
    display:block;
    padding-bottom:.08em;
  }
  .problem-story-bridge-divider{
    position:relative;
    z-index:1;
    width:1px;
    height:64px;
    background:linear-gradient(180deg, rgba(143,115,255,0), rgba(143,115,255,.24), rgba(143,115,255,0));
  }
  .problem-story-bridge-text{
    position:relative;
    z-index:1;
    font-family:${FONTS.text};
    font-size:20px;
    line-height:1.5;
    letter-spacing:-.03em;
    color:#516075;
  }
  @keyframes problemPixelDrift{
    0%{transform:translate3d(0,0,0) scale(1);opacity:.2}
    18%{opacity:.9}
    60%{transform:translate3d(24px,-8px,0) scale(.82);opacity:.9}
    100%{transform:translate3d(44px,-14px,0) scale(.56);opacity:0}
  }
  .problem-solution-bridge{position:relative;z-index:2;--section-space:var(--section-space-sm)}
  .bridge-shell{padding-top:4px!important;padding-bottom:18px!important}
  .bridge-mobile-scene{display:none}
  .bridge-mobile-scene-frame{
    position:relative;
    overflow:hidden;
    border-radius:28px;
    border:1px solid rgba(255,255,255,.7);
    background:
      linear-gradient(180deg, rgba(255,255,255,.8), rgba(255,255,255,.46)),
      linear-gradient(135deg, rgba(255,255,255,.22), rgba(255,255,255,.08));
    box-shadow:0 28px 72px rgba(67,84,77,.12), inset 0 1px 0 rgba(255,255,255,.78);
  }
  .bridge-mobile-scene-image{
    display:block;
    width:100%;
    height:auto;
    transform:scale(1.012);
    transform-origin:center center;
    filter:saturate(1.03) contrast(1.02);
  }
  .bridge-diagram{
    position:relative;
    width:min(100%, 980px);
    aspect-ratio:1600 / 620;
    margin:0 auto;
    overflow:visible;
    isolation:isolate;
  }
  .bridge-diagram::before{
    content:"";
    position:absolute;
    inset:0;
    border-radius:44px;
    background:
      radial-gradient(circle at 50% 50%, rgba(255,255,255,.52), rgba(255,255,255,.08) 54%, transparent 76%),
      radial-gradient(circle at 20% 26%, rgba(103,185,125,.08), transparent 24%),
      radial-gradient(circle at 82% 30%, rgba(0,118,250,.06), transparent 22%),
      radial-gradient(circle at 50% 84%, rgba(159,109,255,.06), transparent 26%);
    pointer-events:none;
    z-index:0;
  }
  .bridge-lines{
    position:absolute;
    inset:0;
    width:100%;
    height:100%;
    z-index:1;
    overflow:visible;
  }
  .bridge-line{
    fill:none;
    stroke:url(#bridge-brand-line);
    stroke-width:2.15;
    opacity:.88;
    stroke-linecap:round;
    stroke-linejoin:round;
  }
  .bridge-line-dashed{stroke-dasharray:8 10;opacity:.56}
  .bridge-line-green,.bridge-line-blue,.bridge-line-purple{stroke:url(#bridge-brand-line)}
  .bridge-dot{filter:drop-shadow(0 0 10px rgba(255,255,255,.55))}
  .bridge-dot-green{fill:#18cf62}
  .bridge-dot-blue{fill:#2b7cff}
  .bridge-dot-purple{fill:#8457ff}
  .bridge-node{
    position:absolute;
    z-index:3;
  }
  .bridge-node-card{
    display:flex;
    align-items:center;
    gap:7px;
    min-height:48px;
    padding:7px 10px;
    border-radius:15px;
    background:rgba(255,255,255,.88);
    border:1px solid rgba(255,255,255,.72);
    box-shadow:0 12px 28px rgba(55,73,64,.07), 0 2px 0 rgba(255,255,255,.72) inset;
    backdrop-filter:blur(8px);
    -webkit-backdrop-filter:blur(8px);
  }
  .bridge-node-icon{
    width:32px;
    height:32px;
    border-radius:11px;
    display:grid;
    place-items:center;
    flex-shrink:0;
    box-shadow:inset 0 1px 0 rgba(255,255,255,.65);
  }
  .bridge-node-icon svg{width:16px;height:16px}
  .bridge-node-icon-green{background:rgba(24,207,98,.12);color:#14c85d}
  .bridge-node-icon-blue{background:rgba(43,124,255,.12);color:#2b7cff}
  .bridge-node-icon-purple{background:rgba(132,87,255,.12);color:#8457ff}
  .bridge-node-copy{
    display:grid;
    gap:3px;
    min-width:0;
  }
  .bridge-node-title{
    font-family:${FONTS.display};
    font-size:clamp(10.5px, .84vw, 12.5px);
    line-height:1.05;
    letter-spacing:-.04em;
    color:#16234d;
    font-weight:600;
    white-space:nowrap;
  }
  .bridge-node-subtitle{
    font-family:${FONTS.text};
    font-size:clamp(7.75px, .58vw, 9px);
    line-height:1.15;
    letter-spacing:-.02em;
    color:#2667db;
    white-space:nowrap;
  }
  .bridge-node-wide .bridge-node-card{min-width:min(100%, 178px)}
  .bridge-node-wide-lg .bridge-node-card{min-width:min(100%, 238px)}
  .bridge-node-schools{top:11.7%;left:4.4%;width:15.6%}
  .bridge-node-universities{top:29.2%;left:4.4%;width:15.6%}
  .bridge-node-organizations{top:47.6%;left:4.4%;width:15.6%}
  .bridge-node-foundations{top:64.9%;left:4.4%;width:15.6%}
  .bridge-node-verification{top:3.8%;left:50%;transform:translateX(-50%);width:16.8%}
  .bridge-node-analytics{top:11.7%;right:4.4%;width:15.6%}
  .bridge-node-portfolio{top:29.2%;right:4.4%;width:15.6%}
  .bridge-node-opportunities{top:47.6%;right:4.4%;width:15.6%}
  .bridge-node-global{top:64.9%;right:4.4%;width:15.6%}
  .bridge-node-secure{left:50%;bottom:1.8%;transform:translateX(-50%);width:21.5%}
  .bridge-center-node{
    position:absolute;
    left:50%;
    top:50.5%;
    width:23.5%;
    transform:translate(-50%, -50%);
    z-index:2;
  }
  .bridge-center-orbit{
    position:relative;
    width:100%;
    aspect-ratio:1 / 1;
    display:grid;
    place-items:center;
  }
  .bridge-center-ring{
    position:absolute;
    border-radius:50%;
    border:1.5px solid rgba(211,220,249,.58);
    box-shadow:inset 0 1px 0 rgba(255,255,255,.45);
  }
  .bridge-center-ring-outer{
    inset:5%;
    background:radial-gradient(circle at 50% 50%, rgba(255,255,255,.28), rgba(255,255,255,0) 72%);
  }
  .bridge-center-ring-mid{inset:13%}
  .bridge-center-ring-inner{inset:21%}
  .bridge-center-core{
    position:relative;
    z-index:2;
    width:58%;
    aspect-ratio:1 / 1;
    border-radius:50%;
    display:grid;
    place-items:center;
    background:rgba(255,255,255,.72);
    border:1px solid rgba(255,255,255,.72);
    box-shadow:0 20px 52px rgba(56,72,97,.08), inset 0 1px 0 rgba(255,255,255,.75);
  }
  .bridge-center-logo{
    width:62%;
    height:auto;
    display:block;
    object-fit:contain;
    filter:drop-shadow(0 10px 24px rgba(64,91,120,.08));
  }
  .how-shell{display:grid;grid-template-columns:minmax(320px,.92fr) minmax(0,1.08fr);gap:18px;align-items:stretch}
  .how-it-works-section{--section-space:var(--section-space-md)}
  .how-story-reveal{height:100%}
  .how-story{display:flex;flex-direction:column;justify-content:flex-start;min-height:100%;min-height:560px}
  .how-story-content{position:relative;z-index:2;max-width:540px;padding-top:20px;padding-bottom:320px}
  .how-story-scene{position:absolute;left:0;right:0;bottom:0;height:348px;z-index:1;pointer-events:none;display:flex;align-items:flex-end;justify-content:center;padding:0 12px;overflow:visible}
  .how-story-scene-glow{position:absolute;left:6%;right:6%;bottom:4%;height:76%;border-radius:50%;background:radial-gradient(circle at 50% 55%, rgba(62,206,93,.14), rgba(0,118,250,.07) 34%, rgba(159,109,255,.07) 58%, transparent 78%);filter:blur(26px);opacity:.8}
  .how-story-scene-image{position:relative;width:min(114%,700px);max-width:none;height:min(100%,344px);display:block;object-fit:contain;object-position:center bottom;transform:translateX(1.5%);filter:drop-shadow(0 22px 34px rgba(78,94,86,.1))}
  .how-grid{position:relative;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr));gap:16px 18px;align-items:stretch;height:100%;min-height:560px;padding:18px 18px 18px 22px}
  .how-grid::before{content:"";position:absolute;inset:14% 10% 14% 10%;border-radius:52px;background:radial-gradient(circle at 50% 50%, rgba(111,251,190,.10), transparent 74%);pointer-events:none;filter:blur(22px)}
  .how-card-reveal{display:flex;width:100%;height:100%}
  .how-card-reveal:nth-child(2),.how-card-reveal:nth-child(4){height:calc(100% - 22px);margin-top:22px;align-self:start}
  .how-card-reveal > *{width:100%}
  .how-card{display:flex;flex-direction:column;justify-content:flex-start;height:100%;min-height:0;transition:transform .34s cubic-bezier(.16,1,.3,1),box-shadow .34s cubic-bezier(.16,1,.3,1),border-color .34s cubic-bezier(.16,1,.3,1),background .34s cubic-bezier(.16,1,.3,1);box-shadow:0 18px 36px rgba(78,94,86,.08)}
  .how-card:hover{transform:translateY(-4px);border-color:rgba(62,206,93,.28);background:linear-gradient(180deg, rgba(255,255,255,.42), rgba(255,255,255,.23));box-shadow:0 24px 52px rgba(0,118,250,.10)}
  .how-card::before{content:"";position:absolute;inset:auto -14% -28% auto;width:160px;height:160px;border-radius:50%;background:radial-gradient(circle, rgba(159,109,255,.14), transparent 70%);opacity:.8;pointer-events:none}
  .how-card-number{position:absolute;top:10px;right:14px;font-family:${FONTS.display};font-size:52px;line-height:1;color:rgba(15,29,23,.06);letter-spacing:-1.6px;font-weight:600;pointer-events:none}
  .how-card-top{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px;position:relative;z-index:1}
  .how-card-step{display:inline-flex;align-items:center;min-height:24px;padding:0 9px;border-radius:999px;background:rgba(255,255,255,.42);border:1px solid rgba(255,255,255,.32);color:var(--brand-ink);font-family:${FONTS.mono};font-size:9.5px;letter-spacing:1px}
  .how-card-icon{width:36px;height:36px;border-radius:12px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.45);border:1px solid rgba(255,255,255,.5);box-shadow:0 12px 24px rgba(79,99,90,.08)}
  .schools-folder-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;align-items:stretch;max-width:var(--layout-grid-max-width);margin:0 auto}
  .schools-section{
    position:relative;
    overflow:visible;
  }
  .schools-section::before{
    content:"";
    position:absolute;
    left:0;
    right:0;
    top:0;
    height:180px;
    pointer-events:none;
    background:linear-gradient(180deg, rgba(244,240,234,.08) 0%, rgba(16,16,16,0) 100%);
    z-index:0;
  }
  .schools-section::after{
    content:"";
    position:absolute;
    left:0;
    right:0;
    bottom:0;
    height:180px;
    pointer-events:none;
    background:linear-gradient(180deg, rgba(16,16,16,0) 0%, rgba(16,16,16,.24) 50%, rgba(244,240,234,.06) 100%);
    z-index:0;
  }
  .features-section{--section-space:var(--section-space-md)}
  .features-section .sect{padding-top:72px}
  .features-header{
    display:grid;
    gap:0;
    justify-items:start;
    margin-bottom:42px;
  }
  .features-intro{
    display:grid;
    grid-template-columns:minmax(0,1fr) minmax(300px,.52fr);
    gap:24px;
    align-items:end;
    margin-bottom:30px;
  }
  .features-intro-copy{
    display:grid;
    align-content:start;
  }
  .features-intro-note{
    display:grid;
    gap:10px;
    padding:22px 22px 20px;
    border-radius:24px;
    border:1px solid rgba(255,255,255,.42);
    box-shadow:0 18px 42px rgba(67,84,77,.06);
  }
  .features-intro-label{
    display:inline-flex;
    align-items:center;
    width:max-content;
    min-height:28px;
    padding:0 10px;
    border-radius:999px;
    background:rgba(255,255,255,.46);
    border:1px solid rgba(255,255,255,.52);
    font-family:${FONTS.mono};
    font-size:10.5px;
    letter-spacing:.1em;
    text-transform:uppercase;
    color:rgba(16,33,25,.64);
  }
  .features-intro-copytext{
    font-family:${FONTS.text};
    font-size:14.5px;
    line-height:1.64;
    letter-spacing:-.014em;
    color:var(--brand-ink-soft);
  }
  .features-collage-shell{
    position:relative;
    overflow:visible;
    width:min(100%, 1108px);
    margin:0 auto;
    padding:0;
    border:none;
    box-shadow:none;
    background:none;
    backdrop-filter:none;
    -webkit-backdrop-filter:none;
    isolation:isolate;
  }
  .features-collage-shell::before,
  .features-collage-shell::after{content:none}
  .features-collage-canvas{
    position:relative;
    z-index:1;
    display:grid;
    grid-template-columns:minmax(0,1.2fr) minmax(0,.76fr) minmax(0,.8fr);
    grid-template-areas:
      "discovery discovery logging"
      "verification portfolio portfolio"
      "ai ai timeline";
    column-gap:10px;
    row-gap:10px;
    max-width:1048px;
    min-height:auto;
    margin:0 auto;
    align-items:start;
  }
  .features-collage-spot{
    position:relative;
    min-width:0;
  }
  .features-collage-sequence-stage{
    width:100%;
    height:100%;
    transform-origin:50% 50%;
  }
  .features-collage-spot-discovery{
    grid-area:discovery;
    width:100%;
    z-index:5;
    align-self:stretch;
  }
  .features-collage-spot-logging{
    grid-area:logging;
    width:100%;
    margin-top:0;
    z-index:4;
  }
  .features-collage-spot-verification{
    grid-area:verification;
    width:100%;
    z-index:3;
    align-self:stretch;
  }
  .features-collage-spot-portfolio{
    grid-area:portfolio;
    width:100%;
    z-index:3;
  }
  .features-collage-spot-timeline{
    grid-area:timeline;
    width:100%;
    justify-self:stretch;
    margin-top:0;
    z-index:2;
    align-self:stretch;
  }
  .features-collage-spot-ai{
    grid-area:ai;
    width:100%;
    margin-top:0;
    z-index:2;
  }
  .features-collage-tilt{
    position:relative;
    transform-origin:center center;
  }
  .features-collage-tilt-discovery{transform:none}
  .features-collage-tilt-verification{transform:none}
  .features-collage-tilt-logging{transform:none}
  .features-collage-tilt-portfolio{transform:none}
  .features-collage-tilt-timeline{transform:none}
  .features-collage-tilt-ai{transform:none}
  .features-collage-card{
    position:relative;
    width:100%;
    height:auto;
    overflow:hidden;
    border-radius:28px;
    animation:featuresCardFloat var(--features-float-duration,16s) ease-in-out infinite;
    animation-delay:var(--features-float-delay,0s);
    transform:translateZ(0);
    will-change:transform;
  }
  .features-collage-image{
    width:100%;
    height:auto;
    display:block;
    object-fit:contain;
    transform-origin:top center;
    border-radius:28px;
    box-shadow:var(--features-card-shadow, 0 28px 60px rgba(16,33,25,.12));
  }
  .features-collage-spot-discovery.features-collage-sequence-stage,
  .features-collage-spot-verification.features-collage-sequence-stage,
  .features-collage-spot-timeline.features-collage-sequence-stage{
    height:100%;
  }
  .features-collage-spot-discovery .features-collage-tilt,
  .features-collage-spot-verification .features-collage-tilt,
  .features-collage-spot-timeline .features-collage-tilt{
    height:100%;
  }
  .features-collage-spot-discovery .features-collage-card,
  .features-collage-spot-verification .features-collage-card,
  .features-collage-spot-timeline .features-collage-card{
    height:100%;
  }
  .features-collage-image-discovery{
    height:100%;
    object-fit:fill;
    transform:scale(1.012,1.075);
  }
  .features-collage-image-verification{
    height:100%;
    object-fit:fill;
    transform:scale(1.014,1.11);
  }
  .features-collage-image-logging{transform:scale(1.012)}
  .features-collage-image-portfolio{transform:scale(1.01)}
  .features-collage-image-timeline{
    height:100%;
    object-fit:fill;
    transform:scale(1.014,1.085);
  }
  .features-collage-image-ai{transform:scale(1.01)}
  @keyframes featuresCardFloat{
    0%,100%{transform:translate3d(0,0,0)}
    50%{transform:translate3d(0,-8px,0)}
  }
  .sparkles-field{
    position:absolute;
    inset:0;
    overflow:hidden;
    pointer-events:none;
    color:var(--sparkles-color, #67B97D);
    opacity:var(--sparkles-opacity, .5);
  }
  .sparkles-dot{
    position:absolute;
    top:var(--sparkle-top);
    left:var(--sparkle-left);
    width:var(--sparkles-size, 2px);
    height:var(--sparkles-size, 2px);
    border-radius:999px;
    background:currentColor;
    box-shadow:0 0 14px currentColor;
    opacity:.72;
    transform:translate3d(-50%, -50%, 0) scale(var(--sparkle-scale, 1));
    animation:sparkleTwinkle 4.8s ease-in-out infinite;
    animation-delay:var(--sparkle-delay, 0s);
  }
  .sparkles-field-reduced .sparkles-dot{animation:none!important}
  @keyframes sparkleTwinkle{
    0%,100%{opacity:.25;transform:translate3d(-50%, -50%, 0) scale(calc(var(--sparkle-scale, 1) * .72))}
    45%{opacity:.9;transform:translate3d(-50%, -50%, 0) scale(calc(var(--sparkle-scale, 1) * 1.2))}
    70%{opacity:.45}
  }
  .infinite-slider{
    width:100%;
    overflow:hidden;
    min-width:0;
  }
  .infinite-slider-track{
    display:flex;
    width:max-content;
    gap:var(--slider-gap, 16px);
    animation:infiniteSlider var(--slider-duration, 30s) linear infinite;
    will-change:transform;
  }
  .infinite-slider-track-reverse{
    animation-name:infiniteSliderReverse;
  }
  .progressive-blur{
    position:absolute;
    pointer-events:none;
    z-index:3;
  }
  .progressive-blur-left,
  .progressive-blur-right{
    top:0;
    bottom:0;
    width:min(18vw, 240px);
    backdrop-filter:blur(2px);
    -webkit-backdrop-filter:blur(2px);
  }
  .progressive-blur-left{
    left:0;
    background:linear-gradient(90deg, rgba(247,247,242,1), rgba(247,247,242,.78) 38%, rgba(247,247,242,0));
    mask-image:linear-gradient(90deg, #000, rgba(0,0,0,.72) 52%, transparent);
  }
  .progressive-blur-right{
    right:0;
    background:linear-gradient(270deg, rgba(247,247,242,1), rgba(247,247,242,.78) 38%, rgba(247,247,242,0));
    mask-image:linear-gradient(270deg, #000, rgba(0,0,0,.72) 52%, transparent);
  }
  @keyframes infiniteSlider{
    from{transform:translate3d(0,0,0)}
    to{transform:translate3d(calc(-50% - var(--slider-gap, 16px) / 2),0,0)}
  }
  @keyframes infiniteSliderReverse{
    from{transform:translate3d(calc(-50% - var(--slider-gap, 16px) / 2),0,0)}
    to{transform:translate3d(0,0,0)}
  }
  .comparison-section{--section-space:var(--section-space-md)}
  .comparison-shell{
    display:grid;
    grid-template-columns:minmax(0,.88fr) minmax(0,1.12fr);
    gap:28px;
    align-items:start;
  }
  .comparison-copy{
    display:grid;
    gap:0;
    align-content:start;
    padding-top:8px;
  }
  .comparison-panels{
    align-items:start;
  }
  .comparison-card{
    position:relative;
    overflow:hidden;
    box-shadow:0 18px 42px rgba(69,86,78,.08);
  }
  .comparison-card::before{
    content:"";
    position:absolute;
    inset:auto -16% -24% auto;
    width:180px;
    height:180px;
    border-radius:50%;
    pointer-events:none;
    opacity:.75;
  }
  .comparison-card-muted{margin-top:26px}
  .comparison-card-muted::before{background:radial-gradient(circle, rgba(216,106,106,.14), transparent 72%)}
  .comparison-card-positive::before{background:radial-gradient(circle, rgba(103,185,125,.18), transparent 72%)}
  .audience-strip-section{
    --section-space:78px;
    position:relative;
    max-width:min(var(--layout-max-width), 1180px);
    overflow:visible;
    text-align:center;
    isolation:isolate;
  }
  .audience-strip-bg{
    position:absolute;
    inset:12px var(--layout-gutter) 0 var(--layout-gutter);
    min-height:300px;
    border-radius:42px;
    pointer-events:none;
    background:
      radial-gradient(circle at 50% 100%, rgba(103,185,125,.14), transparent 34%),
      radial-gradient(circle at 26% 62%, rgba(0,118,250,.08), transparent 26%),
      radial-gradient(circle at 76% 58%, rgba(159,109,255,.10), transparent 28%),
      linear-gradient(180deg, rgba(255,255,255,.20), rgba(255,255,255,.03));
    z-index:0;
  }
  .audience-strip-bg::after{display:none}
  .audience-strip-sparkles{mix-blend-mode:multiply}
  .audience-strip-sparkles-green{inset:0 32% 18% 18%}
  .audience-strip-sparkles-blue{inset:14% 0 16% 44%}
  .audience-strip-sparkles-purple{inset:24% 14% 0 10%}
  .audience-strip-copy{
    position:relative;
    z-index:1;
    max-width:820px;
    margin:0 auto 34px;
  }
  .audience-strip-eyebrow{
    margin-bottom:12px;
    font-size:11px;
    font-weight:700;
    letter-spacing:.16em;
    text-transform:uppercase;
    color:rgba(16,33,25,.55);
  }
  .audience-strip-title{
    margin:0 auto;
    max-width:800px;
    font-size:clamp(38px, 4.7vw, 62px);
    line-height:1.08;
    letter-spacing:-.045em;
    word-spacing:.045em;
    color:var(--brand-ink);
    font-weight:650;
    padding-bottom:.08em;
    text-wrap:balance;
  }
  .audience-slider-card{
    position:relative;
    z-index:1;
    overflow:hidden;
    width:100vw;
    max-width:100vw;
    margin-left:calc(50% - 50vw);
    margin-right:calc(50% - 50vw);
    padding:8px 0 12px;
    border-radius:0;
    border:0;
    background:transparent;
    box-shadow:none;
    backdrop-filter:none;
    -webkit-backdrop-filter:none;
  }
  .audience-slider-row{
    position:relative;
    z-index:1;
  }
  .audience-slider-row + .audience-slider-row{
    margin-top:18px;
  }
  .audience-slider-row-secondary{
    opacity:.78;
  }
  .audience-logo-item{
    display:inline-flex;
    align-items:center;
    gap:12px;
    min-height:54px;
    padding:0;
    border-radius:999px;
    background:transparent;
    border:0;
    box-shadow:none;
    color:rgba(16,33,25,.84);
    font-family:${FONTS.text};
    font-size:17px;
    font-weight:720;
    letter-spacing:-.025em;
    white-space:nowrap;
    text-shadow:0 1px 0 rgba(255,255,255,.52);
  }
  .audience-logo-mark{
    width:42px;
    height:42px;
    border-radius:14px;
    display:grid;
    place-items:center;
    flex-shrink:0;
    overflow:visible;
    background:linear-gradient(180deg, rgba(255,255,255,.70), rgba(255,255,255,.34));
    border:1px solid rgba(255,255,255,.66);
    box-shadow:0 10px 24px rgba(42,62,54,.12), inset 0 1px 0 rgba(255,255,255,.72);
  }
  .audience-logo-mark svg{
    width:20px;
    height:20px;
    display:block;
    filter:drop-shadow(0 1px 0 rgba(255,255,255,.55));
  }
  .audience-logo-mark-green{
    color:var(--brand-green-deep);
    box-shadow:0 10px 24px rgba(61,139,83,.12), inset 0 1px 0 rgba(255,255,255,.78);
  }
  .audience-logo-mark-blue{
    color:var(--brand-blue);
    box-shadow:0 10px 24px rgba(0,118,250,.12), inset 0 1px 0 rgba(255,255,255,.78);
  }
  .audience-logo-mark-purple{
    color:var(--brand-purple);
    box-shadow:0 10px 24px rgba(159,109,255,.12), inset 0 1px 0 rgba(255,255,255,.78);
  }
  .audience-strip-horizon{
    display:none;
  }
  .audience-section{
    --section-space:var(--section-space-md);
    position:relative;
    max-width:min(var(--layout-max-width), 1280px);
    overflow:hidden;
  }
  .audience-background{
    position:absolute;
    inset:16px var(--layout-gutter) 0 var(--layout-gutter);
    border-radius:42px;
    pointer-events:none;
    background:
      radial-gradient(circle at 18% 22%, rgba(103,185,125,.14), transparent 28%),
      radial-gradient(circle at 76% 18%, rgba(0,118,250,.10), transparent 28%),
      radial-gradient(circle at 66% 82%, rgba(159,109,255,.11), transparent 30%),
      linear-gradient(180deg, rgba(255,255,255,.22), rgba(255,255,255,.05));
    filter:saturate(112%);
    z-index:0;
  }
  .audience-background::after{
    content:"";
    position:absolute;
    left:50%;
    bottom:-34%;
    width:120%;
    aspect-ratio:1 / .36;
    transform:translateX(-50%);
    border-radius:50%;
    border-top:1px solid rgba(22,35,77,.08);
    background:linear-gradient(180deg, rgba(255,255,255,.82), rgba(255,255,255,.08) 56%, transparent 100%);
    box-shadow:0 -18px 70px rgba(103,185,125,.08);
  }
  .audience-sparkles{mix-blend-mode:multiply}
  .audience-sparkles-green{inset:0 40% 22% 0}
  .audience-sparkles-blue{inset:6% 0 18% 48%}
  .audience-sparkles-purple{inset:28% 8% 0 28%}
  .audience-shell{
    position:relative;
    z-index:1;
    display:grid;
    grid-template-columns:minmax(0,.92fr) minmax(320px,.72fr);
    gap:28px;
    align-items:end;
    margin-bottom:32px;
  }
  .audience-copy{
    display:grid;
    align-content:start;
    max-width:680px;
  }
  .audience-eyebrow{
    margin-bottom:14px;
    font-size:11px;
    font-weight:700;
    letter-spacing:.14em;
    text-transform:uppercase;
    color:rgba(16,33,25,.58);
  }
  .audience-title{
    max-width:670px;
    margin-bottom:18px;
    font-size:clamp(42px, 5vw, 66px);
    font-weight:650;
    line-height:.98;
    letter-spacing:-.06em;
  }
  .audience-lead{
    max-width:580px;
    margin-bottom:0;
    font-size:15.5px;
    line-height:1.68;
    letter-spacing:-.014em;
    color:var(--brand-ink-soft);
  }
  .audience-system-wrap{height:100%}
  .audience-system-card{
    position:relative;
    min-height:220px;
    height:100%;
    overflow:hidden;
    border-radius:32px;
    border:1px solid rgba(255,255,255,.54);
    background:rgba(255,255,255,.34);
    box-shadow:var(--shadow-surface), inset 0 1px 0 rgba(255,255,255,.56);
    backdrop-filter:blur(20px) saturate(142%);
    -webkit-backdrop-filter:blur(20px) saturate(142%);
    display:grid;
    align-content:center;
    padding:28px;
  }
  .audience-system-orbit{
    position:absolute;
    inset:18px;
    border-radius:999px;
    background:
      radial-gradient(circle at center, rgba(255,255,255,.78) 0 22%, rgba(255,255,255,0) 23%),
      repeating-radial-gradient(circle at center, rgba(103,185,125,.16) 0 1px, transparent 1px 34px);
    opacity:.72;
    mask-image:radial-gradient(circle at center, transparent 0 16%, #000 17% 64%, transparent 65%);
  }
  .audience-system-core{
    position:relative;
    z-index:1;
    display:flex;
    align-items:center;
    gap:14px;
    max-width:360px;
  }
  .audience-core-icon{
    width:54px;
    height:54px;
    border-radius:18px;
    display:grid;
    place-items:center;
    color:#fff;
    background:linear-gradient(135deg, var(--brand-green), var(--brand-blue) 52%, var(--brand-purple));
    box-shadow:0 18px 38px rgba(0,118,250,.18);
    flex-shrink:0;
  }
  .audience-core-icon svg{width:25px;height:25px}
  .audience-core-label{
    font-family:${FONTS.mono};
    font-size:10px;
    letter-spacing:.12em;
    text-transform:uppercase;
    color:rgba(16,33,25,.55);
    margin-bottom:5px;
  }
  .audience-core-title{
    font-family:${FONTS.display};
    font-size:22px;
    line-height:1.05;
    letter-spacing:-.045em;
    color:var(--brand-ink);
    font-weight:650;
  }
  .audience-system-stats{
    position:relative;
    z-index:1;
    display:flex;
    flex-wrap:wrap;
    gap:8px;
    margin-top:24px;
  }
  .audience-system-stats span{
    display:inline-flex;
    align-items:center;
    min-height:30px;
    padding:0 11px;
    border-radius:999px;
    background:rgba(255,255,255,.52);
    border:1px solid rgba(255,255,255,.58);
    font-family:${FONTS.text};
    font-size:12px;
    font-weight:650;
    letter-spacing:-.02em;
    color:rgba(16,33,25,.7);
  }
  .audience-grid{
    position:relative;
    z-index:1;
    display:grid;
    grid-template-columns:repeat(6, minmax(0, 1fr));
    gap:12px;
    align-items:stretch;
  }
  .audience-card-wrap{
    min-width:0;
    height:100%;
    grid-column:span 2;
  }
  .audience-card{
    position:relative;
    height:100%;
    min-height:212px;
    overflow:hidden;
    border-radius:28px;
    padding:22px;
    border:1px solid rgba(255,255,255,.52);
    background:rgba(255,255,255,.36);
    box-shadow:0 18px 42px rgba(62,82,72,.075), inset 0 1px 0 rgba(255,255,255,.55);
    backdrop-filter:blur(18px) saturate(138%);
    -webkit-backdrop-filter:blur(18px) saturate(138%);
    transition:transform .34s var(--motion-ease-soft), box-shadow .34s var(--motion-ease-soft), border-color .34s var(--motion-ease-soft);
  }
  .audience-card::before{
    content:"";
    position:absolute;
    inset:auto -24% -40% auto;
    width:210px;
    height:210px;
    border-radius:50%;
    pointer-events:none;
    opacity:.72;
  }
  .audience-card-green::before{background:radial-gradient(circle, rgba(103,185,125,.18), transparent 72%)}
  .audience-card-blue::before{background:radial-gradient(circle, rgba(0,118,250,.15), transparent 72%)}
  .audience-card-purple::before{background:radial-gradient(circle, rgba(159,109,255,.16), transparent 72%)}
  .audience-card:hover{
    transform:translateY(-4px);
    border-color:rgba(255,255,255,.78);
    box-shadow:0 26px 62px rgba(62,82,72,.11), inset 0 1px 0 rgba(255,255,255,.72);
  }
  .audience-card-top{
    position:relative;
    z-index:1;
    display:flex;
    justify-content:space-between;
    align-items:flex-start;
    gap:14px;
    margin-bottom:24px;
  }
  .audience-icon{
    width:44px;
    height:44px;
    display:grid;
    place-items:center;
    border-radius:15px;
    box-shadow:inset 0 1px 0 rgba(255,255,255,.7);
  }
  .audience-icon svg{width:21px;height:21px}
  .audience-icon-green{color:var(--brand-green-deep);background:rgba(103,185,125,.14)}
  .audience-icon-blue{color:var(--brand-blue);background:rgba(0,118,250,.12)}
  .audience-icon-purple{color:var(--brand-purple);background:rgba(159,109,255,.13)}
  .audience-index{
    font-family:${FONTS.mono};
    font-size:11px;
    letter-spacing:.08em;
    color:rgba(16,33,25,.34);
  }
  .audience-card-eyebrow{
    position:relative;
    z-index:1;
    font-family:${FONTS.mono};
    font-size:10px;
    letter-spacing:.1em;
    text-transform:uppercase;
    color:rgba(16,33,25,.52);
    margin-bottom:10px;
  }
  .audience-card-title{
    position:relative;
    z-index:1;
    font-family:${FONTS.display};
    font-size:clamp(24px, 2.6vw, 34px);
    line-height:1;
    letter-spacing:-.055em;
    color:var(--brand-ink);
    font-weight:650;
    margin-bottom:12px;
  }
  .audience-card-copy{
    position:relative;
    z-index:1;
    max-width:420px;
    font-family:${FONTS.text};
    font-size:13.5px;
    line-height:1.56;
    letter-spacing:-.012em;
    color:var(--brand-ink-soft);
  }
  .audience-rail{
    position:relative;
    z-index:1;
    overflow:hidden;
    margin-top:18px;
    border-radius:24px;
    border:1px solid rgba(255,255,255,.46);
    background:rgba(255,255,255,.28);
    box-shadow:var(--shadow-soft), inset 0 1px 0 rgba(255,255,255,.46);
    backdrop-filter:blur(16px);
    -webkit-backdrop-filter:blur(16px);
  }
  .audience-rail-track{
    display:flex;
    width:max-content;
    gap:10px;
    padding:12px;
    animation:audienceRail 38s linear infinite;
  }
  .audience-rail-pill{
    display:inline-flex;
    align-items:center;
    gap:7px;
    min-height:38px;
    padding:0 14px;
    border-radius:999px;
    background:rgba(255,255,255,.58);
    border:1px solid rgba(255,255,255,.62);
    color:rgba(16,33,25,.72);
    font-family:${FONTS.text};
    font-size:13px;
    font-weight:650;
    letter-spacing:-.02em;
    white-space:nowrap;
  }
  .audience-rail-pill svg{
    width:14px;
    height:14px;
    color:var(--brand-green);
  }
  .audience-rail-fade{
    position:absolute;
    top:0;
    bottom:0;
    width:120px;
    z-index:2;
    pointer-events:none;
  }
  .audience-rail-fade-left{left:0;background:linear-gradient(90deg, rgba(247,247,242,.92), rgba(247,247,242,0))}
  .audience-rail-fade-right{right:0;background:linear-gradient(270deg, rgba(247,247,242,.92), rgba(247,247,242,0))}
  @keyframes audienceRail{
    from{transform:translate3d(0,0,0)}
    to{transform:translate3d(-50%,0,0)}
  }
  .pricing-section{--section-space:var(--section-space-md)}
  .pricing-access-section{
    --section-space:84px;
    position:relative;
  }
  .pricing-access-section::before{
    content:"";
    position:absolute;
    inset:0;
    pointer-events:none;
    background:
      radial-gradient(circle at 20% 28%, rgba(103,185,125,.07), transparent 24%),
      radial-gradient(circle at 80% 32%, rgba(159,109,255,.07), transparent 24%),
      linear-gradient(180deg, rgba(255,255,255,.24), rgba(255,255,255,.04));
    z-index:0;
  }
  .pricing-access-section > *{
    position:relative;
    z-index:1;
  }
  .pricing-access-section .pricing-access-grid{
    margin-top:0;
  }
  .pricing-access-intro{
    max-width:760px;
    margin:0 auto 52px;
    text-align:center;
  }
  .pricing-access-intro-minimal{
    margin:0 auto 30px;
  }
  .pricing-access-pill{
    display:inline-flex;
    align-items:center;
    justify-content:center;
    min-height:48px;
    padding:0 22px;
    margin-bottom:22px;
    border-radius:999px;
    background:rgba(255,255,255,.56);
    border:1px solid rgba(214,222,228,.84);
    box-shadow:0 10px 26px rgba(79,97,89,.05);
    font-family:${FONTS.mono};
    font-size:12px;
    letter-spacing:.18em;
    text-transform:uppercase;
    color:rgba(46,69,84,.76);
  }
  .pricing-access-heading{
    margin:0 auto 18px;
    max-width:720px;
    font-size:clamp(2.7rem, 4.78vw, 4.5rem);
    line-height:.995;
    letter-spacing:-.06em;
    color:#16293b;
    font-weight:600;
    text-wrap:balance;
    text-rendering:optimizeLegibility;
  }
  .pricing-access-heading-student{
    color:var(--brand-green);
  }
  .pricing-access-heading-school{
    color:#7858e8;
  }
  .pricing-access-subcopy{
    max-width:430px;
    margin:0 auto;
    font-size:14px;
    line-height:1.55;
    letter-spacing:-.02em;
    color:#6f7d91;
    text-wrap:balance;
  }
  .pricing-access-grid{
    display:grid;
    grid-template-columns:repeat(2,minmax(0,1fr));
    gap:8px;
    align-items:stretch;
    max-width:1384px;
    margin:0 auto;
  }
  .pricing-access-card{
    position:relative;
    min-width:0;
  }
  .pricing-access-card-shell{
    position:relative;
    min-height:548px;
    overflow:hidden;
    border-radius:32px;
    border:1px solid rgba(255,255,255,.52);
    box-shadow:0 24px 60px rgba(76,92,84,.08), inset 0 1px 0 rgba(255,255,255,.52);
    backdrop-filter:blur(18px) saturate(140%);
    -webkit-backdrop-filter:blur(18px) saturate(140%);
    padding:34px 32px 24px;
  }
  .pricing-access-card-student .pricing-access-card-shell{
    background:
      radial-gradient(circle at 12% 14%, rgba(255,255,255,.62), transparent 24%),
      radial-gradient(circle at 84% 82%, rgba(103,185,125,.12), transparent 26%),
      linear-gradient(135deg, #f6fbf9 0%, #eaf7f2 58%, #dff3ea 100%);
  }
  .pricing-access-card-student .pricing-access-card-shell::before{
    content:"";
    position:absolute;
    inset:auto -10% 16% 22%;
    height:220px;
    border-radius:50%;
    background:
      radial-gradient(ellipse at center, rgba(255,255,255,.4) 0%, rgba(255,255,255,.18) 46%, transparent 72%),
      linear-gradient(180deg, rgba(255,255,255,.14), transparent);
    opacity:.9;
    transform:rotate(-10deg);
    pointer-events:none;
  }
  .pricing-access-card-student .pricing-access-card-shell::after{
    content:"";
    position:absolute;
    left:-12%;
    right:-4%;
    bottom:8%;
    height:130px;
    border-radius:50%;
    border:1px solid rgba(255,255,255,.32);
    opacity:.7;
    transform:rotate(-8deg);
    pointer-events:none;
  }
  .pricing-access-card-school .pricing-access-card-shell{
    background:
      radial-gradient(circle at 86% 18%, rgba(255,255,255,.34), transparent 22%),
      radial-gradient(circle at 14% 82%, rgba(159,109,255,.1), transparent 26%),
      linear-gradient(135deg, #f4efff 0%, #ece6ff 52%, #e8ddff 100%);
  }
  .pricing-access-card-school .pricing-access-card-shell::before{
    content:"";
    position:absolute;
    inset:auto 18% 36% -8%;
    height:190px;
    border-radius:50%;
    background:
      radial-gradient(ellipse at center, rgba(255,255,255,.32) 0%, rgba(255,255,255,.14) 48%, transparent 72%),
      linear-gradient(180deg, rgba(255,255,255,.12), transparent);
    opacity:.85;
    transform:rotate(10deg);
    pointer-events:none;
  }
  .pricing-access-card-school .pricing-access-card-shell::after{
    content:"";
    position:absolute;
    left:18%;
    right:-10%;
    bottom:20%;
    height:118px;
    border-radius:50%;
    border:1px solid rgba(255,255,255,.24);
    opacity:.55;
    transform:rotate(-8deg);
    pointer-events:none;
  }
  .pricing-access-icon{
    display:grid;
    place-items:center;
    width:56px;
    height:56px;
    border-radius:18px;
    background:rgba(255,255,255,.88);
    border:1px solid rgba(255,255,255,.72);
    box-shadow:0 18px 34px rgba(81,100,90,.08), inset 0 1px 0 rgba(255,255,255,.9);
  }
  .pricing-access-card-student .pricing-access-icon{
    color:var(--brand-green);
  }
  .pricing-access-card-school .pricing-access-icon{
    color:#7355e5;
  }
  .pricing-access-copy{
    position:relative;
    z-index:2;
    max-width:238px;
    padding-top:36px;
  }
  .pricing-access-card-school .pricing-access-copy{
    max-width:248px;
  }
  .pricing-access-label{
    display:block;
    margin-bottom:14px;
    font-family:${FONTS.text};
    font-size:12px;
    font-weight:700;
    letter-spacing:.13em;
    text-transform:uppercase;
  }
  .pricing-access-card-student .pricing-access-label{color:var(--brand-green)}
  .pricing-access-card-school .pricing-access-label{color:#7355e5}
  .pricing-access-title{
    margin:0 0 16px;
    font-family:${FONTS.display};
    font-size:clamp(1.76rem, 2.24vw, 2.08rem);
    line-height:1.08;
    letter-spacing:-.046em;
    color:#182b3d;
    font-weight:580;
    text-wrap:balance;
    text-rendering:optimizeLegibility;
  }
  .pricing-access-description{
    margin:0 0 28px;
    max-width:224px;
    font-family:${FONTS.text};
    font-size:14px;
    line-height:1.62;
    letter-spacing:-.02em;
    color:#667487;
  }
  .pricing-access-card-school .pricing-access-description{
    max-width:236px;
  }
  .pricing-access-cta{
    display:inline-flex;
    align-items:center;
    justify-content:center;
    gap:12px;
    min-height:52px;
    padding:0 24px;
    border-radius:999px;
    text-decoration:none;
    font-family:${FONTS.text};
    font-size:15px;
    font-weight:600;
    letter-spacing:-.02em;
    transition:transform .28s var(--motion-ease-premium), box-shadow .28s ease;
  }
  .pricing-access-cta:hover{
    transform:translateY(-2px);
  }
  .pricing-access-cta-student{
    background:linear-gradient(135deg, var(--brand-green-deep), var(--brand-green));
    color:#fff;
    box-shadow:0 18px 38px rgba(74,143,97,.18);
  }
  .pricing-access-cta-school{
    background:linear-gradient(135deg, #6040d8, #8355ea);
    color:#fff;
    box-shadow:0 18px 38px rgba(99,71,219,.18);
  }
  .pricing-preview-wrap{
    position:absolute;
    inset:0;
    z-index:1;
    pointer-events:none;
  }
  .pricing-preview-wrap-student{
    inset:24px 18px 10px 50%;
  }
  .pricing-preview-wrap-school{
    inset:20px 16px 10px 52%;
  }
  .pricing-floating-chip{
    position:absolute;
    display:grid;
    place-items:center;
    width:44px;
    height:44px;
    border-radius:14px;
    background:rgba(255,255,255,.84);
    border:1px solid rgba(255,255,255,.74);
    box-shadow:0 14px 26px rgba(74,88,86,.07), inset 0 1px 0 rgba(255,255,255,.92);
    color:inherit;
    z-index:0;
  }
  .pricing-preview-wrap-student .pricing-floating-chip{color:var(--brand-green)}
  .pricing-preview-wrap-school .pricing-floating-chip{color:#7858e8}
  .pricing-preview-wrap-student .pricing-floating-chip-top{top:8px;right:4px}
  .pricing-preview-wrap-student .pricing-floating-chip-left{left:0;bottom:6px}
  .pricing-preview-wrap-student .pricing-floating-chip-bottom{right:0;bottom:2px}
  .pricing-preview-wrap-school .pricing-floating-chip-bottom-left{left:0;bottom:2px}
  .pricing-preview-wrap-school .pricing-floating-chip-bottom-right{right:0;bottom:2px}
  .pricing-student-panel,
  .pricing-school-panel{
    position:absolute;
    border-radius:30px;
    background:rgba(255,255,255,.9);
    border:1px solid rgba(232,236,240,.8);
    box-shadow:0 28px 56px rgba(74,88,86,.12);
    overflow:hidden;
    color:#152235;
    transform-origin:100% 0%;
    z-index:1;
  }
  .pricing-student-panel{
    top:20px;
    right:4px;
    width:min(100%, 272px);
    min-width:0;
    padding:12px 12px 13px;
    transform:rotate(4deg);
  }
  .pricing-school-panel{
    top:14px;
    right:4px;
    width:min(100%, 286px);
    min-width:0;
    padding:11px 11px 13px;
    transform:rotate(3.2deg);
  }
  .pricing-panel-topbar{
    margin-bottom:10px;
  }
  .pricing-panel-brand{
    display:inline-flex;
    align-items:center;
    gap:7px;
    font-family:${FONTS.text};
    font-size:11px;
    font-weight:600;
    color:#25354c;
  }
  .pricing-student-overview{
    display:grid;
    grid-template-columns:1.02fr 1.2fr;
    gap:8px;
    margin-bottom:10px;
  }
  .pricing-progress-card,
  .pricing-activity-card,
  .pricing-project-card,
  .pricing-school-chart,
  .pricing-school-verify,
  .pricing-school-submissions,
  .pricing-stat-tile{
    background:#fff;
    border:1px solid #edf1f5;
    border-radius:18px;
    box-shadow:0 8px 18px rgba(108,121,124,.05);
  }
  .pricing-progress-card{
    padding:11px 9px 8px;
    text-align:center;
  }
  .pricing-progress-card p{
    margin-top:5px;
    font-family:${FONTS.text};
    font-size:9px;
    font-weight:600;
    color:#556378;
  }
  .pricing-donut{
    position:relative;
    display:grid;
    place-items:center;
    margin:0 auto;
    width:72px;
    height:72px;
    border-radius:50%;
    font-family:${FONTS.display};
    font-size:17px;
    font-weight:700;
    letter-spacing:-.05em;
  }
  .pricing-donut::before{
    content:"";
    position:absolute;
    inset:7px;
    border-radius:50%;
    background:#fff;
  }
  .pricing-donut span{
    position:relative;
    z-index:1;
  }
  .pricing-donut-green{
    background:conic-gradient(var(--brand-green) 0 270deg, #e7edf0 270deg 360deg);
    color:var(--brand-ink);
  }
  .pricing-donut-purple{
    width:66px;
    height:66px;
    background:conic-gradient(#7858e8 0 320deg, #ece7ff 320deg 360deg);
    color:#5c43ce;
  }
  .pricing-activity-card{
    padding:10px 9px;
  }
  .pricing-mini-heading{
    display:block;
    margin-bottom:8px;
    font-family:${FONTS.text};
    font-size:10px;
    font-weight:700;
    color:#4c5d74;
  }
  .pricing-activity-list{
    display:grid;
    gap:7px;
  }
  .pricing-activity-row{
    display:flex;
    gap:7px;
    align-items:flex-start;
  }
  .pricing-activity-icon,
  .pricing-submission-icon{
    display:grid;
    place-items:center;
    width:16px;
    height:16px;
    border-radius:5px;
    flex-shrink:0;
    background:rgba(103,185,125,.14);
    color:var(--brand-green);
  }
  .pricing-activity-row strong,
  .pricing-submission-row strong{
    display:block;
    font-family:${FONTS.text};
    font-size:9px;
    font-weight:600;
    color:#23344b;
  }
  .pricing-activity-row span,
  .pricing-submission-row span{
    display:block;
    font-family:${FONTS.text};
    font-size:8px;
    color:#7a8899;
  }
  .pricing-project-card{
    display:grid;
    grid-template-columns:80px 1fr;
    gap:8px;
    padding:10px;
  }
  .pricing-project-thumb{
    min-height:52px;
    border-radius:10px;
    background:
      linear-gradient(135deg, rgba(40,90,58,.14), rgba(103,185,125,.04)),
      url('/assets/partners/backgrounds/ngo-1.jpg') center/cover;
  }
  .pricing-project-copy{
    display:grid;
    align-content:start;
    gap:2px;
  }
  .pricing-project-copy strong{
    font-family:${FONTS.text};
    font-size:11px;
    font-weight:600;
    color:#23344b;
  }
  .pricing-project-copy span{
    font-family:${FONTS.text};
    font-size:9px;
    color:#738198;
  }
  .pricing-project-pill{
    width:max-content;
    min-height:18px;
    padding:0 6px;
    border-radius:999px;
    background:rgba(103,185,125,.14);
    color:var(--brand-green-deep);
    font-family:${FONTS.text};
    font-size:8px;
    font-weight:700;
    line-height:18px;
  }
  .pricing-progress-bar{
    position:relative;
    height:4px;
    margin-top:5px;
    border-radius:999px;
    background:#e6ebef;
    overflow:hidden;
  }
  .pricing-progress-bar span{
    position:absolute;
    inset:0 auto 0 0;
    width:60%;
    border-radius:inherit;
    background:linear-gradient(90deg, var(--brand-green), #7ad497);
  }
  .pricing-school-stats{
    display:grid;
    grid-template-columns:repeat(4,minmax(0,1fr));
    gap:6px;
    margin-bottom:8px;
  }
  .pricing-stat-tile{
    padding:9px 6px 8px;
  }
  .pricing-stat-tile strong{
    display:block;
    margin-bottom:2px;
    font-family:${FONTS.display};
    font-size:15px;
    font-weight:700;
    letter-spacing:-.05em;
    color:#22324a;
  }
  .pricing-stat-tile span{
    font-family:${FONTS.text};
    font-size:8px;
    color:#7a8899;
  }
  .pricing-school-chart{
    padding:10px;
    margin-bottom:8px;
  }
  .pricing-chart-top{
    display:flex;
    justify-content:space-between;
    gap:8px;
    margin-bottom:8px;
    font-family:${FONTS.text};
    font-size:9px;
    color:#445572;
  }
  .pricing-chart-top span:last-child{
    padding:3px 6px;
    border-radius:999px;
    background:#f3f5fb;
  }
  .pricing-chart-svg{
    display:block;
    width:100%;
    height:86px;
    color:#7858e8;
  }
  .pricing-school-lower{
    display:grid;
    grid-template-columns:78px 1fr;
    gap:8px;
  }
  .pricing-school-verify{
    padding:10px 8px 8px;
    text-align:center;
  }
  .pricing-school-verify small{
    display:block;
    margin-top:5px;
    font-family:${FONTS.text};
    font-size:9px;
    font-weight:600;
    color:#556378;
  }
  .pricing-school-submissions{
    padding:10px 9px 8px;
  }
  .pricing-submission-row{
    display:grid;
    grid-template-columns:20px minmax(0,1fr) auto;
    gap:7px;
    align-items:center;
  }
  .pricing-submission-row + .pricing-submission-row{
    margin-top:7px;
  }
  .pricing-submission-row em{
    display:inline-flex;
    align-items:center;
    min-height:18px;
    padding:0 6px;
    border-radius:999px;
    font-family:${FONTS.text};
    font-size:8px;
    font-style:normal;
    font-weight:700;
    color:#5e6d82;
    background:#f3f5f9;
  }
  .pricing-reference-grid{
    align-items:start;
  }
  .pricing-reference-card{
    position:relative;
    display:grid;
    gap:18px;
    width:100%;
  }
  .pricing-reference-visual{
    position:relative;
    width:100%;
    aspect-ratio:3 / 2;
    border-radius:30px;
    overflow:hidden;
    background:transparent;
    box-shadow:0 26px 56px rgba(77,94,86,.12);
    isolation:isolate;
  }
  .pricing-reference-visual::after{
    content:"";
    position:absolute;
    inset:0;
    border-radius:inherit;
    background:linear-gradient(180deg, rgba(255,255,255,.18), transparent 18%);
    opacity:.4;
    pointer-events:none;
  }
  .pricing-reference-visual::before{
    content:"";
    position:absolute;
    inset:10% 8% 4%;
    border-radius:26px;
    filter:blur(42px);
    opacity:.18;
    transform:translateY(5%);
    pointer-events:none;
    z-index:0;
  }
  .pricing-reference-card-student{
    --pricing-card-bg:linear-gradient(135deg, #eff8f2 0%, #dff2e8 100%);
    --pricing-card-glow:rgba(74,143,97,.34);
    --pricing-card-shadow:0 26px 56px rgba(74,143,97,.11);
    --pricing-card-mask:linear-gradient(180deg, rgba(226,244,234,.98), rgba(219,241,228,.98));
  }
  .pricing-reference-card-school{
    --pricing-card-bg:linear-gradient(135deg, #f3eeff 0%, #e6dcff 100%);
    --pricing-card-glow:rgba(101,78,205,.3);
    --pricing-card-shadow:0 26px 56px rgba(101,78,205,.11);
    --pricing-card-mask:linear-gradient(180deg, rgba(236,229,255,.98), rgba(232,223,255,.98));
  }
  .pricing-reference-card-student .pricing-reference-visual,
  .pricing-reference-card-school .pricing-reference-visual{
    background:var(--pricing-card-bg);
    box-shadow:var(--pricing-card-shadow);
  }
  .pricing-reference-card-student .pricing-reference-visual::before,
  .pricing-reference-card-school .pricing-reference-visual::before{
    background:var(--pricing-card-glow);
  }
  .pricing-reference-image{
    position:relative;
    z-index:1;
    display:block;
    width:100%;
    height:100%;
    object-fit:cover;
    transform-origin:center center;
    transition:transform .45s cubic-bezier(.22,1,.36,1), filter .45s ease;
    transform:scale(1.018);
    filter:saturate(1.025) contrast(1.015);
  }
  .pricing-reference-visual:hover .pricing-reference-image{
    transform:scale(1.028);
  }
  .pricing-reference-cta{
    position:relative;
    display:flex;
    align-items:center;
    justify-content:space-between;
    justify-self:stretch;
    gap:16px;
    width:100%;
    min-height:74px;
    padding:0 20px 0 24px;
    border-radius:24px;
    overflow:hidden;
    text-decoration:none;
    color:#fff;
    border:1px solid rgba(255,255,255,.18);
    box-shadow:0 18px 34px rgba(77,94,86,.11);
    cursor:pointer;
    isolation:isolate;
    transition:box-shadow .28s cubic-bezier(.22,1,.36,1), filter .28s cubic-bezier(.22,1,.36,1);
  }
  .pricing-reference-cta::before{
    content:"";
    position:absolute;
    inset:0;
    background:linear-gradient(135deg, rgba(255,255,255,.18), transparent 56%);
    pointer-events:none;
    z-index:0;
  }
  .pricing-reference-cta:hover{
    box-shadow:0 24px 44px rgba(77,94,86,.15);
    filter:saturate(1.04);
  }
  .pricing-reference-cta:focus-visible{
    outline:none;
    box-shadow:0 0 0 4px rgba(103,185,125,.16), 0 24px 44px rgba(77,94,86,.15);
  }
  .pricing-reference-cta-copy{
    display:grid;
    gap:2px;
    position:relative;
    z-index:1;
  }
  .pricing-reference-cta-copy strong{
    font-family:${FONTS.text};
    font-size:21px;
    font-weight:600;
    letter-spacing:-.03em;
  }
  .pricing-reference-cta-copy small{
    font-family:${FONTS.text};
    font-size:13px;
    font-weight:500;
    color:rgba(255,255,255,.82);
  }
  .pricing-reference-cta-arrow{
    display:grid;
    place-items:center;
    position:relative;
    z-index:1;
    width:44px;
    height:44px;
    border-radius:999px;
    background:rgba(255,255,255,.92);
    color:#1d2a3d;
    font-size:26px;
    line-height:1;
    flex-shrink:0;
  }
  .pricing-reference-cta-student{
    background:linear-gradient(135deg, #129557, #1ab86c);
  }
  .pricing-reference-cta-school{
    background:linear-gradient(135deg, #5f40d6, #7a55ee);
  }
  .pricing-shell{
    display:grid;
    grid-template-columns:minmax(0,1fr) minmax(280px,.48fr);
    gap:24px;
    align-items:end;
    margin-bottom:34px;
  }
  .pricing-note{
    display:grid;
    gap:10px;
    padding:22px 22px 20px;
    border-radius:24px;
    border:1px solid rgba(255,255,255,.44);
    box-shadow:0 18px 40px rgba(61,80,72,.07);
  }
  .pricing-note-label{
    display:inline-flex;
    align-items:center;
    width:max-content;
    min-height:28px;
    padding:0 10px;
    border-radius:999px;
    background:rgba(255,255,255,.42);
    border:1px solid rgba(255,255,255,.48);
    font-family:${FONTS.mono};
    font-size:10.5px;
    letter-spacing:.1em;
    text-transform:uppercase;
    color:rgba(16,33,25,.64);
  }
  .pricing-note-copy{
    font-family:${FONTS.text};
    font-size:14px;
    line-height:1.62;
    letter-spacing:-.014em;
    color:var(--brand-ink-soft);
  }
  .pricing-deck-wrap{
    position:relative;
  }
  .waitlist-section{--section-space:var(--section-space-lg)}
  .waitlist-section::before{
    content:"";
    position:absolute;
    left:0;
    right:0;
    top:-92px;
    height:160px;
    pointer-events:none;
    background:linear-gradient(180deg, rgba(244,240,234,0) 0%, rgba(244,240,234,.34) 48%, rgba(244,240,234,.10) 100%);
  }
  .contact-section{--section-space:var(--section-space-md)}
  .contact-section{position:relative}
  .contact-section::before{
    content:"";
    position:absolute;
    inset:0;
    pointer-events:none;
    background:radial-gradient(circle at 14% 18%, rgba(103,185,125,.05), transparent 18%), radial-gradient(circle at 84% 24%, rgba(159,109,255,.05), transparent 18%);
    opacity:.9;
  }
  .contact-shell{
    display:grid;
    grid-template-columns:minmax(0,.84fr) minmax(0,1.16fr);
    gap:24px;
    align-items:start;
  }
  .contact-copy{
    display:grid;
    align-content:start;
  }
  .contact-card-grid{
    align-items:stretch;
  }
  .contact-card{
    position:relative;
    overflow:hidden;
    display:grid;
    grid-template-rows:1fr auto;
    gap:20px;
    min-height:238px;
    box-shadow:0 18px 42px rgba(70,86,79,.08);
  }
  .contact-card-body{
    display:grid;
    grid-template-rows:auto 1fr;
    gap:12px;
    min-height:0;
  }
  .contact-card .card-title{
    min-height:56px;
    display:flex;
    align-items:flex-start;
  }
  .contact-card .card-copy{
    display:block;
  }
  .contact-card-action{
    width:100%;
    justify-content:center;
    align-self:end;
  }
  .contact-card::before{
    content:"";
    position:absolute;
    inset:auto -12% -18% auto;
    width:150px;
    height:150px;
    border-radius:50%;
    background:radial-gradient(circle, rgba(103,185,125,.14), transparent 72%);
    pointer-events:none;
    opacity:.7;
  }
  .legal-section{--section-space:var(--section-space-sm)}
  .legal-section .sect{padding-bottom:48px}
  .legal-section{
    position:relative;
  }
  .legal-section::before{
    content:"";
    position:absolute;
    left:0;
    right:0;
    top:-40px;
    height:120px;
    pointer-events:none;
    background:linear-gradient(180deg, rgba(244,242,236,.16) 0%, rgba(244,242,236,0) 100%);
  }
  .legal-intro{display:block;margin-bottom:30px}
  .legal-intro-copy{
    display:grid;
    align-content:start;
  }
  .legal-intro-note{
    display:grid;
    gap:10px;
    padding:22px 22px 20px;
    border-radius:24px;
    border:1px solid rgba(255,255,255,.42);
    box-shadow:var(--shadow-soft);
  }
  .legal-intro-label{
    display:inline-flex;
    align-items:center;
    width:max-content;
    min-height:28px;
    padding:0 10px;
    border-radius:999px;
    background:rgba(255,255,255,.46);
    border:1px solid rgba(255,255,255,.52);
    font-family:${FONTS.mono};
    font-size:10.5px;
    letter-spacing:.1em;
    text-transform:uppercase;
    color:rgba(16,33,25,.64);
  }
  .legal-intro-copytext{
    font-family:${FONTS.text};
    font-size:14.5px;
    line-height:1.64;
    letter-spacing:-.014em;
    color:var(--brand-ink-soft);
  }
  .footer-section{
    position:relative;
  }
  .footer-section::before{
    content:"";
    position:absolute;
    left:var(--layout-gutter);
    right:var(--layout-gutter);
    top:0;
    height:1px;
    background:linear-gradient(90deg, rgba(255,255,255,0), rgba(16,33,25,.12), rgba(255,255,255,0));
    opacity:.7;
    pointer-events:none;
  }
  .schools-cta{transition:transform 240ms cubic-bezier(.22,.61,.36,1),box-shadow 240ms cubic-bezier(.22,.61,.36,1)!important}
  .schools-cta:hover{transform:translateY(-2px) scale(1.03)!important}
  .waitlist-card{}
  .waitlist-form{}
  .waitlist-input{}
  .waitlist-button{}
  .footer-compact{}
  .footer-top{display:grid;grid-template-columns:1fr;gap:20px}
  .footer-links-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}
  .footer-bottom{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap}
  .footer-socials{display:flex;gap:10px;flex-wrap:wrap}
  .legal-card-top{display:flex;justify-content:space-between;align-items:flex-start;gap:18px}
  .legal-contact{flex-shrink:0}
  .legal-body{display:grid;gap:22px;margin-top:24px}
  .legal-list{display:grid;gap:10px;padding-left:20px;color:var(--brand-ink-soft);font-family:${FONTS.text};font-size:14px;line-height:1.7}
  .legal-summary-card{transition:transform .24s ease, box-shadow .24s ease, background .24s ease}
  .legal-summary-card:hover{transform:translateY(-3px);box-shadow:0 24px 54px rgba(70,88,80,.11);background:rgba(255,255,255,.3)}
  .legal-read-button{min-height:44px;padding:12px 18px;width:100%;justify-content:center}
  .legal-table-wrap{display:grid;gap:10px;margin-top:4px}
  .legal-table{display:grid;grid-template-columns:1.1fr .8fr 2fr 1fr;gap:12px;padding:14px 16px;border-radius:18px;background:rgba(255,255,255,.28);border:1px solid rgba(255,255,255,.34);font-family:${FONTS.text};font-size:12.5px;line-height:1.6;color:var(--brand-ink-soft)}
  .legal-table-cell{display:grid;gap:4px;min-width:0}
  .legal-cell-label{display:none;font-size:10px;font-weight:700;letter-spacing:.45px;text-transform:uppercase;color:var(--brand-green)}
  .legal-cell-value{display:block}
  .legal-table .legal-cell-value{font-weight:600;color:var(--brand-ink)}
  .legal-table .legal-table-cell:nth-child(n+2) .legal-cell-value{font-weight:400;color:var(--brand-ink-soft)}
  .legal-table-head{background:var(--brand-green-soft);color:var(--brand-green-deep);font-size:11px;font-weight:700;letter-spacing:.4px;text-transform:uppercase}
  .legal-modal-shell{position:fixed;inset:0;z-index:140;display:grid;place-items:center;padding:28px 20px;overflow-y:auto;overscroll-behavior:contain}
  .legal-modal-backdrop{position:fixed;inset:0;background:rgba(242,245,241,.86);backdrop-filter:blur(24px) saturate(120%);-webkit-backdrop-filter:blur(24px) saturate(120%)}
  .legal-modal{position:relative;z-index:1;width:min(980px,100%);max-height:min(92vh,980px);overflow:auto;padding:28px;border-radius:28px;border:1px solid rgba(255,255,255,.72);background:rgba(255,255,255,.82);box-shadow:0 34px 110px rgba(43,58,50,.18)}
  .legal-modal-head{display:flex;justify-content:space-between;align-items:flex-start;gap:22px}
  .legal-modal-actions{display:flex;align-items:center;gap:10px;flex-shrink:0}
  .legal-close-button{min-height:42px;padding:12px 18px}
  body.legal-modal-open .cookie-notice-wrap{opacity:0;pointer-events:none}
  .cookie-notice-wrap{position:fixed;left:0;right:0;bottom:20px;z-index:80;padding:0 18px;pointer-events:none}
  .cookie-notice{max-width:1080px;margin:0 auto;padding:18px 20px;border-radius:24px;display:flex;justify-content:space-between;align-items:center;gap:18px;pointer-events:auto;box-shadow:0 28px 60px rgba(63,82,74,.16)}
  .cookie-notice-actions{display:flex;align-items:center;gap:10px;flex-shrink:0}
  @media(min-width:1440px){
    :root{
      --layout-max-width:1360px;
      --layout-gutter:30px;
      --layout-grid-max-width:1320px;
      --layout-trust-max-width:1060px;
      --section-space-sm:76px;
      --section-space-md:104px;
      --section-space-lg:132px;
      --section-space-xl:168px;
    }
    .how-shell,.problem-layout-grid{gap:24px}
    .schools-folder-grid{gap:18px}
    .problem-scene-frame{border-radius:38px}
    .how-story-scene{padding:0;overflow:hidden}
    .how-story-scene-image{
      width:min(146%,928px);
      height:min(100%,356px);
      transform:translateX(0);
      clip-path:inset(0 4.4% 0 4.4%);
    }
    .features-collage-shell{width:min(100%, 1328px)}
    .features-collage-canvas{
      grid-template-columns:minmax(0,1.36fr) minmax(0,.8fr) minmax(0,.86fr);
      column-gap:16px;
      row-gap:16px;
      max-width:1294px;
    }
    .features-collage-spot-logging{margin-top:0}
    .features-collage-image-discovery{transform:scale(1.014,1.082)}
    .features-collage-image-verification{transform:scale(1.016,1.115)}
    .features-collage-image-logging{transform:scale(1.016)}
    .features-collage-image-portfolio{transform:scale(1.015)}
    .features-collage-image-timeline{transform:scale(1.016,1.092)}
    .features-collage-image-ai{transform:scale(1.015)}
  }
  @media(min-width:1680px){
    :root{
      --layout-max-width:1460px;
      --layout-gutter:40px;
      --layout-grid-max-width:1420px;
      --layout-trust-max-width:1140px;
      --section-space-sm:80px;
      --section-space-md:108px;
      --section-space-lg:138px;
      --section-space-xl:176px;
    }
    .how-shell,.problem-layout-grid{gap:26px}
    .problem-scene-frame{border-radius:40px}
    .how-story-scene{padding:0;overflow:hidden}
    .how-story-scene-image{
      width:min(152%,1008px);
      height:min(100%,360px);
      transform:translateX(0);
      clip-path:inset(0 4.8% 0 4.8%);
    }
    .features-collage-shell{width:min(100%, 1418px)}
    .features-collage-canvas{
      grid-template-columns:minmax(0,1.4fr) minmax(0,.82fr) minmax(0,.88fr);
      column-gap:18px;
      row-gap:18px;
      max-width:1382px;
    }
    .features-collage-spot-logging{margin-top:0}
    .features-collage-image-discovery{transform:scale(1.015,1.086)}
    .features-collage-image-verification{transform:scale(1.017,1.12)}
    .features-collage-image-logging{transform:scale(1.018)}
    .features-collage-image-portfolio{transform:scale(1.017)}
    .features-collage-image-timeline{transform:scale(1.017,1.096)}
    .features-collage-image-ai{transform:scale(1.017)}
  }
  @media(max-width:768px){
    .sect{padding:64px 18px}
    .flow-step + .flow-step{margin-top:-10px!important}
    .flow-step-bridge{margin-top:-16px!important}
    .flow-step-how{margin-top:-12px!important}
    .landing-band-intro::after{height:168px!important}
    .landing-band-dark::before{height:150px!important;top:-84px!important}
    .landing-band-dark::after{height:150px!important;bottom:-84px!important}
    .schools-section::before,.schools-section::after{height:120px!important}
    .bridge-shell{padding-top:0!important;padding-bottom:14px!important}
    .bridge-mobile-scene{display:block!important}
    .bridge-mobile-scene-frame{
      overflow:visible!important;
      border:none!important;
      background:none!important;
      box-shadow:none!important;
      backdrop-filter:none!important;
      -webkit-backdrop-filter:none!important;
    }
    .bridge-diagram-live{display:none!important}
    .hh{font-size:clamp(2rem,8vw,2.7rem)!important;line-height:1.04!important;letter-spacing:-1.45px!important}
    .hsub,.hero-copy{font-size:14px!important;line-height:1.55!important;margin-bottom:24px!important;max-width:480px!important}
    .hero-meta{margin-top:14px!important;font-size:11px!important}
    .section-eyebrow{margin-bottom:10px!important}
    .section-title{font-size:clamp(1.82rem,6vw,2.15rem)!important;line-height:1.1!important;letter-spacing:-1px!important;margin-bottom:14px!important}
    .section-title-lg{font-size:clamp(2rem,6.7vw,2.35rem)!important;line-height:1.06!important;letter-spacing:-1.15px!important}
    .section-lead{font-size:14px!important;line-height:1.56!important;margin-bottom:24px!important}
    .section-card{padding:21px 17px!important;border-radius:16px!important}
    .card-title{font-size:14px!important;margin-bottom:6px!important}
    .card-copy{font-size:12.6px!important;line-height:1.5!important}
    .card-icon{margin-bottom:11px!important}
    .card-icon svg,.section-card svg,.schools-icon svg,.social-pill svg{width:18px!important;height:18px!important}
    .hero-stage{min-height:90svh!important;min-height:90vh!important;padding-top:90px!important;padding-bottom:26px!important}
    .hero-card{padding:26px 21px!important;border-radius:26px!important;max-width:700px!important}
    .hero-badge{margin-bottom:18px!important}
    .hero-actions{gap:10px!important}
    .hero-actions a{padding:13px 20px!important;font-size:13.5px!important}
    .mockup-stage{padding:0 18px 76px!important}
    .mobile-mockup-card{width:256px!important;padding:16px!important;border-radius:18px!important}
    .mobile-mockup-title{font-size:14px!important}
    .mobile-mockup-meta{font-size:11px!important;margin-bottom:12px!important}
    .mobile-mockup-row{padding:8px 0!important;font-size:12.5px!important}
    .trust-shell{padding:22px 18px!important;margin-bottom:52px!important;border-radius:22px!important}
    .trust-brand{font-size:12.5px!important}
    .nav-wrap{padding:12px 18px 0!important}
    .nav-panel{padding:11px 14px!important;border-radius:20px!important}
    .nav-brandmark{gap:8px!important}
    .nav-brandmark img{width:26px!important;height:26px!important}
    .nav-brandmark span{font-size:16px!important}
    .nav-glow-menu{width:100%!important}
    .nav-toggle{width:44px!important;height:44px!important}
    .nav-toggle svg{width:16px!important;height:16px!important}
    .mobile-nav-panel{margin:8px auto 0!important;padding:14px!important;gap:10px!important;border-radius:20px!important}
    .mobile-nav-link{font-size:14px!important;padding:0 18px!important;min-height:44px!important}
    .nav-cta{padding:11px 16px!important;font-size:13px!important}
    .waitlist-card{padding:26px 18px!important;border-radius:24px!important}
    .waitlist-form{padding:6px!important}
    .waitlist-input{padding:12px 15px!important;font-size:13px!important}
    .waitlist-button{padding:12px 17px!important;font-size:13px!important}
    .problem-layout-grid{grid-template-columns:1fr!important;gap:22px!important}
    .problem-story-shell{gap:26px!important}
    .problem-story-header{grid-template-columns:1fr!important;gap:18px!important}
    .problem-story-lead{max-width:520px!important;padding-top:0!important}
    .problem-scene-shell::before{inset:5% 3% 7%!important;border-radius:30px!important}
    .problem-scene-frame{border-radius:28px!important;aspect-ratio:1881 / 836!important}
    .problem-scene-image{
      object-fit:contain!important;
      object-position:center center!important;
      transform:none!important;
    }
    .problem-story-bridge-note{grid-template-columns:auto minmax(0,1fr)!important;gap:16px!important;padding:20px 20px!important;border-radius:24px!important}
    .problem-story-bridge-divider,.problem-story-bridge-text{grid-column:2!important}
    .problem-story-bridge-divider{width:100%!important;height:1px!important;background:linear-gradient(90deg, rgba(143,115,255,0), rgba(143,115,255,.24), rgba(143,115,255,0))!important}
    .problem-story-bridge-copy strong{font-size:28px!important}
    .problem-story-bridge-text{font-size:17px!important}
    .how-shell{grid-template-columns:1fr!important;gap:16px!important}
    .how-story{padding:24px 20px!important;border-radius:24px!important;min-height:498px!important}
    .how-story-content{padding-top:18px!important;padding-bottom:268px!important}
    .how-story-scene{left:0!important;right:0!important;bottom:0!important;height:286px!important;padding:0 10px!important}
    .how-story-scene-image{width:min(114%,600px)!important;max-width:none!important;height:min(100%,282px)!important;transform:translateX(.8%)!important}
    .how-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;grid-auto-rows:auto!important;gap:12px!important;min-height:unset!important;height:auto!important;padding:0!important}
    .how-grid::before{inset:10% 4% 10% 4%!important}
    .how-card-reveal,.how-card-reveal:nth-child(odd),.how-card-reveal:nth-child(even){width:100%!important;margin-left:0!important;margin-right:0!important}
    .how-card-reveal:nth-child(1),.how-card-reveal:nth-child(2),.how-card-reveal:nth-child(3),.how-card-reveal:nth-child(4){transform:none!important;height:auto!important;margin-top:0!important}
    .how-card,.how-card:nth-child(2),.how-card:nth-child(3),.how-card:nth-child(4){transform:none!important}
    .how-card{min-height:unset!important;padding:22px 18px 20px!important;border-radius:20px!important}
    .how-card-top{margin-bottom:28px!important}
    .how-card-icon{width:40px!important;height:40px!important;border-radius:13px!important}
    .how-card-number{font-size:56px!important;top:14px!important;right:14px!important}
    .footer-compact{padding:20px 18px 18px!important;border-radius:24px!important}
    .footer-top{gap:16px!important}
    .footer-links-grid{gap:20px!important}
    .footer-socials{gap:8px!important}
    .social-pill{padding:0 12px!important;min-height:40px!important;font-size:12px!important}
    .legal-card-top{flex-direction:column!important}
    .legal-contact{width:100%!important;justify-content:center!important}
    .legal-body{gap:18px!important}
    .legal-summary-card:hover{transform:none!important}
    .legal-read-button{width:100%!important;justify-content:center!important}
    .legal-table{grid-template-columns:1fr!important;font-size:12px!important;padding:13px 14px!important}
    .legal-table-cell{gap:3px!important}
    .legal-cell-label{display:block!important}
    .legal-table-head{display:none!important}
    .legal-modal-shell{padding:16px!important}
    .legal-modal{padding:20px!important;border-radius:24px!important;max-height:min(90vh,960px)!important}
    .legal-modal-head{flex-direction:column!important}
    .legal-modal-actions{width:100%!important;flex-direction:column!important}
    .legal-modal-actions a,.legal-modal-actions button{width:100%!important;justify-content:center!important}
    .cookie-notice-wrap{bottom:14px!important;padding:0 16px!important}
    .cookie-notice{padding:15px 16px!important;border-radius:22px!important;flex-direction:column!important;align-items:flex-start!important;gap:14px!important}
    .cookie-notice-actions{width:100%!important;display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}
    .cookie-notice-actions a,.cookie-notice-actions button{width:100%!important;justify-content:center!important}
    .fg{grid-template-columns:1fr!important}
    .sg{grid-template-columns:1fr!important}
    .cg{grid-template-columns:1fr!important}
    .pg{grid-template-columns:1fr!important}
    .lggrid{grid-template-columns:1fr!important}
    .hctas{flex-direction:column!important;width:100%!important}
    .dm{display:none!important}
    .mm{display:block!important}
    .nl{display:none!important}
    .mb{display:flex!important}
    .fgrid{grid-template-columns:1fr 1fr!important}
    .schools-folder-grid{
      grid-template-columns:1fr!important;
      gap:14px!important;
      max-width:min(100%, 520px)!important;
      margin:0 auto!important;
    }
    .schg{grid-template-columns:1fr!important}
    .footer-links-grid{grid-template-columns:1fr 1fr!important}
    .footer-bottom{flex-direction:column!important;align-items:flex-start!important}
    .comparison-shell{grid-template-columns:1fr!important;gap:20px!important}
    .comparison-card-muted{margin-top:0!important}
    .audience-strip-section{--section-space:62px!important}
    .audience-strip-bg{inset:8px 12px 0 12px!important;min-height:286px!important;border-radius:30px!important}
    .audience-strip-copy{margin-bottom:22px!important}
    .audience-strip-title{font-size:clamp(2rem, 7vw, 2.9rem)!important;line-height:1.08!important;padding-bottom:.08em!important}
    .audience-slider-card{width:100vw!important;max-width:100vw!important;margin-left:calc(50% - 50vw)!important;margin-right:calc(50% - 50vw)!important;border-radius:0!important;padding:12px 0!important}
    .audience-logo-item{min-height:48px!important;padding:0!important;gap:10px!important;font-size:15px!important}
    .audience-logo-mark{width:36px!important;height:36px!important;border-radius:12px!important}
    .audience-logo-mark svg{width:18px!important;height:18px!important}
    .audience-strip-horizon{display:none!important}
    .progressive-blur-left,.progressive-blur-right{width:84px!important}
    .audience-section{overflow:hidden!important}
    .audience-shell{grid-template-columns:1fr!important;gap:20px!important;margin-bottom:24px!important}
    .audience-title{font-size:clamp(2.2rem, 7.4vw, 3.2rem)!important;line-height:1!important;letter-spacing:-.055em!important}
    .audience-lead{font-size:14px!important;line-height:1.58!important}
    .audience-system-card{min-height:190px!important;border-radius:26px!important;padding:22px!important}
    .audience-core-title{font-size:20px!important}
    .audience-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:12px!important}
    .audience-card-wrap,.audience-card-wrap-1,.audience-card-wrap-2,.audience-card-wrap-3,.audience-card-wrap-4,.audience-card-wrap-5,.audience-card-wrap-6{grid-column:auto!important}
    .audience-card{min-height:210px!important;padding:20px!important;border-radius:24px!important}
    .audience-card-title{font-size:26px!important}
    .audience-rail-fade{width:64px!important}
    .pricing-shell{grid-template-columns:1fr!important;gap:18px!important;margin-bottom:28px!important}
    .pricing-access-grid{grid-template-columns:1fr!important;gap:18px!important;max-width:780px!important}
    .contact-shell{grid-template-columns:1fr!important;gap:18px!important}
    .features-header{margin-bottom:28px!important}
    .features-intro{grid-template-columns:1fr!important;gap:18px!important;margin-bottom:24px!important}
    .features-collage-shell{padding:0!important}
    .features-collage-canvas{
      grid-template-columns:repeat(2,minmax(0,1fr))!important;
      grid-template-areas:
        "discovery discovery"
        "logging verification"
        "portfolio portfolio"
        "ai timeline"!important;
      column-gap:12px!important;
      row-gap:12px!important;
      max-width:100%!important;
    }
    .features-collage-spot{left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;width:100%!important}
    .features-collage-spot-discovery{grid-area:discovery!important;grid-column:auto!important}
    .features-collage-spot-logging{grid-area:logging!important;grid-column:auto!important;margin-top:0!important}
    .features-collage-spot-verification{grid-area:verification!important;grid-column:auto!important}
    .features-collage-spot-portfolio{grid-area:portfolio!important;grid-column:auto!important}
    .features-collage-spot-timeline{grid-area:timeline!important;grid-column:auto!important}
    .features-collage-spot-ai{grid-area:ai!important;grid-column:auto!important}
    .features-collage-tilt{transform:none!important}
    .features-collage-image-discovery,
    .features-collage-image-logging,
    .features-collage-image-portfolio,
    .features-collage-image-ai,
    .features-collage-image-verification,
    .features-collage-image-timeline{transform:scale(1.006)!important}
    .legal-intro{grid-template-columns:1fr!important;gap:18px!important;margin-bottom:24px!important}
  }
  @media(max-width:1024px){
    .problem-layout-grid{grid-template-columns:1fr;gap:22px}
    .problem-story-header{grid-template-columns:minmax(0,1fr);gap:18px}
    .problem-story-lead{max-width:520px;padding-top:0}
    .problem-scene-frame{border-radius:30px}
    .problem-story-bridge-note{grid-template-columns:auto minmax(0,1fr);gap:18px}
    .problem-story-bridge-divider,.problem-story-bridge-text{grid-column:2}
    .problem-story-bridge-divider{width:100%;height:1px;background:linear-gradient(90deg, rgba(143,115,255,0), rgba(143,115,255,.24), rgba(143,115,255,0))}
    .how-shell{grid-template-columns:1fr;gap:16px}
    .schools-folder-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
    .flow-step + .flow-step{margin-top:-12px}
    .flow-step-bridge{margin-top:-18px}
    .bridge-diagram{min-height:unset!important}
    .bridge-center-node{width:min(162px, 56vw)!important}
    .bridge-node-verification,.bridge-node-secure{grid-column:auto!important}
    .comparison-shell{grid-template-columns:1fr;gap:22px}
    .comparison-card-muted{margin-top:0}
    .audience-shell{grid-template-columns:1fr;gap:22px;margin-bottom:28px}
    .audience-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
    .audience-card-wrap,.audience-card-wrap-1,.audience-card-wrap-2,.audience-card-wrap-3,.audience-card-wrap-4,.audience-card-wrap-5,.audience-card-wrap-6{grid-column:auto}
    .pricing-shell{grid-template-columns:1fr;gap:18px}
    .pricing-access-intro-minimal{margin-bottom:22px}
    .pricing-access-heading{max-width:760px;font-size:clamp(2.5rem, 7vw, 4.2rem)}
    .pricing-access-subcopy{font-size:14px}
    .pricing-access-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;max-width:none}
    .pricing-reference-card{gap:12px}
    .pricing-reference-visual{border-radius:28px}
    .pricing-reference-visual::before{inset:11% 8% 4%;border-radius:24px}
    .pricing-reference-cta{width:100%;min-height:62px;border-radius:20px}
    .pricing-reference-cta-copy strong{font-size:17px}
    .pricing-access-card-shell{min-height:520px;padding:30px 28px 22px}
    .pricing-access-copy{max-width:300px;padding-top:30px}
    .pricing-access-title{font-size:clamp(1.8rem, 4vw, 2.4rem)}
    .pricing-access-description{max-width:252px;margin-bottom:22px;font-size:15px;line-height:1.62}
    .pricing-access-icon{width:56px;height:56px;border-radius:18px}
    .pricing-preview-wrap-student{inset:24px 18px 18px 48%}
    .pricing-preview-wrap-school{inset:20px 18px 18px 50%}
    .pricing-student-panel{top:16px;right:0;width:min(100%, 320px)}
    .pricing-school-panel{top:12px;right:0;width:min(100%, 340px)}
    .pricing-floating-chip{width:42px;height:42px;border-radius:14px}
    .contact-shell{grid-template-columns:minmax(0,.88fr) minmax(0,1.12fr);gap:20px}
    .features-header{margin-bottom:30px}
    .features-intro{grid-template-columns:1fr;gap:18px}
    .features-collage-shell{padding:0}
    .features-collage-canvas{
      grid-template-columns:minmax(0,1.16fr) minmax(0,.78fr) minmax(0,.84fr);
      grid-template-areas:
        "discovery discovery logging"
        "verification portfolio portfolio"
        "ai ai timeline";
      column-gap:8px;
      row-gap:8px;
      max-width:100%;
    }
    .features-collage-spot{left:auto;right:auto;top:auto;bottom:auto;width:100%;margin-top:0}
    .features-collage-spot-discovery{grid-area:discovery;grid-column:auto}
    .features-collage-spot-logging{grid-area:logging;grid-column:auto;margin-top:0}
    .features-collage-spot-verification{grid-area:verification;grid-column:auto}
    .features-collage-spot-portfolio{grid-area:portfolio;grid-column:auto}
    .features-collage-spot-timeline{grid-area:timeline;grid-column:auto}
    .features-collage-spot-ai{grid-area:ai;grid-column:auto}
    .features-collage-tilt{transform:none}
    .legal-intro{grid-template-columns:1fr;gap:18px}
    .footer-section::before{left:18px;right:18px}
  }
  @media(max-width:820px){
    .schools-folder-grid{
      grid-template-columns:1fr!important;
      gap:14px!important;
      max-width:min(100%, 520px)!important;
      margin:0 auto!important;
    }
  }
  @media(max-width:1180px){
    .features-collage-shell{
      width:100%;
      max-width:980px;
    }
    .features-collage-canvas{
      grid-template-columns:minmax(0,1.18fr) minmax(0,.78fr) minmax(0,.84fr);
      grid-template-areas:
        "discovery discovery logging"
        "verification portfolio portfolio"
        "ai ai timeline";
      column-gap:12px;
      row-gap:12px;
      max-width:100%;
    }
    .features-collage-spot,
    .features-collage-spot-discovery,
    .features-collage-spot-logging,
    .features-collage-spot-verification,
    .features-collage-spot-portfolio,
    .features-collage-spot-timeline,
    .features-collage-spot-ai{
      width:100%;
      margin-top:0;
      margin-left:0;
      margin-right:0;
      justify-self:stretch;
      align-self:start;
    }
    .features-collage-image-discovery{transform:scale(1.01,1.05)}
    .features-collage-image-logging{transform:scale(1.01)}
    .features-collage-image-verification{transform:scale(1.01,1.08)}
    .features-collage-image-portfolio{transform:scale(1.01)}
    .features-collage-image-ai{transform:scale(1.01)}
    .features-collage-image-timeline{transform:scale(1.01,1.06)}
  }
  @media(max-width:480px){
    .problem-story-shell{gap:22px!important}
    .problem-story-header{gap:14px!important}
    .problem-story-heading{font-size:clamp(2rem, 10vw, 2.6rem)!important;letter-spacing:-.07em!important;gap:4px!important}
    .problem-story-lead{font-size:13.5px!important;line-height:1.66!important;max-width:none!important}
    .problem-scene-shell::before{inset:5% 2% 7%!important;border-radius:24px!important}
    .problem-scene-frame{border-radius:24px!important;aspect-ratio:1881 / 836!important}
    .problem-scene-image{
      object-fit:contain!important;
      object-position:center center!important;
      transform:none!important;
    }
    .problem-story-bridge-note{grid-template-columns:1fr!important;padding:18px 18px!important;gap:14px!important}
    .problem-story-bridge-icon{width:54px!important;height:54px!important}
    .problem-story-bridge-copy strong{font-size:24px!important;line-height:1.08!important}
    .problem-story-bridge-divider,.problem-story-bridge-text{grid-column:auto!important}
    .problem-story-bridge-text{font-size:15px!important;line-height:1.55!important}
    .sect{padding:54px 16px}
    .hh{font-size:clamp(1.72rem,7vw,2rem)!important;line-height:1.03!important;letter-spacing:-1px!important}
    .hsub,.hero-copy{font-size:13px!important;line-height:1.5!important;margin-bottom:22px!important}
    .hero-meta{font-size:10.5px!important}
    .section-title{font-size:clamp(1.62rem,6vw,1.9rem)!important;line-height:1.09!important;letter-spacing:-.8px!important}
    .section-title-lg{font-size:clamp(1.78rem,6.5vw,2.08rem)!important;letter-spacing:-.95px!important}
    .section-lead{font-size:13px!important;line-height:1.52!important;margin-bottom:22px!important}
    .section-card{padding:18px 15px!important;border-radius:15px!important}
    .card-title{font-size:13.5px!important}
    .card-copy{font-size:12.25px!important;line-height:1.48!important}
    .card-icon svg,.section-card svg,.schools-icon svg,.social-pill svg{width:17px!important;height:17px!important}
    .pricing-access-section{overflow:hidden}
    .pricing-access-grid{grid-template-columns:1fr!important;gap:18px!important;max-width:780px!important}
    .features-collage-shell{width:100%!important;max-width:560px!important}
    .features-collage-canvas{
      grid-template-columns:1fr!important;
      grid-template-areas:
        "discovery"
        "logging"
        "verification"
        "portfolio"
        "ai"
        "timeline"!important;
      column-gap:0!important;
      row-gap:12px!important;
      max-width:100%!important;
    }
    .features-collage-spot,
    .features-collage-spot-discovery,
    .features-collage-spot-logging,
    .features-collage-spot-verification,
    .features-collage-spot-portfolio,
    .features-collage-spot-timeline,
    .features-collage-spot-ai{
      width:100%!important;
      margin:0!important;
      justify-self:stretch!important;
    }
    .features-collage-image-discovery,
    .features-collage-image-logging,
    .features-collage-image-verification,
    .features-collage-image-portfolio,
    .features-collage-image-ai,
    .features-collage-image-timeline{transform:scale(1.004)!important}
    .pricing-access-intro-minimal{margin-bottom:20px}
    .pricing-reference-card{gap:10px}
    .pricing-reference-visual{border-radius:24px;aspect-ratio:3 / 2}
    .pricing-reference-visual::before{inset:12% 8% 4%;border-radius:20px;opacity:.16}
    .pricing-reference-cta{width:100%;min-height:58px;padding:0 16px 0 18px;border-radius:18px}
    .pricing-reference-cta-copy strong{font-size:16px}
    .pricing-reference-cta-copy small{font-size:12px}
    .pricing-reference-cta-arrow{width:38px;height:38px;font-size:24px}
    .pricing-access-card-shell{min-height:auto;padding:22px 20px 20px}
    .pricing-access-copy{max-width:none;padding-top:18px;padding-right:0}
    .pricing-access-title{font-size:clamp(1.62rem, 7vw, 2rem);line-height:1.04}
    .pricing-access-description{max-width:none;margin-bottom:18px;font-size:14px;line-height:1.58}
    .pricing-access-cta{min-height:48px;padding:0 20px;font-size:14px}
    .pricing-access-icon{width:52px;height:52px;border-radius:16px}
    .pricing-preview-wrap{position:relative;inset:auto;display:block;margin-top:22px;height:auto}
    .pricing-preview-wrap-student,.pricing-preview-wrap-school{inset:auto}
    .pricing-student-panel,
    .pricing-school-panel{
      position:relative;
      top:auto;
      right:auto;
      left:auto;
      bottom:auto;
      width:100%;
      min-width:0;
      transform:none;
    }
    .pricing-student-panel{padding:14px 14px 16px}
    .pricing-school-panel{padding:12px 12px 14px}
    .pricing-floating-chip{display:none}
    .pricing-student-overview{grid-template-columns:1fr;gap:10px}
    .pricing-project-card{grid-template-columns:96px 1fr;gap:10px;padding:12px}
    .pricing-project-thumb{min-height:66px}
    .pricing-project-copy strong{font-size:13px}
    .pricing-school-stats{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
    .pricing-stat-tile{padding:12px 9px 10px}
    .pricing-stat-tile strong{font-size:20px}
    .pricing-school-lower{grid-template-columns:1fr;gap:10px}
    .pricing-donut{width:86px;height:86px;font-size:20px}
    .pricing-donut-purple{width:82px;height:82px}
    .pricing-chart-svg{height:110px}
    .pricing-submission-row{grid-template-columns:20px minmax(0,1fr);align-items:start}
    .pricing-submission-row em{grid-column:2 / 3;justify-self:start;margin-top:6px}
    .hero-stage{min-height:88svh!important;min-height:88vh!important;padding-top:84px!important;padding-bottom:20px!important}
    .hero-card{padding:22px 17px!important}
    .hero-badge{padding:6px 14px!important;margin-bottom:16px!important}
    .hero-actions{gap:9px!important}
    .hero-actions a{padding:12px 17px!important;font-size:12.5px!important}
    .mockup-stage{padding:0 16px 68px!important}
    .mobile-mockup-card{width:238px!important;padding:14px!important;border-radius:17px!important}
    .mobile-mockup-title{font-size:13.5px!important}
    .mobile-mockup-meta{font-size:10.5px!important}
    .mobile-mockup-row{padding:7px 0!important;font-size:12px!important}
    .trust-shell{padding:20px 16px!important;margin-bottom:36px!important}
    .trust-brand{font-size:12px!important}
    .nav-wrap{padding:10px 16px 0!important}
    .nav-panel{padding:10px 12px!important;border-radius:18px!important}
    .nav-brandmark img{width:24px!important;height:24px!important}
    .nav-brandmark span{font-size:15px!important}
    .nav-toggle svg{width:15px!important;height:15px!important}
    .mobile-nav-panel{padding:12px!important;gap:8px!important;border-radius:18px!important}
    .mobile-nav-link{font-size:13.5px!important}
    .nav-cta{padding:10px 15px!important;font-size:12.5px!important}
    .waitlist-card{padding:23px 16px!important}
    .waitlist-form{padding:5px!important}
    .waitlist-input{padding:10px 13px!important;font-size:12.5px!important}
    .waitlist-button{padding:10px 15px!important;font-size:12.5px!important}
    .problem-layout-grid{gap:18px!important}
    .bridge-mobile-scene-frame{
      border-radius:24px!important;
      border:none!important;
      background:none!important;
      box-shadow:none!important;
      backdrop-filter:none!important;
      -webkit-backdrop-filter:none!important;
    }
    .audience-strip-section{--section-space:54px!important}
    .audience-strip-bg{inset:6px 8px 0 8px!important;min-height:260px!important;border-radius:24px!important}
    .audience-strip-eyebrow{font-size:10px!important;margin-bottom:10px!important}
    .audience-strip-title{font-size:clamp(1.78rem, 9vw, 2.2rem)!important;line-height:1.08!important;letter-spacing:-.035em!important;word-spacing:.035em!important;padding-bottom:.08em!important}
    .audience-slider-card{width:100vw!important;max-width:100vw!important;margin-left:calc(50% - 50vw)!important;margin-right:calc(50% - 50vw)!important;border-radius:0!important;padding:11px 0!important}
    .audience-slider-row + .audience-slider-row{margin-top:8px!important}
    .audience-logo-item{min-height:43px!important;padding:0!important;gap:8px!important;font-size:13.5px!important}
    .audience-logo-mark{width:31px!important;height:31px!important;border-radius:10px!important}
    .audience-logo-mark svg{width:16px!important;height:16px!important}
    .audience-strip-horizon{display:none!important}
    .progressive-blur-left,.progressive-blur-right{width:54px!important}
    .audience-background{inset:8px 10px 0 10px!important;border-radius:28px!important}
    .audience-shell{gap:18px!important;margin-bottom:18px!important}
    .audience-title{font-size:clamp(2rem, 10vw, 2.52rem)!important;line-height:1.02!important}
    .audience-system-card{min-height:178px!important;padding:18px!important;border-radius:22px!important}
    .audience-system-core{gap:12px!important}
    .audience-core-icon{width:46px!important;height:46px!important;border-radius:15px!important}
    .audience-core-icon svg{width:22px!important;height:22px!important}
    .audience-core-title{font-size:18px!important}
    .audience-system-stats{gap:6px!important;margin-top:18px!important}
    .audience-system-stats span{min-height:28px!important;padding:0 9px!important;font-size:11.5px!important}
    .audience-grid{grid-template-columns:1fr!important;gap:10px!important}
    .audience-card{min-height:unset!important;padding:18px 16px!important;border-radius:20px!important}
    .audience-card-top{margin-bottom:18px!important}
    .audience-icon{width:40px!important;height:40px!important;border-radius:14px!important}
    .audience-card-title{font-size:25px!important;margin-bottom:10px!important}
    .audience-card-copy{font-size:12.8px!important;line-height:1.5!important}
    .audience-rail{border-radius:20px!important;margin-top:14px!important}
    .audience-rail-track{padding:10px!important;gap:8px!important;animation-duration:32s!important}
    .audience-rail-pill{min-height:34px!important;padding:0 12px!important;font-size:12px!important}
    .audience-rail-fade{width:42px!important}
    .how-story{padding:22px 16px!important;min-height:448px!important}
    .how-story-content{max-width:100%!important;padding-top:14px!important;padding-bottom:224px!important}
    .how-story-scene{left:0!important;right:0!important;bottom:0!important;height:230px!important;padding:0 8px!important}
    .how-story-scene-glow{left:0!important;right:0!important;bottom:4%!important;height:68%!important}
    .how-story-scene-image{width:min(116%,420px)!important;height:min(100%,226px)!important;max-width:none!important;min-width:0!important;transform:translateX(.5%)!important}
    .how-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}
    .how-card{padding:18px 14px 17px!important;border-radius:18px!important}
    .how-card-top{margin-bottom:22px!important}
    .how-card-number{font-size:48px!important}
    .features-header{margin-bottom:24px!important}
    .features-collage-shell{padding:0!important}
    .features-collage-canvas{
      grid-template-columns:minmax(0,1.2fr) minmax(0,.76fr) minmax(0,.8fr)!important;
      grid-template-areas:
        "discovery discovery logging"
        "verification portfolio portfolio"
        "ai ai timeline"!important;
      column-gap:8px!important;
      row-gap:8px!important;
      max-width:100%!important;
    }
    .features-collage-spot,.features-collage-spot-discovery,.features-collage-spot-verification,.features-collage-spot-logging,.features-collage-spot-portfolio,.features-collage-spot-timeline,.features-collage-spot-ai{
      grid-column:auto!important;
      min-height:unset!important;
      margin-left:0!important;
      margin-right:0!important;
      margin-top:0!important;
      width:100%!important;
    }
    .features-collage-spot-discovery{grid-area:discovery!important}
    .features-collage-spot-logging{grid-area:logging!important}
    .features-collage-spot-verification{grid-area:verification!important}
    .features-collage-spot-portfolio{grid-area:portfolio!important}
    .features-collage-spot-timeline{grid-area:timeline!important}
    .features-collage-spot-ai{grid-area:ai!important}
    .features-collage-image{border-radius:22px!important}
    .footer-compact{padding:18px 16px 16px!important}
    .social-pill{padding:0 11px!important;min-height:39px!important;font-size:11.5px!important}
    .footer-links-grid{grid-template-columns:1fr!important}
    .cookie-notice{padding:14px!important;border-radius:20px!important}
    .cookie-notice-actions{grid-template-columns:repeat(2,minmax(0,1fr))!important}
  }
  @media (prefers-reduced-motion: reduce){
    html{scroll-behavior:auto}
    *,*::before,*::after{
      animation-duration:.001ms!important;
      animation-iteration-count:1!important;
      transition-duration:.001ms!important;
      scroll-behavior:auto!important;
    }
    .features-collage-card{animation:none!important}
    .infinite-slider-track{animation:none!important}
  }
`;
