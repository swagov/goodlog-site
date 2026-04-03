import { FONTS } from "../constants/fonts";

export const globalCss = `
  *{margin:0;padding:0;box-sizing:border-box}
  html{scroll-behavior:smooth}
  body{
    background:
      radial-gradient(circle at top left, rgba(173, 230, 209, .35), transparent 28%),
      radial-gradient(circle at top right, rgba(255, 214, 196, .45), transparent 24%),
      radial-gradient(circle at 50% 30%, rgba(255,255,255,.7), transparent 34%),
      linear-gradient(180deg, #f7f7f2 0%, #edf2ec 52%, #f4f0ea 100%);
    color:#111;
    overflow-x:hidden;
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
      radial-gradient(circle at 80% 10%, rgba(144,198,178,.18), transparent 18%),
      radial-gradient(circle at 70% 70%, rgba(255,213,187,.22), transparent 22%);
    pointer-events:none;
    z-index:-1;
  }
  ::selection{background:rgba(22,101,52,.15)}
  @keyframes pulse{0%,100%{opacity:.4}50%{opacity:.85}}
  @keyframes fadeUp{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:translateY(0)}}
  @keyframes fadeUpSlow{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:translateY(0)}}
  @keyframes badgeIn{from{opacity:0;transform:translateY(14px) scale(.96)}to{opacity:1;transform:translateY(0) scale(1)}}
  .bp{display:inline-flex;align-items:center;gap:8px;padding:14px 28px;border-radius:980px;background:linear-gradient(135deg, rgba(23,101,82,.92), rgba(46,126,105,.82));color:#fff;font-family:${FONTS.text};font-size:15px;font-weight:600;border:1px solid rgba(255,255,255,.22);cursor:pointer;transition:all .3s cubic-bezier(.16,1,.3,1);text-decoration:none;letter-spacing:-.15px;backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);box-shadow:0 18px 40px rgba(22,101,52,.18)}
  .bp:hover{transform:translateY(-2px);box-shadow:0 24px 44px rgba(22,101,52,.22)}
  .bs{display:inline-flex;align-items:center;gap:8px;padding:14px 28px;border-radius:980px;background:rgba(255,255,255,.32);color:#1c3128;font-family:${FONTS.text};font-size:15px;font-weight:600;border:1px solid rgba(255,255,255,.45);cursor:pointer;transition:all .25s ease;text-decoration:none;backdrop-filter:blur(18px) saturate(150%);-webkit-backdrop-filter:blur(18px) saturate(150%);letter-spacing:-.15px;box-shadow:0 14px 30px rgba(73,95,86,.08)}
  .bs:hover{background:rgba(255,255,255,.46);transform:translateY(-2px);box-shadow:0 18px 34px rgba(73,95,86,.12)}
  .bp-green{display:inline-flex;align-items:center;gap:8px;padding:14px 28px;border-radius:980px;background:linear-gradient(135deg, rgba(78,222,163,.95), rgba(16,185,129,.88));color:#083122;font-family:${FONTS.text};font-size:15px;font-weight:700;border:1px solid rgba(255,255,255,.4);cursor:pointer;transition:all .3s cubic-bezier(.16,1,.3,1);text-decoration:none;letter-spacing:-.15px;backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);box-shadow:0 18px 38px rgba(78,222,163,.18)}
  .bp-green:hover{transform:translateY(-2px);box-shadow:0 22px 46px rgba(78,222,163,.24)}
  .glass-panel{background:rgba(255,255,255,.34);border:1px solid rgba(255,255,255,.46);backdrop-filter:blur(22px) saturate(155%);-webkit-backdrop-filter:blur(22px) saturate(155%);box-shadow:0 24px 60px rgba(78,94,86,.10)}
  .glass-panel-soft{background:rgba(255,255,255,.24);border:1px solid rgba(255,255,255,.36);backdrop-filter:blur(18px) saturate(145%);-webkit-backdrop-filter:blur(18px) saturate(145%)}
  .glass-panel-dark{background:rgba(33,37,35,.48);border:1px solid rgba(219,255,239,.10);backdrop-filter:blur(24px) saturate(150%);-webkit-backdrop-filter:blur(24px) saturate(150%);box-shadow:0 22px 56px rgba(0,0,0,.24)}
  .glass-input{background:rgba(255,255,255,.42);border:1px solid rgba(255,255,255,.5);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px)}
  .glass-section{position:relative}
  .glass-section::before{content:"";position:absolute;inset:0;background:linear-gradient(180deg, rgba(255,255,255,.15), rgba(255,255,255,.06));pointer-events:none}
  .sect{padding:120px 24px;max-width:1140px;margin:0 auto}
  .footer-top{display:grid;grid-template-columns:1fr;gap:20px}
  .footer-links-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}
  .footer-bottom{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap}
  .footer-socials{display:flex;gap:10px;flex-wrap:wrap}
  @media(max-width:768px){
    .sect{padding:80px 20px}
    .hh{font-size:36px!important}
    .hsub{font-size:15px!important}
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
    .schg{grid-template-columns:1fr!important}
    .footer-links-grid{grid-template-columns:1fr 1fr!important}
    .footer-bottom{flex-direction:column!important;align-items:flex-start!important}
  }
  @media(max-width:480px){
    .hh{font-size:28px!important}
    .footer-links-grid{grid-template-columns:1fr!important}
  }
`;
