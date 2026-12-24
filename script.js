"use strict";
document.documentElement.classList.add("js");
const products = [
  {
    id: "saris",
    category: "women",
    img: "saris.webp",
    en: "Saris",
    hi: "साड़ियाँ",
    sub: "Traditional elegance",
    subHi: "पारंपरिक सुंदरता",
    desc: "Explore sari styles for festive occasions and everyday wear. Browse fabrics, colours and designs in our Rafiganj store.",
    descHi:
      "त्योहारों और रोज़मर्रा के लिए साड़ियों के स्टाइल देखें। रफीगंज की दुकान में फैब्रिक, रंग और डिज़ाइन चुनें।",
  },
  {
    id: "ethnic",
    category: "women",
    img: "ethnic.webp",
    en: "Women’s Indian wear",
    hi: "महिलाओं के भारतीय पहनावे",
    sub: "Kurtas, suits & ladies’ wear",
    subHi: "कुर्ते, सूट और लेडीज़ वियर",
    desc: "Discover Indian wear, suit styles and ladies’ clothing suited to casual and festive occasions. Ask in-store about the current selection.",
    descHi:
      "रोज़मर्रा और त्योहारों के लिए भारतीय पहनावे, सूट और महिलाओं के कपड़े देखें। उपलब्ध कलेक्शन दुकान में जानें।",
  },
  {
    id: "shirts",
    category: "men",
    img: "shirts.webp",
    en: "Shirts",
    hi: "शर्ट्स",
    sub: "Classic everyday style",
    subHi: "रोज़मर्रा का क्लासिक स्टाइल",
    desc: "Explore casual and classic shirt styles. Visit the store to check fabrics, colours and available sizes.",
    descHi:
      "कैज़ुअल और क्लासिक शर्ट स्टाइल देखें। फैब्रिक, रंग और उपलब्ध साइज़ दुकान में जानें।",
  },
  {
    id: "denim",
    category: "men",
    img: "denim.webp",
    en: "Jeans & trousers",
    hi: "जीन्स और ट्राउज़र",
    sub: "Versatile wardrobe essentials",
    subHi: "हर दिन के लिए पसंदीदा",
    desc: "Browse denim and trousers for everyday dressing. Our in-store selection and fits may vary.",
    descHi:
      "रोज़ के पहनावे के लिए जीन्स और ट्राउज़र देखें। दुकान के डिज़ाइन और फिटिंग अलग हो सकते हैं।",
  },
  {
    id: "tees",
    category: "men",
    img: "tees.webp",
    en: "T-shirts",
    hi: "टी-शर्ट्स",
    sub: "Comfortable casual looks",
    subHi: "आरामदायक कैज़ुअल स्टाइल",
    desc: "Discover T-shirt styles for a relaxed everyday wardrobe. Visit the shop for the latest available designs.",
    descHi:
      "आरामदायक रोज़मर्रा के पहनावे के लिए टी-शर्ट देखें। नए उपलब्ध डिज़ाइन दुकान में जानें।",
  },
  {
    id: "fabrics",
    category: "fabric",
    img: "fabrics.webp",
    en: "Fabrics",
    hi: "फैब्रिक",
    sub: "Colours, textures & patterns",
    subHi: "रंग, बनावट और पैटर्न",
    desc: "Discover fabrics and cloth materials for your preferred styles. Visit in person to feel the textures and see the actual colours.",
    descHi:
      "अपने पसंदीदा स्टाइल के लिए कपड़े और फैब्रिक देखें। वास्तविक रंग और बनावट देखने के लिए दुकान पर आएँ।",
  },
];
let language = "en",
  category = "all",
  currentProduct = null;
try {
  if (localStorage.getItem("gsc-language") === "hi") language = "hi";
} catch {}
const grid = document.querySelector("#collection-grid"),
  search = document.querySelector("#search"),
  dialog = document.querySelector("#details");
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (m) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        m
      ],
  );
function render() {
  const q = search.value.trim().toLowerCase();
  const filtered = products.filter(
    (p) =>
      (category === "all" || p.category === category) &&
      (!q ||
        [p.en, p.hi, p.sub, p.subHi, p.id, p.category, p.desc, p.descHi]
          .join(" ")
          .toLowerCase()
          .includes(q)),
  );
  grid.innerHTML =
    filtered
      .map(
        (p, i) =>
          `<button class="collection-card" data-id="${p.id}" style="animation-delay:${Math.min(i * 55, 300)}ms" aria-label="${esc(language === "en" ? "Explore " + p.en : p.hi + " देखें")}"><div class="card-photo"><img src="assets/${p.img}" alt="${esc(language === "en" ? p.en : p.hi)}" loading="lazy" width="600" height="400"></div><div class="card-info"><div><h3>${esc(language === "en" ? p.en : p.hi)}</h3><p>${esc(language === "en" ? p.sub : p.subHi)}</p></div><span class="card-plus" aria-hidden="true">+</span></div></button>`,
      )
      .join("") ||
    `<p class="empty">${language === "en" ? "No matching collections. Try a different search or filter." : "कोई कलेक्शन नहीं मिला। दूसरा शब्द या फ़िल्टर चुनें।"}</p>`;
}
function updateDetail() {
  if (!currentProduct) return;
  document.querySelector("#detail-title").textContent =
    language === "en" ? currentProduct.en : currentProduct.hi;
  document.querySelector("#detail-desc").textContent =
    language === "en" ? currentProduct.desc : currentProduct.descHi;
  const img = document.querySelector("#detail-img");
  img.src = "assets/" + currentProduct.img;
  img.alt = language === "en" ? currentProduct.en : currentProduct.hi;
}
function applyLanguage() {
  document.documentElement.lang = language;
  document.querySelectorAll("[data-en][data-hi]").forEach((el) => {
    const value = el.dataset[language];
    if (el.tagName === "H1" && language === "en") {
      el.replaceChildren(
        document.createTextNode("Every occasion."),
        document.createElement("br"),
      );
      const em = document.createElement("em");
      em.textContent = "Your own style.";
      el.appendChild(em);
    } else {
      el.textContent = value;
      el.style.whiteSpace = value.includes("\n") ? "pre-line" : "";
    }
  });
  document.querySelector("#lang").textContent =
    language === "en" ? "हिन्दी" : "English";
  document
    .querySelector("#lang")
    .setAttribute(
      "aria-label",
      language === "en" ? "Switch to Hindi" : "Switch to English",
    );
  search.placeholder =
    language === "en" ? "Search collections" : "कलेक्शन खोजें";
  search.setAttribute("aria-label", search.placeholder);
  render();
  updateDetail();
  updateHours();
}
function updateHours() {
  const fmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });
  const [h, m] = fmt.format(new Date()).split(":").map(Number);
  const open = h * 60 + m >= 420 && h * 60 + m < 1200;
  const el = document.querySelector("#opening");
  el.classList.toggle("closed", !open);
  el.textContent =
    language === "en"
      ? open
        ? "Open now (listed hours)"
        : "Closed now (listed hours)"
      : open
        ? "अभी खुला है (दिए गए समय के अनुसार)"
        : "अभी बंद है (दिए गए समय के अनुसार)";
}
document.querySelector("#lang").addEventListener("click", () => {
  language = language === "en" ? "hi" : "en";
  try {
    localStorage.setItem("gsc-language", language);
  } catch {}
  applyLanguage();
});
document.querySelectorAll(".filter").forEach((btn) =>
  btn.addEventListener("click", () => {
    category = btn.dataset.filter;
    document.querySelectorAll(".filter").forEach((b) => {
      const selected = b === btn;
      b.classList.toggle("selected", selected);
      b.setAttribute("aria-pressed", String(selected));
    });
    render();
  }),
);
search.addEventListener("input", render);
document.querySelector(".search-trigger").addEventListener("click", () => {
  document.querySelector("#collection").scrollIntoView({ behavior: "smooth" });
  search.focus({ preventScroll: true });
});
grid.addEventListener("click", (e) => {
  const card = e.target.closest("button[data-id]");
  if (!card) return;
  currentProduct = products.find((p) => p.id === card.dataset.id);
  updateDetail();
  dialog.showModal();
});
document
  .querySelector(".dialog-close")
  .addEventListener("click", () => dialog.close());
document
  .querySelector("#modal-visit")
  .addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (e) => {
  if (e.target === dialog) dialog.close();
});
const nav = document.querySelector(".nav"),
  menu = document.querySelector(".menu-toggle");
menu.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(isOpen));
  menu.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});
nav.addEventListener("click", (e) => {
  if (e.target.matches("a")) {
    nav.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
    menu.setAttribute("aria-label", "Open menu");
  }
});
document.querySelector("#year").textContent = new Date().getFullYear();
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          revealObserver.unobserve(e.target);
        }
      }),
    { threshold: 0.09 },
  );
  document
    .querySelectorAll(".reveal")
    .forEach((e) => revealObserver.observe(e));
  const linkObserver = new IntersectionObserver(
    (entries) => {
      for (const e of entries)
        if (e.isIntersecting) {
          document
            .querySelectorAll(".nav-link")
            .forEach((a) =>
              a.classList.toggle(
                "active",
                a.getAttribute("href") === "#" + e.target.id,
              ),
            );
        }
    },
    { rootMargin: "-20% 0px -55% 0px" },
  );
  ["home", "collection", "story", "visit"].forEach((id) =>
    linkObserver.observe(document.getElementById(id)),
  );
} else
  document
    .querySelectorAll(".reveal")
    .forEach((e) => e.classList.add("visible"));
applyLanguage();
setInterval(updateHours, 60000);
if (matchMedia("(prefers-reduced-motion: reduce)").matches)
  document.querySelector("#fabric-motion").src = "assets/fabric-static.webp";
