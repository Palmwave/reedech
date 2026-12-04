(() => {
  'use strict';

  const WHATSAPP_NUMBER = '5588993313286';

  /* ------------------------------------------------------------------------
     1. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuToggle && mobileMenu) {
    const closeMenu = () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileMenu.hidden = true;
    };

    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      mobileMenu.hidden = isOpen;
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileMenu.hidden) {
        closeMenu();
        menuToggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Experiências & Formatos Tabs
     ------------------------------------------------------------------------ */
  const FORMATS = {
    casamento: {
      tag: 'CERIMÔNIA & RECEPÇÃO',
      title: 'Emoção do cortejo à última música da pista',
      desc: 'Do saxofone envolvente nas entradas da cerimônia até a transição sofisticada para o coquetel e a explosão da pista com DJ + sax ao vivo. Formações musicais completas disponíveis para cerimônias.',
      items: [
        'Entradas de cerimônia personalizadas com saxofone',
        'Trilha elegante para recepção e jantar',
        'Integração com outras formações musicais sob demanda',
      ],
      img: 'assets/images/sobre-rodrigo.jpg',
      alt: 'Rodrigo tocando saxofone em ambiente acolhedor de recepção',
      cta: 'Consultar para Casamento',
      preset: 'Casamento Completo',
    },
    baile: {
      tag: 'LIVE SAX EXPERIENCE',
      title: 'DJ e saxofone ao vivo comandando a pista',
      desc: 'Uma leitura de pista vibrante que mistura discotecagem atualizada com intervenções de sax no meio dos convidados — elevando a energia sem perder a sofisticação.',
      items: [
        'Discotecagem versátil alinhada ao estilo dos anfitriões',
        'Performance interativa com saxofone na pista de dança',
        'Parceria disponível para som, luz e painel de LED',
      ],
      img: 'assets/images/hero-baile.jpg',
      alt: 'Reedech DJ Sax animando a pista de dança em casamento com faíscas',
      cta: 'Consultar Live Sax Experience',
      preset: 'Festa Privativa',
    },
    sunset: {
      tag: 'SUNSETS & HOSPITALIDADE',
      title: 'Atmosfera exclusiva para pôr do sol e hotéis de luxo',
      desc: 'Repertório refinado pensado para lounges, beach clubs, pousadas boutique e hotéis de alto padrão, acompanhando a luz do entardecer até a virada da noite.',
      items: [
        'Curadoria orgânica: deep house, lounge, nu-disco e clássicos',
        'Presença visual elegante e volume calibrado para o espaço',
        'Experiência memorável para hóspedes e convidados VIP',
      ],
      img: 'assets/images/sobre-rodrigo.jpg',
      alt: 'Apresentação de saxofone em ambiente sofisticado',
      cta: 'Consultar para Sunset / Hotel',
      preset: 'Sunset / Hotel de Luxo',
    },
    corporativo: {
      tag: 'CORPORATIVOS & PRIVATIVOS',
      title: 'Credibilidade e alto padrão para marcas e celebrações',
      desc: 'Pontualidade, contrato claro e execução impecável para lançamentos, confraternizações executivas, jantares de gala e festas particulares exclusivas.',
      items: [
        'Planejamento alinhado ao cronograma e protocolo do evento',
        'Contrato formal e atendimento dedicado Seg–Sex',
        'Opção de produção técnica completa com equipe parceira',
      ],
      img: 'assets/images/agenda-fama.jpg',
      alt: 'Rodrigo Sax DJ em apresentação de evento exclusivo',
      cta: 'Consultar para Evento Corporativo',
      preset: 'Evento Corporativo',
    },
  };

  const tabs = document.querySelectorAll('.format-tab');
  const formatTag = document.getElementById('format-tag');
  const formatTitle = document.getElementById('format-title');
  const formatDesc = document.getElementById('format-desc');
  const formatList = document.getElementById('format-list');
  const formatImg = document.getElementById('format-img');
  const formatCta = document.getElementById('format-cta');
  const eventTypeSelect = document.getElementById('ev-tipo');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.format;
      const data = FORMATS[key];
      if (!data) return;

      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      if (formatTag) formatTag.textContent = data.tag;
      if (formatTitle) formatTitle.textContent = data.title;
      if (formatDesc) formatDesc.textContent = data.desc;
      if (formatImg) {
        formatImg.src = data.img;
        formatImg.alt = data.alt;
      }
      if (formatList) {
        formatList.innerHTML = '';
        data.items.forEach((txt) => {
          const li = document.createElement('li');
          li.textContent = txt;
          formatList.appendChild(li);
        });
      }
      if (formatCta) {
        formatCta.textContent = data.cta;
        formatCta.dataset.preset = data.preset;
      }
    });
  });

  if (formatCta && eventTypeSelect) {
    formatCta.addEventListener('click', () => {
      const preset = formatCta.dataset.preset;
      if (preset) {
        eventTypeSelect.value = preset;
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. FAQ Accordion
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const answer = btn.nextElementSibling;
      btn.setAttribute('aria-expanded', String(!expanded));
      if (answer) {
        answer.hidden = expanded;
      }
    });
  });

  /* ------------------------------------------------------------------------
     4. Lightbox for Original Client Feedback Prints
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  let lastTrigger = null;

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger) {
      lastTrigger.focus();
      lastTrigger = null;
    }
  };

  document.querySelectorAll('[data-lightbox]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!lightbox || !lightboxImg || !lightboxCaption) return;
      lastTrigger = btn;
      lightboxImg.src = btn.dataset.lightbox;
      lightboxImg.alt = btn.dataset.caption || 'Feedback de cliente';
      lightboxCaption.textContent = btn.dataset.caption || '';
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
      const closeBtn = lightbox.querySelector('.lightbox-close');
      if (closeBtn) closeBtn.focus();
    });
  });

  document.querySelectorAll('[data-close-lightbox]').forEach((el) => {
    el.addEventListener('click', closeLightbox);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox && !lightbox.hidden) {
      closeLightbox();
    }
  });

  /* ------------------------------------------------------------------------
     5. Dynamic WhatsApp Consultation Form
     ------------------------------------------------------------------------ */
  const waForm = document.getElementById('whatsapp-form');
  const formFeedback = document.getElementById('form-feedback');

  const formatBrDate = (isoDate) => {
    if (!isoDate || !isoDate.includes('-')) return 'A definir';
    const [y, m, d] = isoDate.split('-');
    return `${d}/${m}/${y}`;
  };

  if (waForm) {
    waForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nome = document.getElementById('ev-nome')?.value.trim();
      const tipo = document.getElementById('ev-tipo')?.value;
      const data = document.getElementById('ev-data')?.value;
      const formato = document.getElementById('ev-formato')?.value;
      const local = document.getElementById('ev-local')?.value.trim();
      const obs = document.getElementById('ev-obs')?.value.trim();

      if (!nome) {
        if (formFeedback) {
          formFeedback.textContent = 'Por favor, informe seu nome para personalizarmos o atendimento.';
        }
        document.getElementById('ev-nome')?.focus();
        return;
      }

      const lines = [
        `Olá Rodrigo! Visitei o site da *Reedech DJ Sax* e gostaria de consultar disponibilidade:`,
        `• *Nome:* ${nome}`,
        `• *Evento:* ${tipo}`,
        `• *Data prevista:* ${formatBrDate(data)}`,
        `• *Formato:* ${formato}`,
        `• *Cidade/Local:* ${local || 'A definir'}`,
      ];

      if (obs) {
        lines.push(`• *Observações:* ${obs}`);
      }

      const url = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(lines.join('\n'))}`;
      if (formFeedback) {
        formFeedback.textContent = 'Abrindo conversa no WhatsApp com sua solicitação...';
      }
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  /* ------------------------------------------------------------------------
     6. Header Scroll State + Amber Club Video / Atmospheric Canvas
     ------------------------------------------------------------------------ */
  const siteHeader = document.querySelector('.site-header');
  if (siteHeader) {
    const syncHeader = () => {
      siteHeader.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
  }

  const heroVideo = document.getElementById('hero-video');
  const amberCanvas = document.getElementById('hero-amber-canvas');
  let stopCanvasLoop = null;

  if (amberCanvas) {
    const ctx = amberCanvas.getContext('2d');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;

    if (ctx) {
      const bokeh = Array.from({ length: 28 }, (_, i) => ({
        x: (i * 0.137) % 1,
        y: (i * 0.293) % 1,
        r: 18 + (i % 5) * 16,
        speedX: ((i % 2 === 0 ? 1 : -1) * (0.00012 + (i % 4) * 0.00005)),
        speedY: -0.00008 - (i % 3) * 0.00004,
        alpha: 0.06 + (i % 4) * 0.035,
      }));

      const resize = () => {
        const rect = amberCanvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        amberCanvas.width = Math.max(1, Math.floor(rect.width * dpr));
        amberCanvas.height = Math.max(1, Math.floor(rect.height * dpr));
      };

      const drawBeam = (w, h, originX, angle, widthTop, widthBottom, alpha) => {
        ctx.save();
        ctx.translate(originX, -20);
        ctx.rotate(angle);
        const grad = ctx.createLinearGradient(0, 0, 0, h * 1.25);
        grad.addColorStop(0, `rgba(255, 190, 92, ${alpha})`);
        grad.addColorStop(0.45, `rgba(229, 140, 36, ${alpha * 0.55})`);
        grad.addColorStop(1, 'rgba(229, 140, 36, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(-widthTop, 0);
        ctx.lineTo(widthTop, 0);
        ctx.lineTo(widthBottom, h * 1.25);
        ctx.lineTo(-widthBottom, h * 1.25);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      };

      const renderFrame = (time) => {
        const w = amberCanvas.width;
        const h = amberCanvas.height;
        const t = time * 0.001;

        ctx.clearRect(0, 0, w, h);

        // Ambient amber club haze
        const haze = ctx.createRadialGradient(w * 0.68, h * 0.35, 10, w * 0.65, h * 0.4, w * 0.75);
        haze.addColorStop(0, 'rgba(255, 174, 66, 0.24)');
        haze.addColorStop(0.5, 'rgba(184, 96, 18, 0.12)');
        haze.addColorStop(1, 'rgba(8, 8, 10, 0)');
        ctx.fillStyle = haze;
        ctx.fillRect(0, 0, w, h);

        // Sweeping volumetric club spotlights
        ctx.globalCompositeOperation = 'lighter';
        drawBeam(w, h, w * 0.32, Math.sin(t * 0.38) * 0.32 + 0.14, 18, w * 0.19, 0.18);
        drawBeam(w, h, w * 0.64, Math.cos(t * 0.31) * 0.28 - 0.12, 22, w * 0.22, 0.22);
        drawBeam(w, h, w * 0.86, Math.sin(t * 0.44 + 1.2) * 0.25 - 0.26, 16, w * 0.16, 0.16);

        // Warm amber bokeh flares
        bokeh.forEach((b, idx) => {
          if (!prefersReducedMotion) {
            b.x = (b.x + b.speedX + 1) % 1;
            b.y = (b.y + b.speedY + 1) % 1;
          }
          const pulse = 0.78 + 0.22 * Math.sin(t * 1.4 + idx);
          const bx = b.x * w;
          const by = b.y * h;
          const g = ctx.createRadialGradient(bx, by, 0, bx, by, b.r);
          g.addColorStop(0, `rgba(255, 200, 110, ${b.alpha * pulse})`);
          g.addColorStop(0.55, `rgba(229, 140, 36, ${b.alpha * 0.45 * pulse})`);
          g.addColorStop(1, 'rgba(229, 140, 36, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(bx, by, b.r, 0, Math.PI * 2);
          ctx.fill();
        });

        ctx.globalCompositeOperation = 'source-over';
        if (!prefersReducedMotion) {
          rafId = requestAnimationFrame(renderFrame);
        }
      };

      resize();
      window.addEventListener('resize', resize, { passive: true });
      rafId = requestAnimationFrame(renderFrame);

      stopCanvasLoop = () => {
        if (rafId) cancelAnimationFrame(rafId);
        window.removeEventListener('resize', resize);
      };
    }
  }

  if (heroVideo) {
    const activateVideo = () => {
      heroVideo.classList.add('is-ready');
      if (amberCanvas) amberCanvas.classList.add('is-hidden');
      if (stopCanvasLoop) stopCanvasLoop();
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        heroVideo.pause();
      }
    };

    heroVideo.addEventListener('loadeddata', activateVideo, { once: true });
    heroVideo.addEventListener('playing', activateVideo, { once: true });
    if (heroVideo.readyState >= 2) {
      activateVideo();
    }
  }

  /* ------------------------------------------------------------------------
     7. Smooth Back-to-Top Links, Scroll Reveal & Current Year
     ------------------------------------------------------------------------ */
  document.querySelectorAll('a[href="#topo"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({
        top: 0,
        behavior: reduceMotion ? 'auto' : 'smooth',
      });
      if (window.location.hash) {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    });
  });

  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }
})();
