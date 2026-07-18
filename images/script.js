/* =========================================================
   DENTORAL CLINIC — script.js
   Renders repeatable content blocks, then wires up all
   interactivity: nav, reveal-on-scroll, counters, ripple,
   FAQ accordion, back-to-top, scroll progress, loader.
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  renderContent();
  if (window.lucide) lucide.createIcons();

  initLoader();
  initProgressBar();
  initNavbar();
  initMobileMenu();
  initSmoothAnchors();
  initReveal();
  initRipple();
  initStatsCounters();
  initFAQ();
  initBackToTop();
  initContactForm();
  document.getElementById("footerYear").textContent = `© ${new Date().getFullYear()} Dentoral Clinic. All rights reserved.`;
});

/* ---------------------------- data ---------------------------- */

const SERVICES = [
  { icon: "stethoscope", name: "General Dentistry", desc: "Routine checkups and everyday care to keep your whole family's smiles healthy." },
  { icon: "sparkles", name: "Dental Scaling", desc: "Gentle, thorough cleaning that clears plaque and keeps gums truly healthy." },
  { icon: "scissors", name: "Tooth Extraction", desc: "Careful, comfortable extractions when a tooth can no longer be saved." },
  { icon: "syringe", name: "Root Canal Treatment", desc: "Pain-relieving, precise root canal care performed with a gentle touch." },
  { icon: "wrench", name: "Wisdom Tooth Surgery", desc: "Expert removal of impacted wisdom teeth with a smooth recovery in mind." },
  { icon: "smile", name: "Cosmetic Dentistry", desc: "Refined treatments that bring out a smile you're genuinely proud of." },
  { icon: "brush", name: "Teeth Cleaning", desc: "Polished, brighter teeth after every visit — comfortable from start to finish." },
  { icon: "clipboard-list", name: "Dental Consultation", desc: "An unhurried conversation about your teeth, your worries, and your options." },
  { icon: "shield", name: "Preventive Care", desc: "Proactive guidance and treatment that stops small issues before they grow." },
  { icon: "siren", name: "Emergency Dental Care", desc: "Prompt, reassuring care when a dental emergency can't wait." },
];

const WHY = [
  { icon: "hand-heart", title: "Friendly Doctors", text: "Dr. Abhishek and Dr. Samragni take the time to listen before they treat." },
  { icon: "users", title: "Personalized Treatment", text: "No two smiles are the same, so no two treatment plans are either." },
  { icon: "wrench", title: "Modern Equipment", text: "Contemporary tools and techniques, chosen for comfort and precision." },
  { icon: "heart-handshake", title: "Affordable Pricing", text: "High-end care priced with real families and professionals in mind." },
  { icon: "sparkles", title: "Clean, Hygienic Clinic", text: "Spotless treatment rooms and strict sterilisation, every single visit." },
  { icon: "search", title: "Accurate Diagnosis", text: "Careful examination first, so the treatment you get is the right one." },
  { icon: "smile", title: "Comfortable Treatment", text: "A calm chairside manner built for patients who feel nervous about the dentist." },
  { icon: "baby", title: "Family Dental Care", text: "From your child's first checkup to your parents' care, under one roof." },
];

const DOCTORS = [
  { name: "Dr. Abhishek Ghosh", role: "Dental Surgeon, Dentoral Clinic", bio: "Dr. Abhishek Ghosh brings a calm, detail-oriented approach to every procedure, with a focus on ethical treatment planning and genuine patient comfort." },
  { name: "Dr. Samragni Ghosh", role: "Dental Surgeon, Dentoral Clinic", bio: "Dr. Samragni Ghosh is known for her gentle chairside manner and patient-first philosophy, taking care to explain every step before it happens." },
];

const TESTIMONIALS = [
  { quote: "The doctors were incredibly friendly and explained everything before starting treatment.", tag: "Friendly Doctors" },
  { quote: "One of the most hygienic clinics I've visited — everything felt spotless and well organised.", tag: "Very Hygienic" },
  { quote: "Fees were reasonable for the quality of care and equipment used.", tag: "Reasonable Fees" },
  { quote: "The diagnosis was spot on, and the treatment plan made complete sense to me.", tag: "Excellent Diagnosis" },
  { quote: "I felt genuinely looked after, not just treated — it made a real difference.", tag: "Personal Care" },
  { quote: "A comfortable, low-stress experience from the moment I walked in.", tag: "Comfortable Experience" },
  { quote: "Professional from start to finish, and great with my kids too.", tag: "Family Dentist" },
  { quote: "Affordable, modern, and highly recommended to anyone nearby.", tag: "Highly Recommended" },
];

const STATS = [
  { value: 5.0, suffix: "", label: "Google Rating", icon: "star" },
  { value: 24, suffix: "+", label: "Happy Reviews", icon: "message-circle-heart" },
  { value: 100, suffix: "%", label: "Family Friendly", icon: "users" },
  { value: 100, suffix: "%", label: "Patient Focused", icon: "heart-handshake" },
];

const PROCESS = [
  { title: "Consultation", text: "A relaxed conversation about your concerns, history, and goals.", icon: "message-circle-heart" },
  { title: "Diagnosis", text: "A careful, thorough examination to understand exactly what's going on.", icon: "search" },
  { title: "Treatment Plan", text: "A clear plan explained in plain language, with no surprises.", icon: "clipboard-list" },
  { title: "Comfortable Procedure", text: "Gentle, unhurried treatment with your comfort as the priority.", icon: "smile" },
  { title: "Follow-up Care", text: "We check in after treatment to make sure recovery stays on track.", icon: "calendar-check" },
];

const FAQS = [
  { q: "Do dental procedures hurt?", a: "Most modern dental procedures at Dentoral Clinic are designed to be as comfortable as possible, using gentle techniques and appropriate pain management. Dr. Abhishek and Dr. Samragni take time to explain each step so there are no surprises." },
  { q: "How often should I get scaling done?", a: "For most patients, dental scaling every six months helps keep gums healthy and prevents build-up. Your dentist will recommend a schedule suited to your specific oral health." },
  { q: "Do you treat children?", a: "Yes — Dentoral Clinic welcomes patients of all ages, and the team is experienced at making younger patients feel comfortable and at ease." },
  { q: "How do I book an appointment?", a: "You can call the clinic directly or use the appointment form in the Contact section below, and the team will confirm a convenient time." },
  { q: "Do you offer emergency appointments?", a: "Yes, emergency dental care is available — call the clinic directly and the team will do their best to see you promptly." },
  { q: "What payment options are available?", a: "Dentoral Clinic aims to keep quality care affordable. Please contact the clinic directly to discuss current payment options." },
];

const ANXIETY = [
  ["Gentle Treatment", "Slow, careful techniques designed to minimise discomfort.", "shield"],
  ["Patient Education", "We explain each step before it happens — no surprises.", "shield"],
  ["Pain Management", "Thoughtful, appropriate care to keep procedures comfortable.", "shield"],
  ["Compassionate Care", "A calm, judgement-free environment, every single visit.", "shield"],
];

/* ---------------------------- render ---------------------------- */

function el(html) {
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

function renderContent() {
  const servicesGrid = document.getElementById("servicesGrid");
  SERVICES.forEach((s, i) => {
    servicesGrid.appendChild(el(`
      <div class="reveal reveal-d${(i % 3) + 1} card service-card">
        <div class="service-icon"><i data-lucide="${s.icon}"></i></div>
        <h3>${s.name}</h3>
        <p>${s.desc}</p>
      </div>
    `));
  });

  const whyGrid = document.getElementById("whyGrid");
  WHY.forEach((w, i) => {
    whyGrid.appendChild(el(`
      <div class="reveal reveal-d${(i % 4) + 1} why-item">
        <div class="why-item-icon"><i data-lucide="${w.icon}"></i></div>
        <h3>${w.title}</h3>
        <p>${w.text}</p>
      </div>
    `));
  });

  const doctorsGrid = document.getElementById("doctorsGrid");
  DOCTORS.forEach((d, i) => {
    doctorsGrid.appendChild(el(`
      <div class="reveal reveal-d${i + 1} card doctor-card">
        <div class="doctor-avatar"><i data-lucide="users"></i></div>
        <h3>${d.name}</h3>
        <p class="doctor-role">${d.role}</p>
        <p>${d.bio}</p>
      </div>
    `));
  });

  const testimonialsGrid = document.getElementById("testimonialsGrid");
  TESTIMONIALS.forEach((t, i) => {
    testimonialsGrid.appendChild(el(`
      <div class="reveal reveal-d${(i % 4) + 1} card testimonial-card">
        <div class="stars-row">${"<i data-lucide=\"star\"></i>".repeat(5)}</div>
        <p>&ldquo;${t.quote}&rdquo;</p>
        <span class="testimonial-tag">${t.tag}</span>
      </div>
    `));
  });

  const statsGrid = document.getElementById("statsGrid");
  STATS.forEach((s) => {
    statsGrid.appendChild(el(`
      <div class="stat" data-value="${s.value}" data-suffix="${s.suffix}">
        <i data-lucide="${s.icon}"></i>
        <p class="stat-value"><span class="stat-number">0</span>${s.suffix}</p>
        <p class="stat-label">${s.label}</p>
      </div>
    `));
  });

  const anxietyList = document.getElementById("anxietyList");
  ANXIETY.forEach(([title, text, icon], i) => {
    anxietyList.appendChild(el(`
      <div class="reveal reveal-d${(i % 4) + 1} anxiety-item">
        <div class="anxiety-item-icon"><i data-lucide="${icon}"></i></div>
        <div>
          <h3>${title}</h3>
          <p>${text}</p>
        </div>
      </div>
    `));
  });

  const processGrid = document.getElementById("processGrid");
  PROCESS.forEach((p, i) => {
    processGrid.appendChild(el(`
      <div class="reveal reveal-d${(i % 5) + 1} process-step">
        <div class="process-step-icon"><i data-lucide="${p.icon}"></i></div>
        <h3>${p.title}</h3>
        <p>${p.text}</p>
      </div>
    `));
  });

  const faqList = document.getElementById("faqList");
  FAQS.forEach((f, i) => {
    faqList.appendChild(el(`
      <div class="reveal reveal-d${(i % 4) + 1} card faq-item">
        <button class="faq-question" aria-expanded="false">
          <span>${f.q}</span>
          <i data-lucide="chevron-down"></i>
        </button>
        <div class="faq-panel"><div class="faq-panel-inner"><p>${f.a}</p></div></div>
      </div>
    `));
  });
}

/* ---------------------------- loader ---------------------------- */

function initLoader() {
  // CSS animation handles the fade after ~650ms; ensure it's removed from
  // the accessibility tree and doesn't block interaction once hidden.
  const loader = document.getElementById("loader");
  setTimeout(() => { loader.style.display = "none"; }, 1600);
}

/* ---------------------------- progress bar ---------------------------- */

function initProgressBar() {
  const bar = document.getElementById("progressBar");
  const update = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = docHeight > 0 ? `${(scrollTop / docHeight) * 100}%` : "0%";
  };
  window.addEventListener("scroll", update, { passive: true });
  update();
}

/* ---------------------------- navbar ---------------------------- */

function initNavbar() {
  const navbar = document.getElementById("navbar");
  const update = () => navbar.classList.toggle("scrolled", window.scrollY > 24);
  window.addEventListener("scroll", update, { passive: true });
  update();
}

function initMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const menu = document.getElementById("mobileMenu");
  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.innerHTML = "";
    const icon = document.createElement("i");
    icon.setAttribute("data-lucide", isOpen ? "x" : "menu");
    toggle.appendChild(icon);
    if (window.lucide) lucide.createIcons();
  });
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
    menu.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }));
}

/* ---------------------------- smooth anchor offset ---------------------------- */

function initSmoothAnchors() {
  const headerOffset = 84;
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href").slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top, behavior: "smooth" });
    });
  });
}

/* ---------------------------- reveal on scroll ---------------------------- */

function initReveal() {
  const items = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  items.forEach((item) => io.observe(item));
}

/* ---------------------------- ripple buttons ---------------------------- */

function initRipple() {
  document.querySelectorAll(".btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const span = document.createElement("span");
      span.className = "ripple";
      span.style.width = span.style.height = `${size}px`;
      span.style.left = `${e.clientX - rect.left - size / 2}px`;
      span.style.top = `${e.clientY - rect.top - size / 2}px`;
      btn.appendChild(span);
      setTimeout(() => span.remove(), 650);
    });
  });
}

/* ---------------------------- animated counters ---------------------------- */

function initStatsCounters() {
  const section = document.getElementById("statsSection");
  const stats = document.querySelectorAll(".stat");
  let done = false;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !done) {
        done = true;
        stats.forEach(animateStat);
        io.unobserve(section);
      }
    });
  }, { threshold: 0.4 });
  io.observe(section);
}

function animateStat(stat) {
  const target = parseFloat(stat.dataset.value);
  const isFloat = target % 1 !== 0;
  const numberEl = stat.querySelector(".stat-number");
  const duration = 1400;
  const start = performance.now();

  function tick(now) {
    const p = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - p, 3);
    const current = target * eased;
    numberEl.textContent = isFloat ? current.toFixed(1) : Math.round(current);
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* ---------------------------- FAQ accordion ---------------------------- */

function initFAQ() {
  const items = document.querySelectorAll(".faq-item");
  items.forEach((item) => {
    const btn = item.querySelector(".faq-question");
    btn.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      items.forEach((i) => { i.classList.remove("open"); i.querySelector(".faq-question").setAttribute("aria-expanded", "false"); });
      if (!isOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });
  // Open the first FAQ by default, matching the original design.
  if (items[0]) {
    items[0].classList.add("open");
    items[0].querySelector(".faq-question").setAttribute("aria-expanded", "true");
  }
}

/* ---------------------------- back to top ---------------------------- */

function initBackToTop() {
  const btn = document.getElementById("backToTop");
  window.addEventListener("scroll", () => {
    btn.classList.toggle("visible", window.scrollY > 700);
  }, { passive: true });
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

/* ---------------------------- contact form ---------------------------- */

function initContactForm() {
  const form = document.getElementById("appointmentForm");
  const note = document.getElementById("formNote");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    // No backend is wired up yet — replace this with a real submission
    // (e.g. an email/form service, or your booking API) before launch.
    note.textContent = "Thanks — this form isn't connected to a booking system yet. Please call the clinic to confirm your appointment.";
    form.reset();
  });
}
