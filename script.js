const services = [
  {
    code: "NOC",
    title: "NH / NHAI NOC",
    text: "Expert NOC assistance from Ministry of Road Transport & Highways, NHAI, and PWD for national highway access."
  },
  {
    code: "LAB",
    title: "Soil & Material Testing",
    text: "A fully equipped geotechnical lab for soil investigation, material testing, NDT testing, and foundation analysis."
  },
  {
    code: "3D",
    title: "3D Design Layouts",
    text: "Complete architectural design services including layouts, residential plans, commercial planning, and interior design."
  },
  {
    code: "RCC",
    title: "Structural Designs",
    text: "Certified structural drawings, stability reports, RCC plans, steel structure planning, and foundation design."
  },
  {
    code: "DC",
    title: "DC NOC",
    text: "Specialized consultation for obtaining District Collector No Objection Certificates for highway and retail outlet projects."
  },
  {
    code: "PM",
    title: "Construction Management",
    text: "End-to-end project planning, execution, quality control, and delivery management for infrastructure projects."
  }
];

const ambientField = document.querySelector(".ambient-field");
const ambientTotal = 100;

if (ambientField) {
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < ambientTotal; i += 1) {
    const dot = document.createElement("span");
    dot.className = "ambient-dot";
    dot.style.setProperty("--x", `${(i * 37) % 101}%`);
    dot.style.setProperty("--y", `${(i * 61) % 101}%`);
    dot.style.setProperty("--size", `${2 + (i % 9)}px`);
    dot.style.setProperty("--dx", `${((i % 11) - 5) * 9}px`);
    dot.style.setProperty("--dy", `${(((i * 3) % 13) - 6) * 8}px`);
    dot.style.setProperty("--rot", `${(i * 17) % 180}deg`);
    dot.style.setProperty("--duration", `${7 + (i % 12) * 0.7}s`);
    dot.style.setProperty("--delay", `${(i % 20) * -0.28}s`);
    dot.style.setProperty("--opacity", `${0.18 + (i % 7) * 0.045}`);
    fragment.appendChild(dot);
  }

  ambientField.appendChild(fragment);
  document.documentElement.style.setProperty("--animation-count", ambientTotal);
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.18 });

document.querySelectorAll("[data-reveal]").forEach((el) => revealObserver.observe(el));

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const end = Number(el.dataset.count);
    const duration = 1500;
    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(end * eased).toLocaleString("en-IN");
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.7 });

document.querySelectorAll("[data-count]").forEach((el) => counterObserver.observe(el));

const serviceButtons = document.querySelectorAll(".service-pill");
const serviceCode = document.querySelector("#serviceCode");
const serviceIndex = document.querySelector("#serviceIndex");
const serviceTitle = document.querySelector("#serviceTitle");
const serviceText = document.querySelector("#serviceText");

function setService(index) {
  const service = services[index];
  serviceButtons.forEach((button) => button.classList.toggle("active", Number(button.dataset.service) === index));
  serviceCode.textContent = service.code;
  serviceIndex.textContent = `${String(index + 1).padStart(2, "0")} / 06`;
  serviceTitle.textContent = service.title;
  serviceText.textContent = service.text;
}

serviceButtons.forEach((button) => {
  button.addEventListener("click", () => setService(Number(button.dataset.service)));
});

let serviceAutoIndex = 0;
setInterval(() => {
  if (document.hidden) return;
  serviceAutoIndex = (serviceAutoIndex + 1) % services.length;
  setService(serviceAutoIndex);
}, 5000);

const glow = document.querySelector(".cursor-glow");
window.addEventListener("pointermove", (event) => {
  glow.style.left = `${event.clientX}px`;
  glow.style.top = `${event.clientY}px`;
});

window.addEventListener("scroll", () => {
  const header = document.querySelector(".site-header");
  const progress = document.querySelector(".scroll-progress");
  const heroBg = document.querySelector(".hero-bg img");
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = max > 0 ? window.scrollY / max : 0;
  header.style.background = window.scrollY > 40 ? "rgba(255, 255, 255, 0.84)" : "rgba(255, 255, 255, 0.72)";
  progress.style.transform = `scaleX(${ratio})`;
  if (heroBg) {
    heroBg.style.setProperty("--hero-y", `${window.scrollY * 0.08}px`);
  }

  document.querySelectorAll(".image-frame img").forEach((img) => {
    const rect = img.getBoundingClientRect();
    const center = rect.top + rect.height / 2;
    const offset = (center - window.innerHeight / 2) * -0.018;
    img.style.setProperty("--img-y", `${offset}px`);
  });
}, { passive: true });

document.querySelectorAll(".expert-grid article, .reason-grid article, .timeline article, .team-grid article, .design-list article, .testimonial-grid blockquote").forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
    card.style.setProperty("--my", `${(y + 0.5) * 100}%`);
    card.style.transform = `translateY(-8px) rotateX(${y * -4}deg) rotateY(${x * 5}deg)`;
  });

  card.addEventListener("pointerleave", () => {
    card.style.transform = "";
  });
});

const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".nav-links a")];

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
    });
  });
}, { rootMargin: "-42% 0px -52% 0px", threshold: 0.01 });

sections.forEach((section) => navObserver.observe(section));

document.querySelectorAll(".primary-button, .secondary-button, .nav-cta").forEach((button) => {
  button.addEventListener("pointermove", (event) => {
    const rect = button.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    button.style.transform = `translate(${x * 0.08}px, ${y * 0.12 - 2}px)`;
  });

  button.addEventListener("pointerleave", () => {
    button.style.transform = "";
  });
});

window.addEventListener("load", () => {
  document.body.classList.add("site-loaded");
});
