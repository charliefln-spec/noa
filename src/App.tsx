import {useCallback, useEffect, useRef, useState} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  CAMPAIGN_CARDS,
  ESSENCE_CARDS,
  FAQ_ITEMS,
  LOOK_ITEMS,
  buildWhatsAppUrl,
} from './data/catalog';
import {BarbatanasSvg, SvgSpriteSymbols} from './components/SvgSymbols';
import {CollectionStage} from './components/CollectionStage';
import {LookbookGallery} from './components/LookbookGallery';
import {MeasurementGuide} from './components/MeasurementGuide';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showIntro, setShowIntro] = useState(() =>
    typeof document !== 'undefined' ? document.documentElement.classList.contains('intro') : false
  );

  // Wholesale / Revenda form state
  const [resellerName, setResellerName] = useState('');
  const [resellerCity, setResellerCity] = useState('');
  const [resellerInsta, setResellerInsta] = useState('');

  const resellerWaUrl = buildWhatsAppUrl(
    `Oi! Quero revender Dulce. Nome: ${resellerName.trim() || '__'}. Cidade: ${resellerCity.trim() || '__'}. Instagram: ${resellerInsta.trim() || '__'}.`
  );

  const scrollToTarget = useCallback((selector: string) => {
    const el = selector.length > 1 ? document.querySelector(selector) : null;
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el as HTMLElement, {duration: 1.6});
    } else {
      el.scrollIntoView({behavior: 'smooth'});
    }
  }, []);

  useEffect(() => {
    const H = document.documentElement;
    const isStatic = /[?&]estatico=1/.test(location.search);
    const reducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isStatic || reducedMotion) {
      setShowIntro(false);
      return;
    }

    const desk = matchMedia('(min-width:901px)').matches;
    const mouse = matchMedia('(hover:hover) and (pointer:fine) and (min-width:901px)').matches;

    H.classList.add('gs');
    if (desk) {
      H.classList.add('gs-d');
    } else {
      H.classList.remove('gs-d');
      H.classList.add('gs-m');
    }

    const safetyTimer = window.setTimeout(() => setShowIntro(false), 2400);

    // Lenis smooth scroll synced with ScrollTrigger
    H.style.scrollBehavior = 'auto';
    const lenis = new Lenis({
      duration: 1.25,
      smoothWheel: true,
      easing: (t) => 1 - Math.pow(1 - t, 4),
    });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Word mask splitting helper with cleanup tracking for StrictMode
    const originalHtmlMap = new Map<Element, string>();
    const splitWords = (el: Element | null) => {
      if (!el) return [] as HTMLElement[];
      if (!originalHtmlMap.has(el)) {
        originalHtmlMap.set(el, el.innerHTML);
      }
      const nodes = Array.from(el.childNodes);
      el.innerHTML = '';
      nodes.forEach((n) => {
        let target: Node = el;
        if (n.nodeType === 1) {
          target = (n as Element).cloneNode(false);
          el.appendChild(target);
        }
        (n.textContent || '').split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            target.appendChild(document.createTextNode(' '));
          } else {
            const outer = document.createElement('span');
            outer.className = 'wm-o';
            const inner = document.createElement('span');
            inner.className = 'wm-i';
            inner.textContent = part;
            outer.appendChild(inner);
            target.appendChild(outer);
          }
        });
      });
      return Array.from(el.querySelectorAll('.wm-i')) as HTMLElement[];
    };

    const magneticCleanups: Array<() => void> = [];

    const ctx = gsap.context(() => {
      // Hero + Intro opening sequence
      const heroHeading = document.querySelector('.hero h1');
      const hp = splitWords(heroHeading);
      const heroIn = document.querySelectorAll('.hero .h-in');
      const heroImg = document.querySelector('.hero .dir img');
      const introEl = document.getElementById('intro');

      gsap.set(hp, {yPercent: 115});
      gsap.set(heroIn, {opacity: 0, y: 18});

      const barbH = document.querySelectorAll('.hero .barbatanas path');
      barbH.forEach((p) => p.setAttribute('pathLength', '1'));
      gsap.set(barbH, {strokeDasharray: 1, strokeDashoffset: 1});

      const tl = gsap.timeline({
        onComplete: () => setShowIntro(false),
      });

      if (introEl && H.classList.contains('intro')) {
        tl.fromTo('#intro .mk', {opacity: 0, y: 10}, {opacity: 1, y: 0, duration: 0.5, ease: 'power3.out'})
          .fromTo(
            '#intro .wm',
            {letterSpacing: '.2em', paddingLeft: '.2em'},
            {letterSpacing: '.38em', paddingLeft: '.38em', duration: 0.75, ease: 'power3.out'},
            '<'
          )
          .to('#intro .mk', {opacity: 0, y: -10, duration: 0.25, ease: 'power2.in'})
          .to('#intro .c1', {yPercent: -100, duration: 0.7, ease: 'expo.inOut'}, '-=.1')
          .to('#intro .c2', {yPercent: 100, duration: 0.7, ease: 'expo.inOut'}, '<');
      }

      tl.fromTo(
        heroImg,
        {scale: 1.08},
        {scale: 1, duration: 2.4, ease: 'expo.out'},
        introEl && H.classList.contains('intro') ? '<.15' : 0
      )
        .to(hp, {yPercent: 0, duration: 1.2, stagger: 0.08, ease: 'expo.out'}, '<.35')
        .to(heroIn, {opacity: 1, y: 0, duration: 1, stagger: 0.1, ease: 'power3.out'}, '<.25')
        .to(barbH, {strokeDashoffset: 0, duration: 1.6, stagger: 0.05, ease: 'power2.inOut'}, '<')
        .from(
          'header,.aviso',
          {yPercent: -100, opacity: 0, duration: 1, ease: 'power3.out', clearProps: 'transform,opacity'},
          '<'
        );

      // Hero parallax
      gsap.to('.hero .dir', {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true},
      });

      if (desk) {
        gsap.to('.hero .esq', {
          yPercent: -12,
          opacity: 0.2,
          ease: 'none',
          scrollTrigger: {trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true},
        });
      }

      // Section text & clip-path reveals
      document.querySelectorAll('.rv-t').forEach((h) => {
        const w = splitWords(h);
        gsap.from(w, {
          yPercent: 115,
          duration: 1.2,
          stagger: 0.07,
          ease: 'expo.out',
          scrollTrigger: {trigger: h, start: 'top 88%', once: true},
        });
      });

      document.querySelectorAll('.rv').forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 24,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {trigger: el, start: 'top 94%', once: true},
        });
      });

      document.querySelectorAll('.cort').forEach((el) => {
        gsap.fromTo(
          el,
          {clipPath: 'inset(12% 7% 12% 7%)'},
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.6,
            ease: 'expo.out',
            scrollTrigger: {trigger: el, start: 'top 88%', once: true},
          }
        );
      });

      ScrollTrigger.batch('.lk', {
        start: 'top 92%',
        once: true,
        onEnter: (batch) => {
          gsap.from(batch, {opacity: 0, y: 30, duration: 1, stagger: 0.1, ease: 'power3.out'});
        },
      });

      document.querySelectorAll('.par img').forEach((img) => {
        gsap.fromTo(
          img,
          {yPercent: -6},
          {
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true},
          }
        );
      });

      // Cena 2: Manifesto lace-slit mask & lacing animation
      const mf = document.querySelector('.manif');
      if (mf) {
        const f1 = mf.querySelector('.mf-1 .mf-foto');
        const t1 = mf.querySelector('.mf-1 .mf-tx');
        const t2 = mf.querySelector('.mf-2 .mf-tx');
        const i2 = mf.querySelector('.mf-2 .mf-foto img');

        if (t2) gsap.set(t2, {autoAlpha: 0, y: 40});
        const w1 = splitWords(t1?.querySelector('h2') || null);
        gsap.from(w1, {
          yPercent: 115,
          duration: 1.2,
          stagger: 0.08,
          ease: 'expo.out',
          scrollTrigger: {trigger: mf, start: 'top 70%', once: true},
        });

        const m = gsap.timeline({
          scrollTrigger: {trigger: mf, start: 'top top', end: 'bottom bottom', scrub: 0.6},
        });
        m.to({}, {duration: 1.2}, 0)
          .to(t1, {autoAlpha: 0, y: -40, duration: 0.22, ease: 'power2.in'}, 0.22)
          .to(f1, {'--m': 0, duration: 0.6, ease: 'power2.inOut'}, 0.28)
          .set(f1, {autoAlpha: 0}, 0.88)
          .fromTo(i2, {scale: 1.08}, {scale: 1, duration: 0.8, ease: 'none'}, 0.28)
          .to(t2, {autoAlpha: 1, y: 0, duration: 0.28, ease: 'power2.out'}, 0.5);

        const cx = document.querySelector('.cad-x');
        if (cx) {
          gsap.fromTo(
            cx,
            {strokeDasharray: 1, strokeDashoffset: 1},
            {
              strokeDashoffset: 0,
              duration: 1.8,
              ease: 'power2.inOut',
              scrollTrigger: {trigger: '.manif-fim', start: 'top 92%', once: true},
            }
          );
        }
      }

      // Cena 3: Sticky collection color-changing stage (desktop >= 901px)
      const palco = document.querySelector('.c3-palco') as HTMLElement | null;
      if (palco && desk) {
        const trilho = document.querySelector('.c3-trilho') as HTMLElement;
        const fs = palco.querySelector('.c3-fs');
        const navEl = palco.querySelector('.c3-nav');
        const noite = palco.querySelector('.c3-noite');
        const fim = document.querySelector('.c3-fim');
        const pecas = Array.from(document.querySelectorAll('.peca')) as HTMLElement[];
        const fotos = Array.from(palco.querySelectorAll('.c3-f'));
        const nav = Array.from(palco.querySelectorAll('.c3-nav li'));

        let atual = -1;
        const ativa = (i: number) => {
          if (i === atual) return;
          atual = i;
          const p = pecas[i];
          const cl = p.classList.contains('claro');
          gsap.to(palco, {
            backgroundColor: p.dataset.bg || '#E9DCC6',
            duration: 0.5,
            ease: 'power2.out',
            overwrite: 'auto',
          });
          palco.classList.toggle('claro', cl);
          trilho.classList.toggle('claro', cl);
          pecas.forEach((q, k) => q.classList.toggle('ativa', k === i));
          fotos.forEach((f, k) =>
            gsap.to(f, {
              autoAlpha: k === i ? 1 : 0,
              scale: k === i ? 1 : 1.03,
              duration: 0.5,
              ease: 'power2.out',
              overwrite: 'auto',
            })
          );
          nav.forEach((n, k) => n.classList.toggle('on', k === i));
        };

        gsap.set(fotos, {autoAlpha: 0});
        gsap.set(fotos[0], {autoAlpha: 1});
        gsap.set(palco, {backgroundColor: pecas[0].dataset.bg || '#E9DCC6'});
        pecas[0].classList.add('ativa');
        trilho.classList.toggle('claro', pecas[0].classList.contains('claro'));
        palco.classList.toggle('claro', pecas[0].classList.contains('claro'));
        atual = 0;

        pecas.forEach((p, i) => {
          ScrollTrigger.create({
            trigger: p,
            start: 'top 55%',
            end: 'bottom 55%',
            onToggle: (s) => {
              if (s.isActive) ativa(i);
            },
          });
          const c = p.querySelectorAll('.pc-esq,.pc-dir');
          const t = gsap.timeline({
            scrollTrigger: {trigger: p, start: 'top bottom', end: 'bottom top', scrub: 0.3},
          });
          t.to({}, {duration: 1}, 0)
            .fromTo(
              c,
              {autoAlpha: 0, y: 50},
              {autoAlpha: 1, y: 0, duration: 0.16, ease: 'power2.out'},
              i === 0 ? 0 : 0.32
            )
            .to(c, {autoAlpha: 0, y: -50, duration: 0.1, ease: 'power2.in'}, 0.56);
        });

        if (fim) {
          gsap
            .timeline({
              scrollTrigger: {trigger: fim, start: 'top 68%', end: 'bottom bottom', scrub: 0.3},
            })
            .to(navEl, {autoAlpha: 0, duration: 0.2}, 0)
            .fromTo(
              fs,
              {scale: 1, autoAlpha: 1},
              {scale: 0.86, autoAlpha: 0, duration: 0.75, ease: 'power2.in'},
              0.05
            )
            .fromTo(noite, {opacity: 0}, {opacity: 1, duration: 0.8, ease: 'power1.inOut'}, 0.2);
        }
      }

      // Cena 7: Golden thread and stars
      const fio = document.querySelector('.passos .fio');
      const st = document.querySelectorAll('.passo .st');
      const ps = document.querySelectorAll('.passo');
      if (fio) {
        const t = gsap.timeline({
          scrollTrigger: {trigger: '.passos', start: 'top 82%', once: true},
        });
        t.fromTo(
          fio,
          desk ? {scaleX: 0} : {scaleY: 0},
          desk
            ? {scaleX: 1, duration: 1.6, ease: 'power2.inOut'}
            : {scaleY: 1, duration: 1.6, ease: 'power2.inOut'}
        );
        st.forEach((s, i) => {
          t.fromTo(
            s,
            {opacity: 0.15, scale: 0.4},
            {opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(2)', transformOrigin: '50% 50%'},
            0.2 + i * 0.6
          );
          t.from(
            ps[i].querySelectorAll('b,span'),
            {opacity: 0, y: 16, duration: 0.8, ease: 'power3.out'},
            0.25 + i * 0.6
          );
        });
      }

      // Cena 9: Closing boning paths & monogram
      const barbF = document.querySelectorAll('.fecho .barbatanas path');
      barbF.forEach((p) => p.setAttribute('pathLength', '1'));
      gsap.fromTo(
        barbF,
        {strokeDasharray: 1, strokeDashoffset: 1},
        {
          strokeDashoffset: 0,
          duration: 1.6,
          stagger: 0.05,
          ease: 'power2.inOut',
          scrollTrigger: {trigger: '.fecho', start: 'top 75%', once: true},
        }
      );
      gsap.from('.fecho .mono', {
        opacity: 0,
        y: 20,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {trigger: '.fecho', start: 'top 75%', once: true},
      });

      // Magnetic desktop buttons
      if (mouse) {
        document.querySelectorAll('.btn:not(.btn-tx)').forEach((b) => {
          const onMove = (e: Event) => {
            const me = e as MouseEvent;
            const r = b.getBoundingClientRect();
            gsap.to(b, {
              x: (me.clientX - r.left - r.width / 2) * 0.22,
              y: (me.clientY - r.top - r.height / 2) * 0.32,
              duration: 0.4,
              ease: 'power3',
            });
          };
          const onLeave = () => {
            gsap.to(b, {x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1,.4)'});
          };
          b.addEventListener('mousemove', onMove);
          b.addEventListener('mouseleave', onLeave);
          magneticCleanups.push(() => {
            b.removeEventListener('mousemove', onMove);
            b.removeEventListener('mouseleave', onLeave);
          });
        });
      }
    }, rootRef);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(refresh);
    }

    return () => {
      window.clearTimeout(safetyTimer);
      window.removeEventListener('load', refresh);
      magneticCleanups.forEach((fn) => fn());
      ctx.revert();
      originalHtmlMap.forEach((html, el) => {
        el.innerHTML = html;
      });
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const heroWaMsg = 'Oi! Vim pelo site da Dulce e quero encomendar um corset.';
  const poaWaMsg = 'Oi! Quero encomendar o corset de poá.';
  const lookWaMsg = 'Oi! Quero ajuda pra escolher o corset do meu look.';
  const faqWaMsg = 'Oi! Tenho uma dúvida antes de encomendar.';
  const closeWaMsg = 'Oi! Vim pelo site da Dulce e quero encomendar o meu corset.';
  const nextColorWaMsg = 'Oi! Quero ser avisada da próxima cor da Dulce.';

  return (
    <div ref={rootRef}>
      <SvgSpriteSymbols />

      {showIntro && (
        <div id="intro" aria-hidden="true">
          <div className="c1" />
          <div className="c2" />
          <div className="mk" style={{['--logo-bg' as string]: '#0E0907'}}>
            <svg>
              <use href="#dc" />
            </svg>
            <span className="wm">Dulce</span>
          </div>
        </div>
      )}

      <div className="aviso">
        <div className="wrap">
          <span className="av-l">Pré-venda de lançamento aberta · Encomendas pelo WhatsApp</span>
          <span className="av-c">Pré-venda aberta</span>
          <a
            href={buildWhatsAppUrl(heroWaMsg)}
            target="_blank"
            rel="noopener noreferrer"
            data-pendente="whatsapp"
          >
            Encomendar
          </a>
        </div>
      </div>

      <header>
        <div className="wrap top">
          <nav className="menu" aria-label="Menu principal">
            <a
              href="#colecao"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget('#colecao');
              }}
            >
              Coleção
            </a>
            <a
              href="#galeria"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget('#galeria');
              }}
            >
              Galeria
            </a>
            <a
              href="#como-encomendar"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget('#como-encomendar');
              }}
            >
              Como encomendar
            </a>
            <a
              href="#medidas"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget('#medidas');
              }}
            >
              Medidas
            </a>
            <a
              href="#duvidas"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget('#duvidas');
              }}
            >
              Dúvidas
            </a>
          </nav>

          <button
            type="button"
            className="burger"
            aria-label="Abrir menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((v) => !v)}
          >
            <i />
            <i />
          </button>

          <a
            className="marca"
            href="#topo"
            style={{['--logo-bg' as string]: '#0E0907'}}
            aria-label="Dulce, início"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget('#topo');
            }}
          >
            <svg aria-hidden="true">
              <use href="#dc" />
            </svg>
            <span>Dulce</span>
          </a>

          <a
            className="btn btn-sm btn-2 acao"
            href={buildWhatsAppUrl(heroWaMsg)}
            target="_blank"
            rel="noopener noreferrer"
            data-pendente="whatsapp"
          >
            <svg>
              <use href="#wa" />
            </svg>
            Encomendar
          </a>

          <a
            className="wa-m"
            href={buildWhatsAppUrl(heroWaMsg)}
            target="_blank"
            rel="noopener noreferrer"
            data-pendente="whatsapp"
            aria-label="Encomendar pelo WhatsApp"
          >
            <svg>
              <use href="#wa" />
            </svg>
          </a>
        </div>

        <nav
          className={`menu-m${mobileMenuOpen ? ' on' : ''}`}
          aria-label="Menu do celular"
        >
          {[
            {href: '#colecao', label: 'Coleção'},
            {href: '#galeria', label: 'Galeria'},
            {href: '#como-encomendar', label: 'Como encomendar'},
            {href: '#medidas', label: 'Medidas'},
            {href: '#duvidas', label: 'Dúvidas'},
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                scrollToTarget(item.href);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main id="topo">
        {/* ===== CENA 1 · ABERTURA ===== */}
        <section className="hero" id="cena-1">
          <div className="esq">
            <BarbatanasSvg />
            <span className="ey h-in">
              <svg>
                <use href="#estrela" />
              </svg>
              Lançamento nacional
            </span>
            <h1 className="t">
              A Dulce também é <em>beleza.</em>
            </h1>
            <p className="sub h-in">
              Corsets pra usar por cima. Feitos por encomenda, no seu tamanho.
            </p>
            <div className="bts h-in">
              <a
                className="btn btn-1"
                href="#colecao"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget('#colecao');
                }}
              >
                Escolher o meu{' '}
                <svg viewBox="0 0 24 24">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
              <a
                className="btn btn-tx"
                href={buildWhatsAppUrl(heroWaMsg)}
                target="_blank"
                rel="noopener noreferrer"
                data-pendente="whatsapp"
              >
                Encomendar pelo WhatsApp
              </a>
            </div>
            <div className="tri h-in">
              Elegância{' '}
              <svg>
                <use href="#estrela" />
              </svg>{' '}
              Estrutura{' '}
              <svg>
                <use href="#estrela" />
              </svg>{' '}
              Liberdade
            </div>
          </div>

          <div className="dir">
            <img
              src="/img/trench.jpg"
              width={1170}
              height={1432}
              referrerPolicy="no-referrer"
              alt="Mulher de corset Noir de renda preta usado por cima, com trench creme bordado Dulce e jeans"
              fetchPriority="high"
            />
            <div className="legenda h-in">
              <b>Corset Noir</b>com trench e jeans
            </div>
          </div>
        </section>

        {/* ===== CENA 2 · MANIFESTO ===== */}
        <section className="manif" id="cena-2" aria-label="Manifesto">
          <div className="mf-palco">
            <div className="mf-b mf-1">
              <div className="mf-tx">
                <span className="ey">
                  <svg>
                    <use href="#estrela" />
                  </svg>
                  Do aperto à liberdade
                </span>
                <h2 className="t h-cena">
                  Ele nasceu <em>escondido.</em>
                </h2>
              </div>
              <figure className="mf-foto">
                <img
                  src="/img/detalhe-renda.jpg"
                  width={960}
                  height={925}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  alt="Detalhe da renda preta e das barbatanas do Corset Noir"
                />
              </figure>
            </div>

            <div className="mf-b mf-2">
              <div className="mf-tx">
                <h2 className="t h-cena">
                  Eu trouxe ele <em>pra fora.</em>
                </h2>
                <p>
                  O corset foi feito pra apertar por baixo da roupa. Aqui ele é o look. Com jeans,
                  com trench, com o que você quiser.
                </p>
                <div className="tri">
                  Elegância{' '}
                  <svg>
                    <use href="#estrela" />
                  </svg>{' '}
                  Estrutura{' '}
                  <svg>
                    <use href="#estrela" />
                  </svg>{' '}
                  Liberdade
                </div>
              </div>
              <figure className="mf-foto">
                <img
                  src="/img/trench.jpg"
                  width={1170}
                  height={1432}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  alt="Corset Noir usado por cima, com trench creme e jeans"
                />
              </figure>
            </div>
          </div>
        </section>

        <div className="manif-fim" aria-hidden="true">
          <svg className="cad" viewBox="0 0 1200 44" preserveAspectRatio="xMidYMid meet">
            <g strokeWidth="1">
              <path className="cad-l" d="M0 22H420M780 22H1200" opacity=".5" />
              <circle cx="450" cy="9" r="4" />
              <circle cx="510" cy="9" r="4" />
              <circle cx="570" cy="9" r="4" />
              <circle cx="630" cy="9" r="4" />
              <circle cx="690" cy="9" r="4" />
              <circle cx="750" cy="9" r="4" />
              <circle cx="450" cy="35" r="4" />
              <circle cx="510" cy="35" r="4" />
              <circle cx="570" cy="35" r="4" />
              <circle cx="630" cy="35" r="4" />
              <circle cx="690" cy="35" r="4" />
              <circle cx="750" cy="35" r="4" />
              <path
                className="cad-x"
                pathLength={1}
                d="M450 9L510 35L570 9L630 35L690 9L750 35M750 9L690 35L630 9L570 35L510 9L450 35"
                opacity=".8"
              />
            </g>
          </svg>
        </div>

        {/* ===== CENA 3 · COLEÇÃO ===== */}
        <CollectionStage onNavigate={scrollToTarget} />

        {/* ===== CENA 4 · POÁ ===== */}
        <div className="poa-borda" aria-hidden="true">
          <svg className="pb-st">
            <use href="#estrela" />
          </svg>
          <div className="renda" />
        </div>

        <section className="poa cena" id="cena-4">
          <div className="wrap grid">
            <div>
              <span className="ey">
                <svg>
                  <use href="#estrela" />
                </svg>
                Edição poá
              </span>
              <span className="ey-pend" data-pendente="nome-poa">
                Nome da peça a confirmar com ela
              </span>
              <h2 className="t h-cena rv-t">
                Um pouco de <em>doce</em> na Dulce.
              </h2>
              <p className="ap rv">
                Poá, alça fina e laço preto. Pro dia em que você quer leveza sem perder a atitude.
              </p>
            </div>
            <div className="mini-card rv">
              <dl className="ficha">
                <div>
                  <dt>Preço de lançamento</dt>
                  <dd className="pend" data-pendente="preco">
                    A confirmar com ela
                  </dd>
                </div>
                <div>
                  <dt>Prazo</dt>
                  <dd>Informado no atendimento</dd>
                </div>
              </dl>
              <a
                className="btn btn-3"
                href={buildWhatsAppUrl(poaWaMsg)}
                target="_blank"
                rel="noopener noreferrer"
                data-pendente="whatsapp"
              >
                <svg>
                  <use href="#wa" />
                </svg>
                Encomendar o poá
              </a>
            </div>
          </div>
        </section>

        {/* ===== CENA 4B · TRÊS ESSÊNCIAS ===== */}
        <section className="camp ess cena" id="essencias">
          <div className="wrap">
            <div className="camp-cab">
              <span className="ey">
                <svg>
                  <use href="#estrela" />
                </svg>
                Três essências
              </span>
              <h2 className="t h-cena rv-t">
                Três essências. <em>A mesma mulher.</em>
              </h2>
              <p className="ap rv">
                Profano, Tortura e Dulce. Cada linha é um humor, e a mulher é sempre a mesma. Você
                escolhe qual sai com você hoje.
              </p>
            </div>
            <div className="camp-g">
              {ESSENCE_CARDS.map((item) => (
                <figure className="camp-c rv" key={item.id}>
                  <img
                    src={item.image}
                    loading="lazy"
                    width={1200}
                    height={1500}
                    referrerPolicy="no-referrer"
                    alt={item.alt}
                    style={{objectPosition: '50% 20%'}}
                  />
                  <figcaption>
                    <div>
                      {(item.prefix || item.emphasis) && (
                        <b>
                          {item.prefix} {item.emphasis && <em>{item.emphasis}</em>}
                        </b>
                      )}
                      {item.description && <span>{item.description}</span>}
                    </div>
                    <a
                      href={buildWhatsAppUrl(item.whatsappMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-pendente="whatsapp"
                    >
                      Quero
                    </a>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ===== CENA 5 · COMO USAR ===== */}
        <section className="looks cena" id="cena-5">
          <div className="wrap grid">
            <div>
              <span className="ey">
                <svg>
                  <use href="#estrela" />
                </svg>
                Como usar
              </span>
              <h2 className="t h-cena rv-t">
                Uma peça. <em>Três noites.</em>
              </h2>
              <p className="ap rv">
                O mesmo corset vai do almoço à festa. Muda o que vai por cima e por baixo, ele
                continua sendo o look.
              </p>
            </div>
            <div>
              <div className="lista">
                {LOOK_ITEMS.map((look) => (
                  <div className="lk" key={look.title}>
                    <div className="im">
                      <img
                        src={look.image}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        alt={look.alt}
                        style={{objectPosition: look.objectPosition}}
                      />
                    </div>
                    <div>
                      <b>{look.title}</b>
                      <span>{look.description}</span>
                    </div>
                    <svg>
                      <use href="#estrela" />
                    </svg>
                  </div>
                ))}
              </div>
              <div className="bt-l" style={{marginTop: 34}}>
                <a
                  className="btn btn-2"
                  href={buildWhatsAppUrl(lookWaMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-pendente="whatsapp"
                >
                  Quero montar o meu look
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ===== CENA 5B · CAMPANHA ===== */}
        <section className="camp cena" id="campanha">
          <div className="wrap">
            <div className="camp-cab">
              <span className="ey">
                <svg>
                  <use href="#estrela" />
                </svg>
                A campanha
              </span>
              <h2 className="t h-cena rv-t">
                Cada uma com <em>a sua Dulce.</em>
              </h2>
              <p className="ap rv">
                No bar, no jantar, no aniversário. O corset vai junto e vira o assunto da noite.
              </p>
            </div>
            <div className="camp-g">
              {CAMPAIGN_CARDS.map((card) => (
                <figure className="camp-c rv" key={card.id}>
                  <img
                    src={card.image}
                    loading="lazy"
                    width={1200}
                    height={1607}
                    referrerPolicy="no-referrer"
                    alt={card.alt}
                  />
                  <figcaption>
                    <div>
                      <b>
                        {card.prefix} <em>{card.emphasis}</em>
                      </b>
                      <span>{card.description}</span>
                    </div>
                    <a
                      href={buildWhatsAppUrl(card.whatsappMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-pendente="whatsapp"
                    >
                      Quero
                    </a>
                  </figcaption>
                </figure>
              ))}
            </div>
            <p className="camp-nota">Imagens de campanha.</p>
          </div>
        </section>

        {/* ===== CENA 5C · GALERIA ===== */}
        <LookbookGallery />

        {/* ===== CENA 6 · ACABAMENTO ===== */}
        <section className="acab cena" id="cena-6">
          <div className="wrap grid">
            <figure className="cort par">
              <img
                src="/img/detalhe-renda.jpg"
                width={960}
                height={925}
                loading="lazy"
                referrerPolicy="no-referrer"
                alt="Detalhe de perto da renda e das barbatanas do corset"
              />
            </figure>
            <div>
              <span className="ey">
                <svg>
                  <use href="#estrela" />
                </svg>
                Moda nacional
              </span>
              <h2 className="t h-cena rv-t">
                Feito pra <em>realçar</em> você.
              </h2>

              <div className="atr rv">
                <span className="c">
                  <svg viewBox="0 0 32 32">
                    <path d="M10 5c1 4 1 7-1 10 2 3 2 8 1 12h12c-1-4-1-9 1-12-2-3-2-6-1-10" />
                    <path d="M13 8v17M16 7v19M19 8v17" />
                    <path d="M10 5c2 1.5 4 2 6 2s4-.5 6-2" />
                  </svg>
                </span>
                <div>
                  <b>Modelagem impecável</b>
                  <span>Estrutura que segura e deixa você se mexer.</span>
                </div>
              </div>

              <div className="atr rv">
                <span className="c">
                  <svg viewBox="0 0 32 32">
                    <path d="M6 12l4-5h12l4 5-10 14z" />
                    <path d="M6 12h20M13 7l-2 5 5 14 5-14-2-5" />
                  </svg>
                </span>
                <div>
                  <b>Acabamento premium</b>
                  <span>Renda, cetim e costura pensados pra serem vistos.</span>
                </div>
              </div>

              <div className="atr rv">
                <span className="c">
                  <svg viewBox="0 0 32 32">
                    <path d="M16 26S5 19.5 5 12.5A5.5 5.5 0 0 1 16 10a5.5 5.5 0 0 1 11 2.5C27 19.5 16 26 16 26z" />
                  </svg>
                </span>
                <div>
                  <b>Feito para realçar você</b>
                  <span>Produzido por encomenda, no seu tamanho.</span>
                </div>
              </div>

              <a
                className="btn btn-1"
                href={buildWhatsAppUrl(heroWaMsg)}
                target="_blank"
                rel="noopener noreferrer"
                data-pendente="whatsapp"
              >
                <svg>
                  <use href="#wa" />
                </svg>
                Encomendar agora
              </a>
            </div>
          </div>
        </section>

        {/* ===== CENA 7 · COMO ENCOMENDAR + MEDIDAS ===== */}
        <MeasurementGuide />

        {/* ===== CENA 8 · DÚVIDAS ===== */}
        <section className="faq cena" id="duvidas">
          <div className="wrap grid">
            <div>
              <span className="ey">
                <svg>
                  <use href="#estrela" />
                </svg>
                Dúvidas
              </span>
              <h2 className="t h-cena rv-t">
                Antes de <em>encomendar.</em>
              </h2>
            </div>
            <div>
              {FAQ_ITEMS.map((item) => (
                <details key={item.question}>
                  <summary>{item.question}</summary>
                  <p>
                    {item.answerPrefix}
                    {item.pendingText && (
                      <span className="pend" data-pendente={item.pendingKey}>
                        {item.pendingText}
                      </span>
                    )}
                    {item.answerSuffix}
                  </p>
                </details>
              ))}
              <div className="fim">
                <a
                  className="btn btn-tx"
                  href={buildWhatsAppUrl(faqWaMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-pendente="whatsapp"
                >
                  Ainda tem dúvida? Fala comigo
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ===== CENA 9 · FECHO ===== */}
        <section className="fecho" id="cena-9" style={{['--logo-bg' as string]: '#0E0907'}}>
          <BarbatanasSvg />
          <svg className="mono" aria-hidden="true">
            <use href="#dc" />
          </svg>
          <span className="ey">Pré-venda de lançamento</span>
          <h2 className="t rv-t">
            Seja das <em>primeiras.</em>
          </h2>
          <p className="rv">A primeira produção da Dulce está aberta.</p>
          <div className="bts">
            <a
              className="btn btn-1"
              href={buildWhatsAppUrl(closeWaMsg)}
              target="_blank"
              rel="noopener noreferrer"
              data-pendente="whatsapp"
            >
              <svg>
                <use href="#wa" />
              </svg>
              Encomendar o meu corset
            </a>
            <a
              className="btn btn-tx"
              href={buildWhatsAppUrl(nextColorWaMsg)}
              target="_blank"
              rel="noopener noreferrer"
              data-pendente="whatsapp"
            >
              Me avisa da próxima cor
            </a>
          </div>
          <div className="scr rv">Porque a Dulce também é sinônimo de beleza.</div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div className="rod">
            <div>
              <a
                className="marca"
                href="#topo"
                style={{['--logo-bg' as string]: '#1A110D'}}
                aria-label="Dulce, início"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget('#topo');
                }}
              >
                <svg aria-hidden="true">
                  <use href="#dc" />
                </svg>
                <span>Dulce</span>
              </a>
              <p>Corset e Alta Costura para mulheres que escolhem ser únicas.</p>
            </div>

            <nav aria-label="Ajuda">
              <h4>Ajuda</h4>
              <a
                href="#medidas"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget('#medidas');
                }}
              >
                Guia de medidas
              </a>
              <a
                href="#duvidas"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget('#duvidas');
                }}
              >
                Dúvidas
              </a>
              <span className="pend" data-pendente="troca">
                Política de troca (a confirmar)
              </span>
            </nav>

            <nav aria-label="Contato">
              <h4>Contato</h4>
              <a
                href={buildWhatsAppUrl('Oi! Vim pelo site da Dulce.')}
                target="_blank"
                rel="noopener noreferrer"
                data-pendente="whatsapp"
              >
                WhatsApp · (48) 9221-7138
              </a>
              <span className="pend" data-pendente="instagram">
                Instagram (@ a confirmar)
              </span>
            </nav>

            <div>
              <h4>Revenda</h4>
              <details>
                <summary>Quero revender</summary>
                <form className="rev" id="form-rev" onSubmit={(e) => e.preventDefault()}>
                  <input
                    id="r-nome"
                    placeholder="Seu nome"
                    aria-label="Seu nome"
                    autoComplete="name"
                    value={resellerName}
                    onChange={(e) => setResellerName(e.target.value)}
                  />
                  <input
                    id="r-cidade"
                    placeholder="Cidade"
                    aria-label="Cidade"
                    autoComplete="address-level2"
                    value={resellerCity}
                    onChange={(e) => setResellerCity(e.target.value)}
                  />
                  <input
                    id="r-insta"
                    placeholder="Instagram"
                    aria-label="Instagram"
                    value={resellerInsta}
                    onChange={(e) => setResellerInsta(e.target.value)}
                  />
                  <a
                    className="btn btn-2 btn-sm"
                    id="bt-rev"
                    href={resellerWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-pendente="whatsapp"
                  >
                    Enviar pelo WhatsApp
                  </a>
                </form>
              </details>
            </div>
          </div>

          <div className="rod-bx">
            <span>© 2026 Dulce · Moda nacional</span>
            <span className="pend" data-pendente="cnpj">
              CNPJ e razão social a confirmar
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
