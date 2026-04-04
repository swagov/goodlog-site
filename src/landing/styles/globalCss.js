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
  .section-eyebrow{}
  .section-title{}
  .section-title-lg{}
  .section-lead{}
  .section-card{}
  .card-title{}
  .card-copy{}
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
  .schools-folder-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;align-items:stretch;max-width:1020px;margin:0 auto}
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
  .legal-list{display:grid;gap:10px;padding-left:20px;color:#5e756a;font-family:${FONTS.text};font-size:14px;line-height:1.7}
  .legal-summary-card{transition:transform .24s ease, box-shadow .24s ease, background .24s ease}
  .legal-summary-card:hover{transform:translateY(-3px);box-shadow:0 24px 54px rgba(70,88,80,.11);background:rgba(255,255,255,.3)}
  .legal-read-button{min-height:44px;padding:12px 18px;width:100%;justify-content:center}
  .legal-table-wrap{display:grid;gap:10px;margin-top:4px}
  .legal-table{display:grid;grid-template-columns:1.1fr .8fr 2fr 1fr;gap:12px;padding:14px 16px;border-radius:18px;background:rgba(255,255,255,.28);border:1px solid rgba(255,255,255,.34);font-family:${FONTS.text};font-size:12.5px;line-height:1.6;color:#536960}
  .legal-table-cell{display:grid;gap:4px;min-width:0}
  .legal-cell-label{display:none;font-size:10px;font-weight:700;letter-spacing:.45px;text-transform:uppercase;color:#24513b}
  .legal-cell-value{display:block}
  .legal-table .legal-cell-value{font-weight:600;color:#1f3028}
  .legal-table .legal-table-cell:nth-child(n+2) .legal-cell-value{font-weight:400;color:#536960}
  .legal-table-head{background:rgba(22,101,52,.06);color:#24513b;font-size:11px;font-weight:700;letter-spacing:.4px;text-transform:uppercase}
  .legal-modal-shell{position:fixed;inset:0;z-index:95;display:flex;align-items:center;justify-content:center;padding:24px}
  .legal-modal-backdrop{position:absolute;inset:0;background:rgba(17,28,23,.26);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px)}
  .legal-modal{position:relative;z-index:1;width:min(960px,100%);max-height:min(88vh,940px);overflow:auto;padding:28px;border-radius:28px;border:1px solid rgba(255,255,255,.5);box-shadow:0 28px 90px rgba(43,58,50,.18)}
  .legal-modal-head{display:flex;justify-content:space-between;align-items:flex-start;gap:22px}
  .legal-modal-actions{display:flex;align-items:center;gap:10px;flex-shrink:0}
  .legal-close-button{min-height:42px;padding:12px 18px}
  .cookie-notice-wrap{position:fixed;left:0;right:0;bottom:20px;z-index:80;padding:0 18px;pointer-events:none}
  .cookie-notice{max-width:1080px;margin:0 auto;padding:18px 20px;border-radius:24px;display:flex;justify-content:space-between;align-items:center;gap:18px;pointer-events:auto;box-shadow:0 28px 60px rgba(63,82,74,.16)}
  .cookie-notice-actions{display:flex;align-items:center;gap:10px;flex-shrink:0}
  @media(max-width:768px){
    .sect{padding:64px 18px}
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
    .cookie-notice{padding:16px!important;border-radius:22px!important;flex-direction:column!important;align-items:flex-start!important}
    .cookie-notice-actions{width:100%!important;flex-direction:column!important}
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
    .schools-folder-grid{grid-template-columns:1fr!important;gap:14px!important}
    .schg{grid-template-columns:1fr!important}
    .footer-links-grid{grid-template-columns:1fr 1fr!important}
    .footer-bottom{flex-direction:column!important;align-items:flex-start!important}
  }
  @media(max-width:1024px){
    .schools-folder-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
  }
  @media(max-width:480px){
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
    .footer-compact{padding:18px 16px 16px!important}
    .social-pill{padding:0 11px!important;min-height:39px!important;font-size:11.5px!important}
    .footer-links-grid{grid-template-columns:1fr!important}
    .cookie-notice{padding:14px!important;border-radius:20px!important}
  }
`;
