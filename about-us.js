/* ==========================================================================
   KAK INSTANT SOLUTIONS — INTERACTIVE 'ABOUT US' CONTROLLER (Vanilla JS)
   ========================================================================== */

(function () {
  'use strict';

  /* 1. INTERACTIVE FLOWING BEZIER TIMELINE (Desktop Floating Card Glide) */
  const TIMELINE_DATA = [
    {
      year: '2021',
      text: 'Founded in India — Starting our mission to simplify technology.',
      img: '/images/about-timeline-team.jpg',
      tag1: '● Founded',
      tag2: '◴ 2022',
      left: '31%',
      top: '26%',
    },
    {
      year: '2022',
      text: 'Enterprise Scale — Expanding cloud architecture and custom software pods.',
      img: '/images/about-office.jpg',
      tag1: '● Cloud Pods',
      tag2: '◴ 2022',
      left: '44%',
      top: '26%',
    },
    {
      year: '2024',
      text: 'AI & Automation — Launching intelligent analytics across global industries.',
      img: '/images/cloud-tech.jpg',
      tag1: '● AI Labs',
      tag2: '◴ 2024',
      left: '68%',
      top: '76%',
    },
    {
      year: '2026',
      text: 'Global Engineering Partner — 500+ engineers powering enterprise foundations.',
      img: '/images/hero-office.jpg',
      tag1: '● Global Scale',
      tag2: '◴ 2026',
      left: '74%',
      top: '74%',
    },
  ];

  const timelineNodes = document.querySelectorAll('.timeline-node-btn');
  const floatCard = document.getElementById('timelineFloatCard');
  const tfcYear = document.getElementById('tfcYear');
  const tfcText = document.getElementById('tfcText');
  const tfcImg = document.getElementById('tfcImg');
  const tfcTag1 = document.getElementById('tfcTag1');
  const tfcTag2 = document.getElementById('tfcTag2');

  function activateMilestone(index) {
    const item = TIMELINE_DATA[index];
    if (!item || !floatCard) return;

    timelineNodes.forEach((btn, i) => {
      btn.classList.toggle('active', i === index);
    });

    tfcYear.textContent = item.year;
    tfcText.textContent = item.text;
    tfcImg.src = item.img;
    tfcTag1.textContent = item.tag1;
    tfcTag2.textContent = item.tag2;
    floatCard.style.left = item.left;
    floatCard.style.top = item.top;
  }

  timelineNodes.forEach((btn) => {
    const idx = Number(btn.dataset.milestone);
    btn.addEventListener('click', () => activateMilestone(idx));
    btn.addEventListener('mouseenter', () => activateMilestone(idx));
  });

  /* 2. STICKY SUB-NAV JUMP BAR SMOOTH SCROLL & ACTIVE HIGHLIGHT */
  const subnavButtons = document.querySelectorAll('.subnav-btn');
  document.querySelectorAll('[data-jump]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const targetId = trigger.dataset.jump;
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      subnavButtons.forEach((b) => {
        b.classList.toggle('active', b.dataset.jump === targetId);
      });
    });
  });

  /* 3. INTERACTIVE 6-STEP PROCESS PIPELINE (Synced with Center Circuit) */
  const PIPELINE_DETAILS = [
    '01 Discover: Aligning architecture, domain goals, and enterprise delivery roadmap.',
    '02 Architect: Designing cloud-native blueprints, security posture, and data contracts.',
    '03 Engineer: Building modular, high-reliability software with disciplined CI/CD craft.',
    '04 Validate: Running automated QA pyramids, load tests, and DevSecOps checks.',
    '05 Deploy: Executing zero-downtime releases at scale with full SRE observability.',
    '06 Evolve: Continuously optimizing performance, analytics, and roadmap velocity.',
  ];

  const pipeNodes = document.querySelectorAll('.p-node');
  const circuitDetail = document.getElementById('circuitDetailText');

  function setPipelineStep(idx) {
    pipeNodes.forEach((n, i) => n.classList.toggle('active', i === idx));
    if (circuitDetail && PIPELINE_DETAILS[idx]) {
      circuitDetail.textContent = PIPELINE_DETAILS[idx];
    }
  }

  pipeNodes.forEach((node) => {
    const idx = Number(node.dataset.step);
    node.addEventListener('click', () => setPipelineStep(idx));
    node.addEventListener('mouseenter', () => setPipelineStep(idx));
  });

  /* 4. INTERACTIVE WORLD MAP PINS (Section 7 Global Presence) */
  const MAP_HUBS = {
    bengaluru: {
      title: 'HQ Bengaluru',
      desc: '500+ Engineering Experts • Global Delivery Hub',
    },
    na: {
      title: 'North America',
      desc: 'Enterprise Modernization & Digital Platforms',
    },
    eu: {
      title: 'Europe & UK',
      desc: 'Cloud Infrastructure & Quality Engineering',
    },
    me: {
      title: 'Middle East',
      desc: 'AI Analytics & Smart Enterprise Systems',
    },
    apac: {
      title: 'Asia-Pacific',
      desc: 'Scalable Web, Mobile & Supply Chain Tech',
    },
  };

  const mapPins = document.querySelectorAll('#desktopMapStage .map-pin');
  const mapTipTitle = document.getElementById('mapTipTitle');
  const mapTipDesc = document.getElementById('mapTipDesc');

  mapPins.forEach((pin) => {
    const activateHub = () => {
      const hub = MAP_HUBS[pin.dataset.hub];
      if (!hub) return;
      mapPins.forEach((p) => p.classList.toggle('active', p === pin));
      if (mapTipTitle) mapTipTitle.textContent = hub.title;
      if (mapTipDesc) mapTipDesc.textContent = hub.desc;
    };
    pin.addEventListener('click', activateHub);
    pin.addEventListener('mouseenter', activateHub);
  });

  /* 5. MOBILE MOCKUP INTERACTIONS (Sub-Nav Pills, Accordion Timeline, VMV Tabs, CSR Swiper) */
  const mobPills = document.querySelectorAll('#mobSubnav .mob-pill');
  mobPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      mobPills.forEach((p) => p.classList.toggle('active', p === pill));
    });
  });

  const mobAccItems = document.querySelectorAll('#mobTimeline .mob-acc-item');
  mobAccItems.forEach((item) => {
    const btn = item.querySelector('.mob-acc-trigger');
    btn.addEventListener('click', () => {
      const willOpen = !item.classList.contains('open');
      mobAccItems.forEach((other) => {
        other.classList.remove('open');
        other.querySelector('.mob-acc-trigger').setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  const MOB_VMV_TEXT = {
    vision: 'To be the global benchmark for dependable digital engineering.',
    mission: 'Simplifying complexity, accelerating innovation, creating lasting business value.',
    values: 'Engineering Excellence • Client Centricity • Integrity & Transparency • Continuous Innovation',
  };

  const mobVmvTabs = document.querySelectorAll('#mobVmvTabs .mob-vmv-tab');
  const mobVmvCopy = document.getElementById('mobVmvCopy');
  mobVmvTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      mobVmvTabs.forEach((t) => t.classList.toggle('active', t === tab));
      if (mobVmvCopy) {
        mobVmvCopy.textContent = MOB_VMV_TEXT[tab.dataset.vmv] || '';
      }
    });
  });

  const MOB_CSR_SLIDES = [
    { img: '/images/about-csr-stem.jpg', title: 'STEM Education & Upliftment' },
    { img: '/images/about-csr-green.jpg', title: 'Sustainable & Green Engineering' },
  ];
  let csrIndex = 0;
  const mobCsrImg = document.getElementById('mobCsrImg');
  const mobCsrTitle = document.getElementById('mobCsrTitle');
  const mobCsrNext = document.getElementById('mobCsrNext');

  if (mobCsrNext) {
    mobCsrNext.addEventListener('click', () => {
      csrIndex = (csrIndex + 1) % MOB_CSR_SLIDES.length;
      mobCsrImg.src = MOB_CSR_SLIDES[csrIndex].img;
      mobCsrTitle.textContent = MOB_CSR_SLIDES[csrIndex].title;
    });
  }

  /* 6. MODALS (WATCH OUR STORY & TALK TO OUR TEAM / START A CONVERSATION) */
  const storyModal = document.getElementById('storyModal');
  const enquiryModal = document.getElementById('enquiryModal');
  const enquiryTitle = document.getElementById('enquiryModalTitle');
  const enquiryForm = document.getElementById('enquiryForm');
  const enquirySuccess = document.getElementById('enquirySuccess');

  function openModal(modal) {
    if (modal) modal.classList.add('open');
  }

  function closeAllModals() {
    [storyModal, enquiryModal].forEach((m) => m && m.classList.remove('open'));
  }

  document.querySelectorAll('[data-open-story]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(storyModal));
  });

  document.querySelectorAll('[data-open-enquiry]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (enquiryTitle) {
        enquiryTitle.textContent = btn.dataset.openEnquiry || 'Talk to Our Team';
      }
      if (enquiryForm) enquiryForm.style.display = 'grid';
      if (enquirySuccess) enquirySuccess.style.display = 'none';
      openModal(enquiryModal);
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeAllModals);
  });

  [storyModal, enquiryModal].forEach((overlay) => {
    if (!overlay) return;
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeAllModals();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });

  if (enquiryForm) {
    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      enquiryForm.style.display = 'none';
      enquirySuccess.style.display = 'block';
    });
  }
})();
