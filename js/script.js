document.documentElement.classList.add("js");

/* ---------- Header: solid on scroll, active link, back-to-top ---------- */
const header = document.querySelector(".site-header");
const toTop = document.querySelector(".to-top");
const navLinks = [...document.querySelectorAll(".menu a")];

function onScroll() {
  const y = window.scrollY;
  header.classList.toggle("scrolled", y > 40);
  toTop.classList.toggle("show", y > window.innerHeight);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

const spy = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((a) => a.classList.toggle("active", a.hash === "#" + entry.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main > section[id]").forEach((s) => spy.observe(s));

/* ---------- Mobile menu ---------- */
const toggle = document.querySelector(".menu-toggle");

function setMenu(open) {
  document.body.classList.toggle("menu-open", open);
  document.body.classList.toggle("no-scroll", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
toggle.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
navLinks.forEach((a) => a.addEventListener("click", () => setMenu(false)));

/* ---------- Reveal on scroll ---------- */
const revealer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealer.unobserve(entry.target);
    }
  });
}, { rootMargin: "0px 0px -8% 0px" });
document.querySelectorAll(".reveal").forEach((el) => revealer.observe(el));

/* ---------- Lightbox ---------- */
const lb = document.getElementById("lightbox");
const lbStage = lb.querySelector(".lb-stage");
const lbImg = lb.querySelector(".lb-img");
const lbTitle = lb.querySelector(".lb-title");
const lbDesc = lb.querySelector(".lb-desc");
const lbCount = lb.querySelector(".lb-count");
let group = [];
let current = 0;
let lastFocus = null;

function show(i) {
  current = (i + group.length) % group.length;
  const fig = group[current];
  const img = fig.querySelector("img");
  lbStage.classList.add("is-loading");
  lbImg.classList.add("loading");
  const next = new Image();
  next.onload = () => {
    lbImg.src = next.src;
    lbImg.alt = img.alt;
    lbImg.classList.remove("loading");
    lbStage.classList.remove("is-loading");
  };
  next.src = img.currentSrc || img.src;
  lbTitle.textContent = fig.querySelector("h3").textContent;
  const desc = fig.querySelector(".desc");
  lbDesc.innerHTML = desc ? desc.innerHTML : "";
  lbCount.textContent = String(current + 1).padStart(2, "0") + " / " + String(group.length).padStart(2, "0");
  [current + 1, current - 1].forEach((n) => {
    const pre = group[(n + group.length) % group.length].querySelector("img");
    new Image().src = pre.currentSrc || pre.src;
  });
}

function openLightbox(fig) {
  group = [...fig.closest("[data-gallery]").querySelectorAll(".tile")];
  lastFocus = document.activeElement;
  show(group.indexOf(fig));
  lb.showModal();
  document.body.classList.add("no-scroll");
}

function closeLightbox() {
  lb.close();
}

lb.addEventListener("close", () => {
  document.body.classList.remove("no-scroll");
  if (lastFocus) lastFocus.focus();
});

document.querySelectorAll(".tile-open").forEach((btn) => {
  btn.addEventListener("click", () => openLightbox(btn.closest(".tile")));
});

lb.querySelector(".lb-close").addEventListener("click", closeLightbox);
lb.querySelector(".lb-prev").addEventListener("click", () => show(current - 1));
lb.querySelector(".lb-next").addEventListener("click", () => show(current + 1));
lb.querySelector(".lb-info").addEventListener("click", () => lb.classList.toggle("hide-info"));
lbStage.addEventListener("click", (e) => {
  if (e.target === lbStage) closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if (!lb.open) return;
  if (e.key === "ArrowRight") show(current + 1);
  if (e.key === "ArrowLeft") show(current - 1);
  if (e.key.toLowerCase() === "i") lb.classList.toggle("hide-info");
});

let startX = null;
lbStage.addEventListener("pointerdown", (e) => { startX = e.clientX; });
lbStage.addEventListener("pointerup", (e) => {
  if (startX === null) return;
  const dx = e.clientX - startX;
  startX = null;
  if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
});

/* ---------- Contact form ---------- */
const form = document.getElementById("contact-form");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const output = document.getElementById("form-message");
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (name === "") {
    output.textContent = "Please write your name.";
  } else if (!emailOk) {
    output.textContent = "Please write a valid e-mail address.";
  } else if (message.length < 10) {
    output.textContent = "Please write a message (at least 10 characters).";
  } else {
    output.textContent = "Thank you, " + name + "! Your e-mail app will open now.";
    window.location.href =
      "mailto:isabella.finholdt@gmail.com" +
      "?subject=" + encodeURIComponent("Contact from website - " + name) +
      "&body=" + encodeURIComponent(message + "\n\nFrom: " + email);
  }
});
