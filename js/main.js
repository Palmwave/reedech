(() => {
  'use strict';

  document.documentElement.classList.add('js-ready');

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
      desc: 'Do saxofone envolvente nas entradas da cerimônia até a explosão da pista com DJ + sax ao vivo.',
      items: [
        'Entradas de cerimônia personalizadas com saxofone',
        'Trilha elegante para recepção e jantar',
        'Integração com formações musicais sob demanda',
      ],
      img: 'assets/images/sobre-rodrigo.webp',
      alt: 'Rodrigo tocando saxofone em ambiente acolhedor de recepção',
      cta: 'Consultar para Casamento',
      preset: 'Casamento Completo',
    },
    baile: {
      tag: 'LIVE SAX EXPERIENCE',
      title: 'DJ e saxofone ao vivo comandando a pista',
      desc: 'Leitura de pista vibrante misturando discotecagem atualizada com intervenções de sax no meio dos convidados.',
      items: [
        'Discotecagem versátil alinhada ao estilo dos anfitriões',
        'Performance interativa com saxofone na pista de dança',
        'Parceria disponível para som, luz e painel de LED',
      ],
      img: 'assets/images/hero-baile.webp',
      alt: 'Reedech DJ Sax animando a pista de dança em casamento com faíscas',
      cta: 'Consultar Live Sax Experience',
      preset: 'Festa Privativa',
    },
    sunset: {
      tag: 'SUNSETS & HOSPITALIDADE',
      title: 'Atmosfera exclusiva para pôr do sol e hotéis de luxo',
      desc: 'Repertório refinado pensado para lounges, beach clubs, pousadas boutique e hotéis de alto padrão.',
      items: [
        'Curadoria orgânica: deep house, lounge, nu-disco e clássicos',
        'Presença visual elegante e volume calibrado para o espaço',
        'Experiência memorável para hóspedes e convidados VIP',
      ],
      img: 'assets/images/sobre-rodrigo.webp',
      alt: 'Apresentação de saxofone em ambiente sofisticado',
      cta: 'Consultar para Sunset / Hotel',
      preset: 'Sunset / Hotel de Luxo',
    },
    corporativo: {
      tag: 'CORPORATIVOS & PRIVATIVOS',
      title: 'Credibilidade e alto padrão para marcas e celebrações',
      desc: 'Pontualidade, contrato claro e execução impecável para lançamentos, jantares executivos e festas exclusivas.',
      items: [
        'Planejamento alinhado ao cronograma e protocolo do evento',
        'Contrato formal e atendimento dedicado Seg–Sex',
        'Opção de produção técnica completa com equipe parceira',
      ],
      img: 'assets/images/agenda-fama.webp',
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
      if (typeof window.reedechTrack === 'function') {
        window.reedechTrack('format_selected', { format_name: key });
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
     3. Mobile "Ler história completa" Toggle
     ------------------------------------------------------------------------ */
  const toggleAboutBtn = document.getElementById('toggle-about');
  const aboutMore = document.getElementById('about-more');

  if (toggleAboutBtn && aboutMore) {
    toggleAboutBtn.addEventListener('click', () => {
      const expanded = toggleAboutBtn.getAttribute('aria-expanded') === 'true';
      toggleAboutBtn.setAttribute('aria-expanded', String(!expanded));
      aboutMore.classList.toggle('is-open', !expanded);
      toggleAboutBtn.textContent = expanded ? 'Ler história completa +' : 'Mostrar menos −';
    });
  }

  /* ------------------------------------------------------------------------
     4. FAQ Accordion
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.faq-question').forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const answer = btn.nextElementSibling;
      btn.setAttribute('aria-expanded', String(!expanded));
      if (answer) {
        answer.hidden = expanded;
      }
      if (!expanded && typeof window.reedechTrack === 'function') {
        window.reedechTrack('faq_opened', { question_number: idx + 1 });
      }
    });
  });

  /* ------------------------------------------------------------------------
     5. Lightbox for Original Client Feedback Prints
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
      if (typeof window.reedechTrack === 'function') {
        window.reedechTrack('testimonial_print_viewed', {
          client_category: btn.closest('.testimonial-card')?.querySelector('.testimonial-foot span')?.textContent || 'cliente',
        });
      }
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
     6. Dynamic WhatsApp Consultation Form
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
      if (typeof window.reedechTrack === 'function') {
        window.reedechTrack('lead_form_submitted', {
          event_type: tipo,
          format: formato,
        });
      }
      if (formFeedback) {
        formFeedback.textContent = 'Abrindo conversa no WhatsApp com sua solicitação...';
      }
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  document.querySelectorAll('[data-wa-placement]').forEach((el) => {
    el.addEventListener('click', () => {
      if (typeof window.reedechTrack === 'function') {
        window.reedechTrack('whatsapp_clicked', {
          placement: el.dataset.waPlacement || 'link',
        });
      }
    });
  });

  /* ------------------------------------------------------------------------
     7. Header Scroll State + Reliable Mobile/Desktop Background Video
     ------------------------------------------------------------------------ */
  const siteHeader = document.querySelector('.site-header');
  if (siteHeader) {
    let ticking = false;
    const syncHeader = () => {
      siteHeader.classList.toggle('is-scrolled', window.scrollY > 24);
      ticking = false;
    };
    syncHeader();
    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(syncHeader);
        }
      },
      { passive: true }
    );
  }

  const heroVideo = document.getElementById('hero-video');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (heroVideo) {
    heroVideo.muted = true;
    heroVideo.defaultMuted = true;
    heroVideo.playsInline = true;
    heroVideo.setAttribute('muted', '');
    heroVideo.setAttribute('playsinline', '');
    heroVideo.setAttribute('webkit-playsinline', '');

    if (reduceMotion) {
      heroVideo.pause();
    } else {
      const unlockEvents = ['touchstart', 'touchend', 'pointerdown', 'click'];

      const removeUnlockListeners = () => {
        unlockEvents.forEach((evt) => window.removeEventListener(evt, unlockOnGesture));
      };

      function unlockOnGesture() {
        if (!heroVideo.paused) {
          removeUnlockListeners();
          return;
        }
        heroVideo.muted = true;
        const p = heroVideo.play();
        if (p && typeof p.then === 'function') {
          p.then(removeUnlockListeners).catch(() => {});
        }
      }

      const tryPlay = () => {
        if (!heroVideo.paused) return;
        heroVideo.muted = true;
        const p = heroVideo.play();
        if (p && typeof p.then === 'function') {
          p.then(removeUnlockListeners).catch(() => {
            unlockEvents.forEach((evt) =>
              window.addEventListener(evt, unlockOnGesture, { passive: true })
            );
          });
        }
      };

      heroVideo.addEventListener('playing', removeUnlockListeners, { once: true });
      heroVideo.addEventListener('loadedmetadata', tryPlay, { once: true });
      heroVideo.addEventListener('canplay', tryPlay, { once: true });
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden && heroVideo.paused) tryPlay();
      });
      window.addEventListener('pageshow', tryPlay);

      tryPlay();
    }
  }

  /* ------------------------------------------------------------------------
     8. Smooth Back-to-Top Links, Scroll Reveal & Current Year
     ------------------------------------------------------------------------ */
  document.querySelectorAll('a[href="#topo"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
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
  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -48px 0px' }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     9. WebMCP Agent Interaction Registration (navigator.modelContext)
     ------------------------------------------------------------------------ */
  if (!window.__reedechWebMcpRegistered && typeof navigator !== 'undefined' && navigator.modelContext) {
    const webMcpTools = [
      {
        name: 'get_service_catalog',
        description: 'Retorna formatos musicais, política de exclusividade e contatos oficiais da Reedech DJ Sax.',
        inputSchema: { type: 'object', properties: {} },
        execute: async () => ({
          brand: 'Reedech DJ Sax',
          artist: 'Rodrigo Santos (Rodrigo Sax DJ)',
          phone: '+5588993313286',
          whatsapp: 'https://api.whatsapp.com/send?phone=5588993313286',
          hours: 'Segunda a Sexta, 08:00 às 17:30',
          exclusivity: 'Apenas 1 evento por dia',
          formats: Object.values(FORMATS).map((f) => ({ title: f.title, summary: f.desc })),
        }),
      },
      {
        name: 'request_event_quote',
        description: 'Gera link de atendimento direto via WhatsApp para orçamento de evento com a Reedech DJ Sax.',
        inputSchema: {
          type: 'object',
          properties: {
            nome: { type: 'string' },
            tipo: { type: 'string' },
            data: { type: 'string' },
            formato: { type: 'string' },
            local: { type: 'string' },
          },
          required: ['nome'],
        },
        execute: async (input) => {
          const msg = [
            'Olá Rodrigo! Consulta via agente no site Reedech DJ Sax:',
            `• Nome: ${input.nome}`,
            `• Evento: ${input.tipo || 'Casamento Completo'}`,
            `• Data: ${input.data || 'A definir'}`,
            `• Formato: ${input.formato || 'DJ + Saxofone ao Vivo'}`,
            `• Local: ${input.local || 'A definir'}`,
          ].join('\n');
          return {
            whatsappUrl: `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(msg)}`,
          };
        },
      },
    ];

    try {
      if (typeof navigator.modelContext.registerTool === 'function') {
        webMcpTools.forEach((tool) => navigator.modelContext.registerTool(tool));
      } else if (typeof navigator.modelContext.provideContext === 'function') {
        navigator.modelContext.provideContext({ tools: webMcpTools });
      }
    } catch (_) {
      // Ignore draft WebMCP signature mismatches
    }
  }
})();
