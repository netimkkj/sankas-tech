
import { useEffect, useState } from "react";
import "./App.css";

const WHATSAPP = "5585998017955";

const services = [
  {
    number: "01",
    icon: "⌘",
    title: "Desenvolvimento de Sites",
    description:
      "Sites institucionais e landing pages com design exclusivo, alta performance e experiências que valorizam sua marca.",
    features: ["Sites institucionais", "Landing pages", "Design responsivo"],
  },
  {
    number: "02",
    icon: "▤",
    title: "Sistemas Web",
    description:
      "Sistemas personalizados para digitalizar processos, organizar informações e tornar a gestão mais eficiente.",
    features: ["Sistemas personalizados", "Dashboards", "Gestão empresarial"],
  },
  {
    number: "03",
    icon: "⟡",
    title: "Automações",
    description:
      "Automatizamos tarefas e conectamos ferramentas para reduzir processos manuais e aumentar a produtividade.",
    features: ["Integrações", "Fluxos automatizados", "Otimização"],
  },
];

const technologies = [
  "Desenvolvimento Web",
  "Automação",
  "Integrações",
  "Soluções Digitais",
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  function contact(message) {
    window.open(
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll(".s-reveal").forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="sankas">

      <style>{`
        .sankas {
          --purple: #914bea;
          --purple-light: #bd91ff;
          --background: #09080d;
          --surface: #100e16;
          --text: #f8f7fb;
          --muted: #96919f;
          --line: rgba(255,255,255,.09);
          background: var(--background);
          color: var(--text);
          font-family: 'DM Sans', sans-serif;
          overflow: hidden;
        }

        .sankas * {
          box-sizing: border-box;
        }

        .sankas a {
          color: inherit;
          text-decoration: none;
        }

        .sankas button {
          font: inherit;
        }

        .s-container {
          width: min(1120px, calc(100% - 48px));
          margin: auto;
        }

        /* ANIMAÇÕES */

        @keyframes s-enter {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes s-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        @keyframes s-glow {
          0%, 100% { opacity: .35; }
          50% { opacity: .7; }
        }

        @keyframes s-orbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes s-gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        @keyframes s-scroll {
          0% { transform: translateY(0); opacity: 1; }
          70% { transform: translateY(12px); opacity: 0; }
          100% { transform: translateY(0); opacity: 0; }
        }

        .s-reveal {
          opacity: 0;
          transform: translateY(24px);
          transition:
            opacity .8s ease,
            transform .8s cubic-bezier(.2,.7,.2,1);
        }

        .s-reveal.in-view {
          opacity: 1;
          transform: translateY(0);
        }

        .s-delay-1 { transition-delay: .1s; }
        .s-delay-2 { transition-delay: .2s; }
        .s-delay-3 { transition-delay: .3s; }

        /* HEADER */

        .s-header {
          position: sticky;
          top: 0;
          z-index: 100;
          background: rgba(9,8,13,.82);
          backdrop-filter: blur(18px);
          border-bottom: 1px solid var(--line);
        }

        .s-nav {
          height: 76px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .s-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          font-family: 'Space Grotesk', sans-serif;
          font-weight: 700;
          font-size: 19px;
          letter-spacing: -1px;
        }

        .s-brand img {
          width: 39px;
          height: 39px;
          object-fit: contain;
          transition: transform .35s ease;
        }

        .s-brand:hover img {
          transform: rotate(-7deg) scale(1.08);
        }

        .s-brand span {
          color: var(--purple-light);
        }

        .s-nav-links {
          display: flex;
          align-items: center;
          gap: 34px;
          color: #aaa4b3;
          font-size: 12px;
        }

        .s-nav-links a:not(.s-nav-cta) {
          transition: color .25s;
        }

        .s-nav-links a:not(.s-nav-cta):hover {
          color: var(--purple-light);
        }

        .s-nav-cta {
          padding: 11px 18px;
          border: 1px solid rgba(189,145,255,.3);
          border-radius: 6px;
          color: white;
          transition: .3s;
        }

        .s-nav-cta:hover {
          background: rgba(145,75,234,.16);
          border-color: var(--purple-light);
        }

        .s-menu {
          display: none;
          background: transparent;
          border: 0;
          color: white;
          font-size: 25px;
          cursor: pointer;
        }

        /* HERO */

        .s-hero {
          min-height: 690px;
          display: grid;
          grid-template-columns: 1.15fr .85fr;
          align-items: center;
          gap: 35px;
          position: relative;
          padding-top: 55px;
          padding-bottom: 70px;
        }

        .s-hero::before {
          content: "";
          position: absolute;
          width: 500px;
          height: 500px;
          right: -100px;
          top: 50px;
          background: radial-gradient(circle,rgba(126,61,205,.14),transparent 68%);
          pointer-events: none;
          animation: s-glow 7s ease-in-out infinite;
        }

        .s-hero-content {
          position: relative;
          z-index: 2;
          animation: s-enter .9s ease both;
        }

        .s-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 9px 13px;
          border: 1px solid rgba(189,145,255,.18);
          background: rgba(145,75,234,.07);
          border-radius: 30px;
          color: #c8a8fa;
          font-size: 10px;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          margin-bottom: 27px;
        }

        .s-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #a76af2;
          box-shadow: 0 0 10px #a76af2;
        }

        .s-hero h1 {
          font-family: 'Space Grotesk', sans-serif;
          font-size: clamp(45px,5.7vw,70px);
          line-height: 1.08;
          letter-spacing: -3.5px;
          font-weight: 600;
        }

        .s-gradient {
          background: linear-gradient(110deg,#c5a0ff,#8e49e9,#c5a0ff);
          background-size: 200% 100%;
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
          animation: s-gradient 7s ease infinite;
        }

        .s-hero-description {
          max-width: 470px;
          color: var(--muted);
          font-size: 14px;
          line-height: 1.9;
          margin-top: 25px;
        }

        .s-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 13px;
          margin-top: 32px;
        }

        .s-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          border: 1px solid transparent;
          border-radius: 7px;
          padding: 14px 21px;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          transition: transform .3s, background .3s, box-shadow .3s;
        }

        .s-button:hover {
          transform: translateY(-3px);
        }

        .s-primary {
          color: white;
          background: linear-gradient(110deg,#783bd0,#9655ee);
          box-shadow: 0 8px 25px rgba(145,75,234,.15);
        }

        .s-primary:hover {
          box-shadow: 0 10px 35px rgba(145,75,234,.32);
        }

        .s-secondary {
          color: #d6d0df;
          border-color: var(--line);
          background: rgba(255,255,255,.02);
        }

        .s-secondary:hover {
          border-color: rgba(189,145,255,.4);
          background: rgba(145,75,234,.07);
        }

        .s-hero-note {
          color: #797381;
          font-size: 11px;
          margin-top: 25px;
        }

        /* HERO VISUAL */

        .s-visual {
          position: relative;
          display: grid;
          place-items: center;
          min-height: 430px;
          animation: s-enter 1.1s .15s both;
        }

        .s-logo-frame {
          width: min(100%,360px);
          aspect-ratio: 1;
          display: grid;
          place-items: center;
          border: 1px solid rgba(189,145,255,.16);
          border-radius: 30px;
          background: linear-gradient(145deg,rgba(255,255,255,.045),rgba(255,255,255,.006));
          position: relative;
          animation: s-float 7s ease-in-out infinite;
        }

        .s-logo-frame::before {
          content: "";
          position: absolute;
          inset: 13px;
          border: 1px solid rgba(189,145,255,.07);
          border-radius: 22px;
        }

        .s-logo-frame img {
          width: 67%;
          height: 67%;
          object-fit: contain;
          filter: drop-shadow(0 0 30px rgba(145,75,234,.3));
        }

        .s-orbit {
          position: absolute;
          width: 112%;
          height: 112%;
          border: 1px solid rgba(189,145,255,.08);
          border-radius: 50%;
          animation: s-orbit 45s linear infinite;
        }

        .s-orbit::after {
          content: "";
          position: absolute;
          width: 7px;
          height: 7px;
          top: 18%;
          left: 12%;
          border-radius: 50%;
          background: #b98aff;
          box-shadow: 0 0 15px #b98aff;
        }

        .s-float-card {
          position: absolute;
          padding: 13px 16px;
          background: rgba(17,14,24,.94);
          border: 1px solid rgba(189,145,255,.16);
          border-radius: 9px;
          backdrop-filter: blur(12px);
          box-shadow: 0 15px 35px rgba(0,0,0,.2);
        }

        .s-float-card strong {
          font-size: 11px;
          display: block;
        }

        .s-float-card small {
          font-size: 9px;
          color: var(--muted);
          display: block;
          margin-top: 5px;
        }

        .s-float-one { top: 50px; left: -10px; }
        .s-float-two { bottom: 45px; right: -5px; }

        .s-float-icon {
          color: var(--purple-light);
          font-size: 18px;
          margin-bottom: 5px;
        }

        /* SEÇÕES */

        .s-section {
          padding: 105px 0;
        }

        .s-label {
          color: var(--purple-light);
          font-size: 10px;
          letter-spacing: 2px;
          font-weight: 700;
          text-transform: uppercase;
          margin-bottom: 16px;
        }

        .s-title {
          font-family: 'Space Grotesk', sans-serif;
          font-size: clamp(32px,4vw,45px);
          line-height: 1.18;
          letter-spacing: -1.8px;
          font-weight: 600;
        }

        .s-description {
          max-width: 540px;
          margin-top: 17px;
          color: var(--muted);
          font-size: 13px;
          line-height: 1.9;
        }

        .s-dark-section {
          background: #0d0b12;
          border-top: 1px solid var(--line);
          border-bottom: 1px solid var(--line);
        }

        /* SERVIÇOS */

        .s-section-header {
          display: flex;
          justify-content: space-between;
          align-items: end;
          gap: 35px;
          margin-bottom: 45px;
        }

        .s-section-header .s-description {
          max-width: 370px;
          margin-bottom: 3px;
        }

        .s-service-grid {
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 17px;
        }

        .s-service {
          padding: 28px 24px;
          min-height: 315px;
          position: relative;
          border: 1px solid var(--line);
          border-radius: 11px;
          background: #111019;
          transition: transform .4s ease,border-color .4s,background .4s;
          overflow: hidden;
        }

        .s-service::after {
          content: "";
          position: absolute;
          width: 160px;
          height: 160px;
          right: -100px;
          top: -100px;
          background: rgba(145,75,234,.18);
          filter: blur(60px);
          transition: .4s;
        }

        .s-service:hover {
          transform: translateY(-7px);
          border-color: rgba(189,145,255,.34);
          background: #15111e;
        }

        .s-service:hover::after {
          right: -45px;
          top: -45px;
        }

        .s-service-number {
          position: absolute;
          top: 30px;
          right: 25px;
          color: #71697b;
          font-size: 10px;
        }

        .s-service-icon {
          width: 47px;
          height: 47px;
          display: grid;
          place-items: center;
          border-radius: 9px;
          background: rgba(145,75,234,.1);
          color: var(--purple-light);
          font-size: 22px;
          margin-bottom: 25px;
          transition: .35s;
        }

        .s-service:hover .s-service-icon {
          background: #8744db;
          color: white;
          transform: translateY(-3px);
        }

        .s-service h3 {
          font-family: 'Space Grotesk',sans-serif;
          font-size: 17px;
          margin-bottom: 13px;
        }

        .s-service p {
          color: var(--muted);
          font-size: 12px;
          line-height: 1.85;
          min-height: 88px;
        }

        .s-features {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
          margin-top: 19px;
        }

        .s-feature {
          padding: 6px 9px;
          color: #b9a1d9;
          font-size: 9px;
          border: 1px solid rgba(145,75,234,.14);
          background: rgba(145,75,234,.06);
          border-radius: 4px;
        }

        /* SOBRE */

        .s-about-grid {
          display: grid;
          grid-template-columns: .9fr 1.1fr;
          align-items: center;
          gap: 75px;
        }

        .s-about-visual {
          min-height: 370px;
          display: grid;
          place-items: center;
          border: 1px solid var(--line);
          border-radius: 14px;
          background: radial-gradient(circle,rgba(145,75,234,.15),transparent 65%),#100e16;
          position: relative;
        }

        .s-about-visual::before,
        .s-about-visual::after {
          content: "";
          position: absolute;
          width: 220px;
          height: 220px;
          border: 1px solid rgba(189,145,255,.12);
          border-radius: 50%;
        }

        .s-about-visual::after {
          width: 300px;
          height: 300px;
        }

        .s-about-visual img {
          width: 150px;
          height: 150px;
          object-fit: contain;
          position: relative;
          z-index: 1;
          filter: drop-shadow(0 0 30px rgba(145,75,234,.4));
          animation: s-float 7s ease-in-out infinite;
        }

        .s-about-content .s-description {
          max-width: 100%;
        }

        .s-highlight {
          margin-top: 25px;
          padding: 16px 19px;
          border-left: 2px solid var(--purple);
          background: rgba(145,75,234,.07);
          color: #c9bfd6;
          font-size: 12px;
          line-height: 1.9;
        }

        /* DIFERENCIAIS */

        .s-advantages {
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 17px;
          margin-top: 42px;
        }

        .s-advantage {
          padding: 25px 22px;
          background: rgba(255,255,255,.015);
          border: 1px solid var(--line);
          border-radius: 10px;
          transition: .35s;
        }

        .s-advantage:hover {
          transform: translateY(-5px);
          border-color: rgba(189,145,255,.35);
          background: rgba(145,75,234,.045);
        }

        .s-advantage-icon {
          color: var(--purple-light);
          font-size: 25px;
          margin-bottom: 18px;
          display: inline-block;
          transition: transform .4s;
        }

        .s-advantage:hover .s-advantage-icon {
          transform: scale(1.15);
        }

        .s-advantage h3 {
          font-size: 14px;
          margin-bottom: 10px;
        }

        .s-advantage p {
          color: var(--muted);
          font-size: 11px;
          line-height: 1.8;
        }

        /* TECNOLOGIA */

        .s-tech-strip {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 35px;
        }

        .s-tech-item {
          padding: 10px 15px;
          border: 1px solid var(--line);
          border-radius: 6px;
          color: #aaa1b4;
          font-size: 10px;
          transition: .3s;
        }

        .s-tech-item:hover {
          border-color: rgba(189,145,255,.4);
          color: white;
          background: rgba(145,75,234,.08);
        }

        /* CONTATO */

        .s-contact {
          padding: 105px 0;
        }

        .s-contact-box {
          padding: 78px 25px;
          text-align: center;
          position: relative;
          overflow: hidden;
          border-radius: 15px;
          border: 1px solid rgba(189,145,255,.2);
          background: radial-gradient(ellipse at 50% 120%,rgba(145,75,234,.22),transparent 65%),#110e18;
          transition: border-color .4s;
        }

        .s-contact-box:hover {
          border-color: rgba(189,145,255,.4);
        }

        .s-contact-box .s-title {
          max-width: 650px;
          margin: auto;
        }

        .s-contact-box .s-description {
          margin: 18px auto 28px;
          max-width: 480px;
        }

        /* FOOTER */

        .s-footer {
          border-top: 1px solid var(--line);
          padding: 27px 0;
        }

        .s-footer-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 20px;
        }

        .s-footer p {
          color: #77717f;
          font-size: 10px;
        }

        .s-footer-links {
          display: flex;
          gap: 20px;
          font-size: 11px;
          color: #aaa2b2;
        }

        .s-footer-links a:hover {
          color: var(--purple-light);
        }

        /* WHATSAPP */

        .s-whatsapp {
          position: fixed;
          bottom: 24px;
          right: 24px;
          z-index: 90;
          width: 52px;
          height: 52px;
          border-radius: 50%;
          border: 0;
          background: #20c96b;
          color: white;
          font-size: 21px;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 5px 25px rgba(32,201,107,.2);
          transition: transform .3s,box-shadow .3s;
        }

        .s-whatsapp:hover {
          transform: translateY(-5px) scale(1.06);
          box-shadow: 0 8px 30px rgba(32,201,107,.4);
        }

        /* RESPONSIVIDADE */

        @media(max-width: 850px) {
          .s-hero {
            grid-template-columns: 1fr 1fr;
          }

          .s-hero h1 {
            font-size: 49px;
          }

          .s-about-grid {
            gap: 35px;
          }
        }

        @media(max-width: 680px) {
          .s-container {
            width: calc(100% - 36px);
          }

          .s-nav {
            height: 70px;
          }

          .s-menu {
            display: block;
          }

          .s-nav-links {
            display: none;
            position: absolute;
            top: 70px;
            left: 0;
            right: 0;
            padding: 25px 20px;
            background: #100e16;
            border-bottom: 1px solid var(--line);
            flex-direction: column;
            align-items: stretch;
            gap: 22px;
          }

          .s-nav-links.open {
            display: flex;
          }

          .s-nav-cta {
            text-align: center;
          }

          .s-hero {
            grid-template-columns: 1fr;
            padding-top: 75px;
            gap: 25px;
          }

          .s-hero h1 {
            font-size: clamp(43px,11vw,57px);
            letter-spacing: -2.5px;
          }

          .s-hero-description {
            font-size: 13px;
          }

          .s-visual {
            min-height: 340px;
          }

          .s-logo-frame {
            width: min(75%,290px);
          }

          .s-float-one {
            top: 25px;
            left: 0;
          }

          .s-float-two {
            bottom: 30px;
            right: 0;
          }

          .s-section {
            padding: 75px 0;
          }

          .s-section-header {
            display: block;
            margin-bottom: 30px;
          }

          .s-section-header .s-description {
            margin-top: 15px;
          }

          .s-title {
            font-size: 34px;
          }

          .s-service-grid,
          .s-advantages {
            grid-template-columns: 1fr;
          }

          .s-service {
            min-height: auto;
          }

          .s-service p {
            min-height: auto;
          }

          .s-about-grid {
            grid-template-columns: 1fr;
            gap: 35px;
          }

          .s-about-visual {
            min-height: 290px;
          }

          .s-tech-strip {
            justify-content: flex-start;
          }

          .s-contact {
            padding: 70px 0;
          }

          .s-contact-box {
            padding: 60px 20px;
          }

          .s-footer-content {
            flex-direction: column;
            align-items: flex-start;
          }

          .s-whatsapp {
            right: 16px;
            bottom: 16px;
          }
        }

        @media(prefers-reduced-motion: reduce) {
          .sankas *,
          .sankas *::before,
          .sankas *::after {
            animation: none !important;
            transition: none !important;
            scroll-behavior: auto !important;
          }

          .s-reveal {
            opacity: 1;
            transform: none;
          }
        }
      `}</style>
  
      {/* HEADER */}
      <header className="s-header">
        <div className="s-container s-nav">
          <a href="#inicio" className="s-brand" onClick={closeMenu}>
            <img src="/sankas.png" alt="SANKAS TECH" />
            <div>SANKAS <span>TECH</span></div>
          </a>

          <button
            className="s-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Abrir menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "×" : "☰"}
          </button>

          <nav className={`s-nav-links ${menuOpen ? "open" : ""}`}>
            <a href="#inicio" onClick={closeMenu}>Início</a>
            <a href="#sobre" onClick={closeMenu}>Sobre</a>
            <a href="#servicos" onClick={closeMenu}>Serviços</a>
            <a href="#diferenciais" onClick={closeMenu}>Diferenciais</a>
            <a href="#contato" className="s-nav-cta" onClick={closeMenu}>
              Vamos conversar ↗
            </a>
          </nav>
        </div>
      </header>

      <main>

        {/* HERO */}
        <section className="s-container s-hero" id="inicio">
          <div className="s-hero-content">
            <div className="s-eyebrow">
              <span className="s-dot"></span>
              Tecnologia que transforma
            </div>

            <h1>
              Seu negócio.
              <br />
              Novas <span className="s-gradient">possibilidades.</span>
            </h1>

            <p className="s-hero-description">
              Criamos sites, sistemas web e automações sob medida.
              Transformamos ideias em soluções digitais que simplificam
              processos e impulsionam negócios.
            </p>

            <div className="s-actions">
              <button
                className="s-button s-primary"
                onClick={() => contact(
                  "Olá! Conheci a SANKAS TECH pelo site e gostaria de conversar sobre um projeto."
                )}
              >
                Começar um projeto <span>↗</span>
              </button>

              <a href="#servicos" className="s-button s-secondary">
                Conhecer soluções ↓
              </a>
            </div>

            <p className="s-hero-note">
              ✦ Desenvolvimento digital pensado para você.
            </p>
          </div>

          <div className="s-visual">
            <div className="s-orbit"></div>

            <div className="s-logo-frame">
              <img
                src="/sankas_simbolo_sem_fundo.png"
                alt="Símbolo SANKAS TECH"
              />
            </div>

            <div className="s-float-card s-float-one">
              <div className="s-float-icon">⌘</div>
              <strong>Desenvolvimento</strong>
              <small>Ideias em soluções digitais.</small>
            </div>

            <div className="s-float-card s-float-two">
              <div className="s-float-icon">✧</div>
              <strong>Inovação</strong>
              <small>Tecnologia com propósito.</small>
            </div>
          </div>
        </section>

        {/* SERVIÇOS */}
        <section className="s-section s-dark-section" id="servicos">
          <div className="s-container">
            <div className="s-section-header s-reveal">
              <div>
                <div className="s-label">O que fazemos</div>
                <h2 className="s-title">
                  Soluções digitais para
                  <br />
                  <span className="s-gradient">desafios reais.</span>
                </h2>
              </div>

              <p className="s-description">
                Unimos desenvolvimento, criatividade e tecnologia
                para construir ferramentas que fazem sentido para
                cada negócio.
              </p>
            </div>

            <div className="s-service-grid">
              {services.map((service, index) => (
                <article
                  className={`s-service s-reveal s-delay-${index + 1}`}
                  key={service.number}
                >
                  <span className="s-service-number">{service.number}</span>
                  <div className="s-service-icon">{service.icon}</div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <div className="s-features">
                    {service.features.map((feature) => (
                      <span className="s-feature" key={feature}>
                        {feature}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SOBRE */}
        <section className="s-section" id="sobre">
          <div className="s-container s-about-grid">
            <div className="s-about-visual s-reveal">
              <img
                src="/sankas_simbolo_sem_fundo.png"
                alt="SANKAS TECH"
              />
            </div>

            <div className="s-about-content s-reveal s-delay-1">
              <div className="s-label">Sobre a SANKAS TECH</div>

              <h2 className="s-title">
                Tecnologia desenvolvida
                <br />
                <span className="s-gradient">para evoluir.</span>
              </h2>

              <p className="s-description">
                A SANKAS TECH é uma empresa de desenvolvimento de
                soluções digitais, dedicada a transformar ideias
                em produtos tecnológicos.
              </p>

              <p className="s-description">
                Trabalhamos com criação de sites, sistemas web e
                automações personalizadas, sempre buscando unir
                funcionalidade, experiência e eficiência.
              </p>

              <div className="s-highlight">
                Nosso objetivo é aproximar a tecnologia das
                necessidades reais das pessoas e empresas,
                desenvolvendo soluções que simplificam o cotidiano
                e abrem novas possibilidades.
              </div>
            </div>
          </div>
        </section>

        {/* DIFERENCIAIS */}
        <section className="s-section s-dark-section" id="diferenciais">
          <div className="s-container">
            <div className="s-reveal">
              <div className="s-label">Por que a SANKAS TECH?</div>

              <h2 className="s-title">
                Mais do que desenvolver.
                <br />
                <span className="s-gradient">Criar possibilidades.</span>
              </h2>

              <p className="s-description">
                Cada projeto começa com uma necessidade e termina
                com uma solução pensada para fazer a diferença.
              </p>
            </div>

            <div className="s-advantages">
              <article className="s-advantage s-reveal s-delay-1">
                <div className="s-advantage-icon">✳</div>
                <h3>Personalização</h3>
                <p>
                  Soluções construídas de acordo com os objetivos
                  e necessidades de cada projeto.
                </p>
              </article>

              <article className="s-advantage s-reveal s-delay-2">
                <div className="s-advantage-icon">⌁</div>
                <h3>Tecnologia moderna</h3>
                <p>
                  Ferramentas e tecnologias atuais para desenvolver
                  produtos digitais eficientes.
                </p>
              </article>

              <article className="s-advantage s-reveal s-delay-3">
                <div className="s-advantage-icon">◈</div>
                <h3>Foco em resultados</h3>
                <p>
                  Desenvolvimento orientado à resolução de
                  problemas e otimização de processos.
                </p>
              </article>
            </div>

            <div className="s-tech-strip s-reveal">
              {technologies.map((technology) => (
                <span className="s-tech-item" key={technology}>
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* CONTATO */}
        <section className="s-contact" id="contato">
          <div className="s-container">
            <div className="s-contact-box s-reveal">
              <div className="s-label">Vamos tirar sua ideia do papel?</div>

              <h2 className="s-title">
                O próximo passo do seu negócio
                <br />
                pode começar <span className="s-gradient">aqui.</span>
              </h2>

              <p className="s-description">
                Conte um pouco sobre seu projeto. Vamos conversar
                sobre como a tecnologia pode ajudar você.
              </p>

              <button
                className="s-button s-primary"
                onClick={() => contact(
                  "Olá! Gostaria de conhecer os serviços da SANKAS TECH e conversar sobre um projeto."
                )}
              >
                Conversar pelo WhatsApp ↗
              </button>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="s-footer">
        <div className="s-container s-footer-content">
          <a href="#inicio" className="s-brand">
            <img src="/sankas.png" alt="SANKAS TECH" />
            <div>SANKAS <span>TECH</span></div>
          </a>

          <p>
            © {new Date().getFullYear()} SANKAS TECH. Todos os direitos reservados.
          </p>

          <div className="s-footer-links">
            <a href="#sobre">Sobre</a>
            <a href="#servicos">Serviços</a>
            <a href="#contato">Contato</a>
          </div>
        </div>
      </footer>

      {/* WHATSAPP */}
      <button
        className="s-whatsapp"
        onClick={() => contact(
          "Olá! Vim pelo site da SANKAS TECH e gostaria de conhecer os serviços."
        )}
        aria-label="Falar com a SANKAS TECH pelo WhatsApp"
        title="Fale conosco"
      >
        ◉
      </button>

    </div>
  );
}

export default App;
