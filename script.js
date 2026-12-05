(() => {
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');

  if (menuToggle && nav) {
    const closeMenu = () => {
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
      menuToggle.textContent = '☰';
    };
    menuToggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
      menuToggle.textContent = isOpen ? '✕' : '☰';
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeMenu();
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 800) closeMenu();
    });
  }

  const homeSearch = document.getElementById('homeSearch');
  if (homeSearch) homeSearch.addEventListener('submit', event => {
    event.preventDefault();
    const location = document.getElementById('searchLocation')?.value.trim() || '';
    const feedback = document.getElementById('searchFeedback');
    if (!location) {
      if (feedback) feedback.textContent = 'Enter a city, neighborhood or ZIP code to begin your search.';
      return;
    }
    if (feedback) feedback.textContent = `Showing homes and local information for ${location}.`;
    document.getElementById('listings')?.scrollIntoView({ behavior: 'smooth' });
  });

  const marketData = {
    'Santa Cruz': { active: '248', median: '$1.25M', days: '29', sqft: '$782', points: '5,18 65,65 125,100 185,115 245,120 305,121 365,111 425,115 485,108 555,104' },
    'Monterey': { active: '186', median: '$1.08M', days: '34', sqft: '$695', points: '5,28 65,48 125,80 185,95 245,102 305,90 365,104 425,93 485,82 555,88' }
  };
  document.querySelectorAll('.market-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.market-tab').forEach(item => {
        item.classList.remove('active');
        item.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      const data = marketData[tab.dataset.city];
      if (!data) return;
      const setText = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };
      setText('marketCity', tab.dataset.city);
      setText('activeListings', data.active);
      setText('medianPrice', data.median);
      setText('daysMarket', data.days);
      setText('priceSqft', data.sqft);
      document.getElementById('trendLine')?.setAttribute('points', data.points);
    });
  });

  const track = document.getElementById('teamTrack');
  const next = document.querySelector('.next');
  const prev = document.querySelector('.prev');
  if (track && next) next.addEventListener('click', () => {
    const first = track.firstElementChild;
    if (first) track.appendChild(first);
  });
  if (track && prev) prev.addEventListener('click', () => {
    const last = track.lastElementChild;
    if (last) track.insertBefore(last, track.firstElementChild);
  });

  const contactForm = document.getElementById('contactForm');
  if (contactForm) contactForm.addEventListener('submit', event => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    const feedback = document.getElementById('formFeedback');
    if (feedback) feedback.textContent =
      'Thank you! Your message is ready. Connect this form to your email service or CRM to receive submissions.';
    contactForm.reset();
  });

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
