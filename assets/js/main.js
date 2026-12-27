/* ==========================================================================
   LIMUZÍNY KEŽMAROK — Interactive Logic (Cena dohodou)
   ========================================================================== */

(() => {
  'use strict';

  const ROOT = document.documentElement.dataset.root || '.';

  const FLEET_DATA = {
    'lincoln-svadba': {
      name: 'Lincoln Town Car Stretch 120" — Biela svadobná limuzína',
      category: 'stretch',
      tag: 'Vlajková svadobná limuzína',
      seats: 'až 8 osôb',
      length: 'cca 9,5 m (120")',
      color: 'Biela s chrómovými doplnkami',
      image: `${ROOT}/assets/img/limuziny/lincoln-nova-profil.jpg`,
      summary:
        'Ikonická biela predĺžená limuzína Lincoln Town Car priamo v Kežmarku. Ponúka veľkorysý priestor pre nevestu s bohatými svadobnými šatami, ženícha, svedkov aj svadobného fotografa či kameramana.',
      features: [
        'Oddelený kožený salónik v tvare „J“ pre 8 cestujúcich',
        'Svadobná kvetinová výzdoba kapoty podľa vášho výberu',
        'Podsvietený bar na chladené alko aj nealko nápoje',
        'Elektrická deliaca prepážka od šoféra pre plné súkromie',
        'Klimatizácia a atmosférické osvetlenie stropu',
        'Kvalitné ozvučenie pre vlastnú hudbu počas jazdy',
        'Profesionálny šofér v spoločenskom obleku v cene',
        'Cena dohodou podľa trasy a trvania svadobného dňa',
      ],
    },
    'lexus-ls': {
      name: 'Lexus LS600HL — Čierna VIP & svadobná limuzína',
      category: 'vip',
      tag: 'Čierna VIP limuzína',
      seats: 'až 4 osoby',
      length: '5,15 m',
      color: 'Čierna metalíza',
      image: `${ROOT}/assets/img/limuziny/lexus-ls-vip.jpg`,
      summary:
        'Reprezentatívna čierna limuzína Lexus LS s mimoriadne tichým chodom a celokoženým interiérom. Obľúbená ako svadobné vozidlo pre ženícha, rodičov či komorné svadby, ako aj na VIP biznis prepravu.',
      features: [
        'Luxusný celokožený interiér s maximálnym odhlučnením',
        'Možnosť slávnostnej svadobnej výzdoby na kapote',
        'Ideálna kombinácia k bielej stretch limuzíne Lincoln',
        'Viaczónová automatická klimatizácia a vyhrievané sedadlá',
        'Diskrétna preprava na obchodné rokovania a letiská',
        'Skúsený a ústretový šofér z Kežmarku',
        'Pristavenie v Kežmarku, Poprade a Vysokých Tatrách',
        'Cena dohodou podľa charakteru jazdy',
      ],
    },
    'lincoln-oslavy': {
      name: 'Lincoln Town Car Stretch — Slávnostná & večerná jazda',
      category: 'stretch',
      tag: 'Stužkové, plesy & jubileá',
      seats: 'až 8 osôb',
      length: 'cca 9,5 m (120")',
      color: 'Biela slávnostná',
      image: `${ROOT}/assets/img/limuziny/lincoln-interier.jpg`,
      summary:
        'Doprajte sebe alebo blízkym nezabudnuteľný príchod na stužkovú slávnosť, ples, okrúhle životné jubileum, výročie sobáša či rozlúčku so slobodou v Kežmarku, Poprade a pod Tatrami.',
      features: [
        'Pohodlná jazda pre celú partiu až 8 priateľov',
        'Chladený palubný bar s pohármi na prípitok',
        'Možnosť darčekovej jazdy ako prekvapenie pre oslávenca',
        'Zastávky na večerné fotenie v Kežmarku a vo Vysokých Tatrách',
        'Vyzdvihnutie na viacerých adresách podľa dohody',
        'Bezpečný odvoz domov po skončení podujatia',
        'Šofér s dlhoročnými skúsenosťami v regióne',
        'Cena dohodou podľa trasy a počtu hodín',
      ],
    },
    'ford-excursion': {
      name: 'Ford Excursion Stretch limuzína',
      category: 'stretch',
      tag: 'Extra dlhá SUV limuzína',
      seats: 'veľká skupina',
      length: 'Extra dlhá stretch',
      color: 'Biela',
      image: `${ROOT}/assets/img/limuziny/ford-excursion-1.jpg`,
      summary:
        'Extra dlhá biela stretch limuzína Ford Excursion — výrazná SUV limuzína pre veľké spoločnosti. Ideálna na svadby, stužkové, plesy a oslavy v Kežmarku, Poprade a vo Vysokých Tatrách.',
      features: [
        'Výrazný príchod, ktorý zaujme všetkých hostí',
        'Priestranný salónik pre veľkú skupinu',
        'Svadobná výzdoba podľa vašich predstáv',
        'Pristavenie v Kežmarku, Poprade a Vysokých Tatrách',
        'Skúsený šofér z regiónu',
        'Cena dohodou',
      ],
    },
    'hyundai-staria': {
      name: 'Hyundai Staria (8+1 osôb)',
      category: 'transfer',
      tag: 'Letiská & rozvoz hostí 8+1',
      seats: '8 + 1 osôb',
      length: 'Veľký batožinový priestor',
      color: 'Biela',
      image: `${ROOT}/assets/img/limuziny/hyundai-staria.jpg`,
      summary:
        'Moderný a priestranný minivan pre 8+1 osôb. Ideálny na letiskové transfery (Krakov, Katovice, Košice, Bratislava, Viedeň, Budapešť), firemné prepravy a rozvoz svadobných hostí. Fotografia je ilustračná.',
      features: [
        'Pohodlné sedadlá pre 8 cestujúcich + vodič',
        'Klimatizácia a moderná výbava',
        'Veľký priestor na batožinu',
        'Letiská Krakov, Katovice, Košice, Poprad, Viedeň, Budapešť, Bratislava',
        'Spoľahlivý nočný rozvoz hostí zo svadby domov',
        'Cena dohodou',
      ],
    },
  };

  const TRANSFER_ROUTES = {
    tat: { label: 'Kežmarok ↔ Letisko Poprad-Tatry (TAT)', info: 'cca 20 km • Vysoké Tatry & Poprad' },
    ksc: { label: 'Kežmarok ↔ Letisko Košice (KSC)', info: 'cca 118 km • Priame diaľničné spojenie' },
    krk: { label: 'Kežmarok ↔ Letisko Krakov (KRK)', info: 'cca 152 km • Najčastejší medzinárodný transfer' },
    ktw: { label: 'Kežmarok ↔ Letisko Katovice (KTW)', info: 'cca 215 km • Priamy transfer do Poľska' },
    bud: { label: 'Kežmarok ↔ Letisko Budapešť (BUD)', info: 'cca 310 km • Individuálny transfer 1–7 osôb' },
    bts: { label: 'Kežmarok ↔ Letisko Bratislava (BTS)', info: 'cca 340 km • Celoslovenská preprava' },
    vie: { label: 'Kežmarok ↔ Letisko Viedeň-Schwechat (VIE)', info: 'cca 395 km • Medzinárodný letiskový transfer' },
  };

  /* ------------------------------------------------------------------------
     1. Sticky Header
     ------------------------------------------------------------------------ */
  const header = document.querySelector('.site-header');
  if (header) {
    const syncHeader = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const navClose = document.getElementById('nav-close');

  const setMenuOpen = (open) => {
    if (!mobileMenu || !navToggle) return;
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    navToggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => setMenuOpen(true));
    if (navClose) navClose.addEventListener('click', () => setMenuOpen(false));
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
        setMenuOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Fleet & Gallery Category Filters + Card Photo Switcher
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-filter-group]').forEach((bar) => {
    const targetSelector = bar.dataset.filterGroup;
    const items = document.querySelectorAll(targetSelector);
    const btns = bar.querySelectorAll('.filter-btn[data-filter]');

    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        btns.forEach((b) => {
          b.classList.toggle('is-active', b === btn);
          b.setAttribute('aria-pressed', String(b === btn));
        });
        items.forEach((item) => {
          const match = filter === 'all' || item.dataset.category === filter;
          item.classList.toggle('is-hidden', !match);
        });
      });
    });
  });

  document.querySelectorAll('.thumb-pill[data-photo]').forEach((pill) => {
    pill.addEventListener('click', (e) => {
      e.stopPropagation();
      const card = pill.closest('.vehicle-card');
      if (!card) return;
      const img = card.querySelector('.vehicle-card__media img');
      if (img && pill.dataset.photo) {
        img.src = pill.dataset.photo;
      }
      card.querySelectorAll('.thumb-pill').forEach((p) => p.classList.toggle('is-active', p === pill));
    });
  });

  /* ------------------------------------------------------------------------
     4. Vehicle Detail Modal
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('vehicle-modal');
  const modalClose = document.getElementById('modal-close');

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  const openVehicleModal = (vehicleId) => {
    const vehicle = FLEET_DATA[vehicleId];
    if (!modal || !vehicle) return;

    const img = modal.querySelector('#modal-img');
    const tag = modal.querySelector('#modal-tag');
    const title = modal.querySelector('#modal-title');
    const desc = modal.querySelector('#modal-desc');
    const specs = modal.querySelector('#modal-specs');
    const features = modal.querySelector('#modal-features');
    const reserveBtn = modal.querySelector('#modal-reserve-btn');

    if (img) {
      img.src = vehicle.image;
      img.alt = vehicle.name;
    }
    if (tag) tag.textContent = vehicle.tag;
    if (title) title.textContent = vehicle.name;
    if (desc) desc.textContent = vehicle.summary;
    if (specs) {
      specs.innerHTML = `
        <span>Kapacita: <strong>${vehicle.seats}</strong></span>
        <span>Prevedenie: <strong>${vehicle.color}</strong></span>
        <span>Cena: <strong>Cena dohodou</strong></span>
      `;
    }
    if (features) {
      features.innerHTML = vehicle.features.map((f) => `<li>${f}</li>`).join('');
    }
    if (reserveBtn) {
      reserveBtn.dataset.selectVehicle = vehicleId;
    }

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  document.querySelectorAll('[data-open-vehicle]').forEach((btn) => {
    btn.addEventListener('click', () => openVehicleModal(btn.dataset.openVehicle));
  });

  if (modal) {
    if (modalClose) modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Lightbox for Real Photo Gallery
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  if (lightbox && lightboxImg) {
    document.querySelectorAll('[data-lightbox-src]').forEach((card) => {
      card.addEventListener('click', () => {
        lightboxImg.src = card.dataset.lightboxSrc;
        lightboxImg.alt = card.dataset.lightboxTitle || 'Limuzíny Kežmarok';
        if (lightboxCaption) {
          lightboxCaption.textContent = card.dataset.lightboxTitle || '';
        }
        lightbox.classList.add('is-open');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      });
    });

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('is-open')) {
        closeLightbox();
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. Prefill / Navigate to Reservation Form
     ------------------------------------------------------------------------ */
  const prefillBooking = ({ vehicleId, serviceType, note }) => {
    const form = document.getElementById('booking-form');
    if (form) {
      const vehicleSelect = form.querySelector('#booking-vehicle');
      const serviceSelect = form.querySelector('#booking-service');
      const noteInput = form.querySelector('#booking-note');
      if (vehicleSelect && vehicleId) vehicleSelect.value = vehicleId;
      if (serviceSelect && serviceType) serviceSelect.value = serviceType;
      if (noteInput && note) noteInput.value = note;

      const section = document.getElementById('rezervacia') || form;
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const nameInput = form.querySelector('#booking-name');
      if (nameInput) setTimeout(() => nameInput.focus({ preventScroll: true }), 450);
    } else {
      const params = new URLSearchParams();
      if (vehicleId) params.set('vozidlo', vehicleId);
      if (serviceType) params.set('sluzba', serviceType);
      if (note) params.set('poznamka', note);
      window.location.href = `${ROOT}/kontakt/?${params.toString()}#rezervacia`;
    }
  };

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-select-vehicle]');
    if (!trigger) return;
    e.preventDefault();
    closeModal();
    prefillBooking({
      vehicleId: trigger.dataset.selectVehicle,
      serviceType: trigger.dataset.selectService || '',
      note: trigger.dataset.selectNote || '',
    });
  });

  /* ------------------------------------------------------------------------
     7. Interactive Ride Configurator (Strictly Cena dohodou)
     ------------------------------------------------------------------------ */
  const calcForm = document.getElementById('ride-configurator');
  if (calcForm) {
    let calcMode = 'event';
    const tabBtns = calcForm.querySelectorAll('.calc-tab[data-mode]');
    const eventBlock = calcForm.querySelector('#calc-event-fields');
    const transferBlock = calcForm.querySelector('#calc-transfer-fields');
    const vehicleEl = calcForm.querySelector('#calc-vehicle');
    const hoursEl = calcForm.querySelector('#calc-hours');
    const hoursOut = calcForm.querySelector('#calc-hours-output');
    const routeEl = calcForm.querySelector('#calc-route');
    const roundtripEl = calcForm.querySelector('#calc-roundtrip');
    const extraCheckboxes = calcForm.querySelectorAll('input[name="calc-extra"]');
    const breakdownEl = document.getElementById('calc-breakdown');
    const applyBtn = document.getElementById('calc-apply-btn');

    let latestSummary = '';

    const updateConfigurator = () => {
      const vehicleId = vehicleEl.value;
      const vehicle = FLEET_DATA[vehicleId] || FLEET_DATA['lincoln-svadba'];
      const hours = parseInt(hoursEl.value, 10) || 3;
      if (hoursOut) {
        hoursOut.textContent = hours === 1 ? '1 hod.' : `${hours} hod.`;
      }

      const items = [
        ['Vybrané vozidlo', vehicle.name.split('—')[0].trim()],
        ['Kapacita', vehicle.seats],
      ];

      if (calcMode === 'event') {
        items.push(['Predpokladaný čas prenájmu', `${hours} hod. so šoférom`]);
      } else {
        const route = TRANSFER_ROUTES[routeEl.value] || TRANSFER_ROUTES.krk;
        const direction = roundtripEl && roundtripEl.checked ? 'Spiatočný transfer' : 'Jednosmerný transfer';
        items.push(['Trasa', route.label]);
        items.push(['Režim jazdy', direction]);
      }

      const selectedExtras = [];
      extraCheckboxes.forEach((cb) => {
        if (!cb.checked) return;
        selectedExtras.push(cb.dataset.label);
      });

      items.push([
        'Zvolené doplnky',
        selectedExtras.length ? selectedExtras.join(', ') : 'Štandardný servis so šoférom',
      ]);
      items.push(['Kalkulácia ceny', 'Cena dohodou']);

      if (breakdownEl) {
        breakdownEl.innerHTML = items
          .map(([k, v]) => `<li><span>${k}</span><strong>${v}</strong></li>`)
          .join('');
      }

      const modeText =
        calcMode === 'event'
          ? `Prenájom na akciu: cca ${hours} hod.`
          : `Transfer: ${(TRANSFER_ROUTES[routeEl.value] || TRANSFER_ROUTES.krk).label}${
              roundtripEl && roundtripEl.checked ? ' (spiatočný)' : ' (jednosmerný)'
            }`;
      const extrasInfo = selectedExtras.length ? ` | Požiadavky: ${selectedExtras.join(', ')}` : '';
      latestSummary = `Konfigurácia dopytu: ${vehicle.name} | ${modeText}${extrasInfo} | Cena dohodou`;
    };

    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        calcMode = btn.dataset.mode;
        tabBtns.forEach((b) => {
          b.classList.toggle('is-active', b === btn);
          b.setAttribute('aria-selected', String(b === btn));
        });
        if (eventBlock) eventBlock.hidden = calcMode !== 'event';
        if (transferBlock) transferBlock.hidden = calcMode !== 'transfer';
        updateConfigurator();
      });
    });

    [vehicleEl, hoursEl, routeEl, roundtripEl, ...extraCheckboxes].forEach((el) => {
      if (!el) return;
      el.addEventListener('input', updateConfigurator);
      el.addEventListener('change', updateConfigurator);
    });

    if (applyBtn) {
      applyBtn.addEventListener('click', () => {
        prefillBooking({
          vehicleId: vehicleEl.value,
          serviceType: calcMode === 'transfer' ? 'transfer' : 'svadba',
          note: latestSummary,
        });
      });
    }

    updateConfigurator();
  }

  /* ------------------------------------------------------------------------
     8. FAQ Accordion
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.faq-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      const isOpen = item.classList.contains('is-open');
      const parent = item.parentElement;
      if (parent) {
        parent.querySelectorAll('.faq-item.is-open').forEach((openItem) => {
          if (openItem !== item) {
            openItem.classList.remove('is-open');
            const openBtn = openItem.querySelector('.faq-trigger');
            if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
          }
        });
      }
      item.classList.toggle('is-open', !isOpen);
      trigger.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  /* ------------------------------------------------------------------------
     9. Reservation Form (Cena dohodou + Direct Call / WhatsApp / Email)
     ------------------------------------------------------------------------ */
  const bookingForm = document.getElementById('booking-form');
  if (bookingForm) {
    const dateInput = bookingForm.querySelector('#booking-date');
    if (dateInput) {
      const today = new Date().toISOString().split('T')[0];
      dateInput.min = today;
      if (!dateInput.value) {
        const nextWeek = new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0];
        dateInput.value = nextWeek;
      }
    }

    const params = new URLSearchParams(window.location.search);
    if (params.get('vozidlo')) {
      const vEl = bookingForm.querySelector('#booking-vehicle');
      if (vEl && FLEET_DATA[params.get('vozidlo')]) vEl.value = params.get('vozidlo');
    }
    if (params.get('sluzba')) {
      const sEl = bookingForm.querySelector('#booking-service');
      if (sEl) sEl.value = params.get('sluzba');
    }
    if (params.get('poznamka')) {
      const nEl = bookingForm.querySelector('#booking-note');
      if (nEl) nEl.value = params.get('poznamka');
    }

    const feedback = document.getElementById('booking-feedback');

    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = bookingForm.querySelector('#booking-name')?.value.trim() || '';
      const phone = bookingForm.querySelector('#booking-phone')?.value.trim() || '';
      const email = bookingForm.querySelector('#booking-email')?.value.trim() || '';
      const date = bookingForm.querySelector('#booking-date')?.value || '';
      const time = bookingForm.querySelector('#booking-time')?.value || '';
      const vehicleKey = bookingForm.querySelector('#booking-vehicle')?.value || '';
      const serviceSelect = bookingForm.querySelector('#booking-service');
      const serviceLabel = serviceSelect
        ? serviceSelect.options[serviceSelect.selectedIndex].text
        : '';
      const route = bookingForm.querySelector('#booking-route')?.value.trim() || 'Kežmarok a okolie';
      const note = bookingForm.querySelector('#booking-note')?.value.trim() || '';

      if (!name || !phone || !date) {
        if (feedback) {
          feedback.className = 'form-feedback form-feedback--error is-visible';
          feedback.innerHTML =
            '<strong>Prosím vyplňte povinné údaje.</strong> Meno, telefónne číslo a dátum jazdy potrebujeme na overenie voľného termínu a nacenenie.';
        }
        return;
      }

      const vehicleName = FLEET_DATA[vehicleKey]?.name || 'Podľa dohody';
      const refNum = `LK-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      const summaryText =
        `Dopyt na cenovú ponuku (${refNum}) — Limuzíny Kežmarok\n` +
        `Meno: ${name}\nTelefón: ${phone}\nE-mail: ${email || 'neuvedený'}\n` +
        `Vozidlo: ${vehicleName}\nSlužba: ${serviceLabel}\n` +
        `Termín: ${date}${time ? ' o ' + time : ''}\nTrasa: ${route}\nCena: Cena dohodou` +
        (note ? `\nPoznámka: ${note}` : '');

      const waHref = `https://wa.me/421905171830?text=${encodeURIComponent(summaryText)}`;
      const smsHref = `sms:+421905171830?body=${encodeURIComponent(summaryText)}`;

      if (feedback) {
        feedback.className = 'form-feedback form-feedback--success is-visible';
        feedback.innerHTML = `
          <strong>Dopyt na individuálnu ponuku je pripravený (č. ${refNum})</strong>
          <p style="margin-top:0.45rem;font-size:0.9rem;">
            Ďakujeme, ${name.replace(/</g, '&lt;')}. Vybrané vozidlo <strong>${vehicleName}</strong>
            na termín <strong>${date}${time ? ' o ' + time : ''}</strong> (${route.replace(/</g, '&lt;')}) — <strong>Cena dohodou</strong>.
            Pre okamžité potvrdenie odošlite dopyt jedným klikom priamo majiteľovi (Rudolf Nemec, +421 905 171 830):
          </p>
          <div class="form-feedback__actions">
            <a class="btn btn--dark btn--sm" href="${waHref}" target="_blank" rel="noopener">Odoslať cez WhatsApp</a>
            <a class="btn btn--outline-dark btn--sm" href="${smsHref}">Odoslať ako SMS</a>
            <a class="btn btn--outline-dark btn--sm" href="tel:+421905171830">Zavolať +421 905 171 830</a>
          </div>
        `;
        feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }

  /* ------------------------------------------------------------------------
     10. Subtle Scroll Reveal
     ------------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll('.reveal');
  if (revealItems.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  // ---- Poradca výberu vozidla + mobilná lišta ----
  (() => {
    const btn = document.getElementById('advisor-btn');
    if (btn) {
      btn.addEventListener('click', () => {
        const ev = document.getElementById('advisor-event').value;
        const n = parseInt(document.getElementById('advisor-people').value, 10);
        let id;
        if (ev === 'transfer') id = n <= 2 ? 'lexus-ls' : 'hyundai-staria';
        else if (ev === 'vip') id = n <= 2 ? 'lexus-ls' : 'hyundai-staria';
        else id = n <= 2 ? 'lexus-ls' : (n <= 6 ? 'lincoln-svadba' : 'ford-excursion');
        const v = FLEET_DATA[id];
        const out = document.getElementById('advisor-result');
        if (!v || !out) return;
        out.innerHTML = `<div class="advisor-card"><img src="${v.image}" alt="${v.name}"><div class="advisor-card__body"><h3>${v.name}</h3><p>${v.summary}</p><div><a class="btn btn--primary btn--sm" href="${ROOT}/kontakt/?vozidlo=${id}#rezervacia">Vyžiadať ponuku (cena dohodou)</a></div></div></div>`;
      });
    }
    if (!document.querySelector('.sticky-cta')) {
      const bar = document.createElement('div');
      bar.className = 'sticky-cta';
      bar.innerHTML = `<a href="tel:+421905171830">Zavolať</a><a href="${ROOT}/kontakt/#rezervacia">Dopyt (cena dohodou)</a>`;
      document.body.appendChild(bar);
    }
  })();

  // ---- Enterprise carousel recenzií ----
  (() => {
    const track = document.getElementById('rv-track');
    if (!track) return;
    const cards = [...track.children];
    const dotsWrap = document.getElementById('rv-dots');
    const perView = () => Math.max(1, Math.round(track.clientWidth / cards[0].getBoundingClientRect().width));
    const pages = () => Math.max(1, cards.length - perView() + 1);
    let idx = 0, timer;
    const go = (i) => {
      idx = (i + pages()) % pages();
      track.scrollTo({ left: cards[idx].offsetLeft - track.offsetLeft, behavior: 'smooth' });
      render();
    };
    const render = () => {
      dotsWrap.innerHTML = '';
      for (let i = 0; i < pages(); i++) {
        const b = document.createElement('button');
        b.type = 'button'; b.setAttribute('role', 'tab');
        b.setAttribute('aria-label', `Recenzia ${i + 1}`);
        b.setAttribute('aria-selected', i === idx ? 'true' : 'false');
        b.addEventListener('click', () => { go(i); restart(); });
        dotsWrap.appendChild(b);
      }
    };
    const restart = () => {
      clearInterval(timer);
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(() => go(idx + 1), 6000);
    };
    document.getElementById('rv-prev').addEventListener('click', () => { go(idx - 1); restart(); });
    document.getElementById('rv-next').addEventListener('click', () => { go(idx + 1); restart(); });
    let st;
    track.addEventListener('scroll', () => {
      clearTimeout(st);
      st = setTimeout(() => {
        const x = track.scrollLeft;
        let best = 0;
        cards.forEach((c, i) => { if (Math.abs(c.offsetLeft - track.offsetLeft - x) < Math.abs(cards[best].offsetLeft - track.offsetLeft - x)) best = i; });
        if (best !== idx) { idx = Math.min(best, pages() - 1); render(); }
      }, 120);
    }, { passive: true });
    const car = document.getElementById('rv-carousel');
    car.addEventListener('mouseenter', () => clearInterval(timer));
    car.addEventListener('mouseleave', restart);
    car.addEventListener('touchstart', () => clearInterval(timer), { passive: true });
    window.addEventListener('resize', () => { idx = Math.min(idx, pages() - 1); render(); });
    render(); restart();
  })();
})();
