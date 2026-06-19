/* ============================================================
   UNIVERSAL TECHNOLOGIES — SHARED COMPONENTS
   Navbar, Footer, Emblem (original design), Mobile menu, Toasts
   ============================================================ */

// ---------- ORIGINAL EMBLEM (lotus + chakra motif — NOT the State Emblem) ----------
function emblemSVG(size = 40, color = '#C9A24B') {
  return `
  <svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="24" cy="24" r="22" stroke="${color}" stroke-width="1.5" opacity="0.5"/>
    <g stroke="${color}" stroke-width="1.3">
      <line x1="24" y1="6" x2="24" y2="42"/>
      <line x1="6" y1="24" x2="42" y2="24"/>
      <line x1="10.7" y1="10.7" x2="37.3" y2="37.3"/>
      <line x1="37.3" y1="10.7" x2="10.7" y2="37.3"/>
      <line x1="24" y1="6" x2="32" y2="14" opacity="0.6"/>
      <line x1="24" y1="6" x2="16" y2="14" opacity="0.6"/>
      <line x1="24" y1="42" x2="32" y2="34" opacity="0.6"/>
      <line x1="24" y1="42" x2="16" y2="34" opacity="0.6"/>
    </g>
    <circle cx="24" cy="24" r="7" fill="${color}"/>
    <circle cx="24" cy="24" r="3.2" fill="#7A1F2B"/>
    <path d="M24 24 C20 16, 14 14, 10 16 C14 18, 18 22, 24 24 Z" fill="${color}" opacity="0.85"/>
    <path d="M24 24 C28 16, 34 14, 38 16 C34 18, 30 22, 24 24 Z" fill="${color}" opacity="0.85"/>
    <path d="M24 24 C20 32, 14 34, 10 32 C14 30, 18 26, 24 24 Z" fill="${color}" opacity="0.7"/>
    <path d="M24 24 C28 32, 34 34, 38 32 C34 30, 30 26, 24 24 Z" fill="${color}" opacity="0.7"/>
  </svg>`;
}

// ---------- NAVBAR ----------
function renderNavbar(activePage = 'home', dark = false) {
  const links = [
    { id: 'index.html', label: 'Home' },
    { id: 'services.html', label: 'Services' },
    { id: 'pricing.html', label: 'Pricing' },
    { id: 'about.html', label: 'About' },
    { id: 'contact.html', label: 'Visit Us' },
  ];
  const linksHTML = links.map(l =>
    `<a href="${l.id}" class="${activePage === l.id ? 'active' : ''}">${l.label}</a>`
  ).join('');

  const nav = document.createElement('nav');
  nav.className = `navbar${dark ? ' dark' : ''}`;
  nav.innerHTML = `
    <a href="index.html" class="nav-brand">
      <div class="emblem">${emblemSVG(38, dark ? '#E0C589' : '#C9A24B')}</div>
      <div class="nav-brand-text">
        <div class="nav-brand-name">Universal Technologies</div>
        <div class="nav-brand-tag">Rajdhani Digital Seva</div>
      </div>
    </a>
    <div class="nav-links">${linksHTML}</div>
    <div class="nav-actions">
      <a href="login.html" class="nav-link-auth">Log In</a>
      <a href="signup.html" class="btn btn-royal btn-sm">Sign Up</a>
    </div>
    <button class="hamburger" id="hamburgerBtn">☰</button>
  `;
  document.body.prepend(nav);

  const mobNav = document.createElement('div');
  mobNav.className = 'mobile-nav';
  mobNav.id = 'mobileNav';
  mobNav.innerHTML = `
    ${links.map(l => `<a href="${l.id}">${l.label}</a>`).join('')}
    <a href="login.html">Log In</a>
    <a href="signup.html" style="color:var(--maroon);font-weight:700">Sign Up</a>
  `;
  document.body.appendChild(mobNav);

  document.getElementById('hamburgerBtn').addEventListener('click', () => {
    document.getElementById('mobileNav').classList.toggle('open');
  });
}

// ---------- FOOTER ----------
function renderFooter() {
  const footer = document.createElement('footer');
  footer.className = 'footer';
  footer.innerHTML = `
    <div class="footer-inner">
      <div class="footer-grid">
        <div>
          <div class="footer-brand-row">
            <div class="emblem">${emblemSVG(34, '#E0C589')}</div>
            <div class="footer-brand-name">Universal Technologies</div>
          </div>
          <p class="footer-desc">Your trusted digital seva kendra for government documentation and online services. Apply online, pay securely, receive completed work on WhatsApp — without ever visiting the shop.</p>
          <div class="social-icons" style="justify-content:flex-start;margin-top:18px">
            <a href="https://wa.me/919876543210" target="_blank" class="social-icon-btn" style="background:rgba(251,246,236,0.06);border-color:rgba(251,246,236,0.15);color:#25D366">💬</a>
            <a href="#" class="social-icon-btn" style="background:rgba(251,246,236,0.06);border-color:rgba(251,246,236,0.15);color:#1877F2">📘</a>
            <a href="#" class="social-icon-btn" style="background:rgba(251,246,236,0.06);border-color:rgba(251,246,236,0.15);color:#E4405F">📸</a>
            <a href="#" class="social-icon-btn" style="background:rgba(251,246,236,0.06);border-color:rgba(251,246,236,0.15);color:#FF0000">▶️</a>
          </div>
        </div>
        <div>
          <div class="footer-col-h">Services</div>
          <div class="footer-links">
            <a href="services.html">PAN Card</a>
            <a href="services.html">Aadhaar Update</a>
            <a href="services.html">Voter ID</a>
            <a href="services.html">Passport</a>
            <a href="services.html">ITR Filing</a>
            <a href="services.html">GST Registration</a>
          </div>
        </div>
        <div>
          <div class="footer-col-h">Quick Links</div>
          <div class="footer-links">
            <a href="index.html">Home</a>
            <a href="services.html">All Services</a>
            <a href="pricing.html">Pricing</a>
            <a href="about.html">About Us</a>
            <a href="contact.html">Visit Us</a>
          </div>
        </div>
        <div>
          <div class="footer-col-h">Account</div>
          <div class="footer-links">
            <a href="login.html">Log In</a>
            <a href="signup.html">Sign Up</a>
            <a href="dashboard.html">My Dashboard</a>
            <a href="admin.html">Admin Panel</a>
          </div>
        </div>
        <div>
          <div class="footer-col-h">Contact</div>
          <div class="footer-links">
            <a href="tel:+919876543210">📞 +91 98765 43210</a>
            <a href="https://wa.me/919876543210">💬 WhatsApp Us</a>
            <a href="mailto:info@universaltechnologies.in">✉️ Email Us</a>
            <a href="contact.html">📍 Find Our Shop</a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2024–2026 Universal Technologies. All rights reserved.</p>
        <div class="pay-badges">
          <span class="pay-badge">UPI</span>
          <span class="pay-badge">VISA</span>
          <span class="pay-badge">Mastercard</span>
          <span class="pay-badge">Razorpay</span>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(footer);
}

// ---------- WHATSAPP FAB ----------
function renderWaFab() {
  const fab = document.createElement('a');
  fab.href = 'https://wa.me/919876543210';
  fab.target = '_blank';
  fab.className = 'wa-fab';
  fab.title = 'Chat on WhatsApp';
  fab.innerHTML = '💬';
  document.body.appendChild(fab);
}

// ---------- TOAST ----------
function showToast(msg, duration = 4000) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), duration);
}

// ---------- SCROLL REVEAL ----------
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  els.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity .7s ease, transform .7s ease';
    obs.observe(el);
  });
}

// ---------- INIT ON LOAD ----------
document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
});
