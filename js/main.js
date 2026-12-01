const links = [...document.querySelectorAll(".nav-pills a")];
const sections = links
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const setActive = (id) => {
  links.forEach((link) => {
    link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
  });
};

const observer = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (visible) setActive(visible.target.id);
  },
  { rootMargin: "-30% 0px -45% 0px", threshold: [0.15, 0.4, 0.7] }
);

sections.forEach((section) => observer.observe(section));

const menu = document.querySelector(".menu-btn");
const pills = document.querySelector(".nav-pills");

menu.addEventListener("click", () => {
  const open = pills.classList.toggle("is-open");
  menu.setAttribute("aria-expanded", String(open));
});

links.forEach((link) => {
  link.addEventListener("click", () => {
    pills.classList.remove("is-open");
    menu.setAttribute("aria-expanded", "false");
  });
});

const save = document.querySelector(".save-btn");
save.addEventListener("click", () => {
  const pressed = save.getAttribute("aria-pressed") === "true";
  save.setAttribute("aria-pressed", String(!pressed));
  save.setAttribute("aria-label", pressed ? "Save this page" : "Saved");
});

document.querySelector(".apply-btn").addEventListener("click", () => {
  document.querySelector("#contact").scrollIntoView({ behavior: "smooth" });
});

const form = document.querySelector(".contact-form");
const note = document.querySelector(".form-note");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  note.textContent = `Thank you, ${data.get("name").trim()}. Your message is ready for the Future Skills team.`;
  form.reset();
});

const lightbox = document.querySelector(".lightbox");
const lightboxImg = lightbox.querySelector("img");

document.querySelectorAll(".shot").forEach((shot) => {
  shot.addEventListener("click", () => {
    lightboxImg.src = shot.dataset.full;
    lightboxImg.alt = shot.dataset.caption;
    lightbox.classList.add("is-open");
  });
});

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox || event.target.closest(".lightbox-close")) {
    lightbox.classList.remove("is-open");
    lightboxImg.src = "";
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") lightbox.classList.remove("is-open");
});
