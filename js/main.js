// THE CAPITAL APPAREL - Part 3 Full JS (Refactored)

const products = [
  { id: 1, name: "ACE OF JACARANDA TEE", cat: "mens", price: 450, img: "images/ace-jacaranda-tee.jpeg", tag: "NEW" },
  { id: 2, name: "BOSS TEE MENS", cat: "mens", price: 480, img: "images/boss-tee-mens.jpeg", tag: "BESTSELLER" },
  { id: 3, name: "BOSS TEE WOMENS", cat: "womens", price: 480, img: "images/boss-tee-womens.jpeg", tag: "NEW" },
  { id: 4, name: "CAPITAL SIGNATURE HOODIE FRONT", cat: "hoodies", price: 950, img: "images/hoodie-front.jpeg", tag: "BESTSELLER" },
  { id: 5, name: "MINI LOGO TEE", cat: "unisex", price: 400, img: "images/mini-logo-tee.jpeg", tag: "LIMITED" },
  { id: 6, name: "JACARANDA CREWNECK", cat: "hoodies", price: 750, img: "images/jacaranda-crewneck.jpeg", tag: "LIMITED" }
];

let currentCategory = "all";
let currentSort = "default";
let leafletMap = null;

function getFilteredAndSortedProducts() {
  const searchEl = document.getElementById("searchInput");
  const query = searchEl ? searchEl.value.trim().toLowerCase() : "";

  let list = products.filter((p) => {
    const matchesCat = currentCategory === "all" || p.cat === currentCategory;
    const matchesSearch = !query || p.name.toLowerCase().includes(query) || p.cat.toLowerCase().includes(query);
    return matchesCat && matchesSearch;
  });

  if (currentSort === "low") list.sort((a, b) => a.price - b.price);
  if (currentSort === "high") list.sort((a, b) => b.price - a.price);
  if (currentSort === "name") list.sort((a, b) => a.name.localeCompare(b.name));

  return list;
}

function renderProducts() {
  const grid = document.getElementById("gallery-grid");
  if (!grid) return;

  const list = getFilteredAndSortedProducts();
  const countEl = document.getElementById("productCount");
  if (countEl) {
    countEl.textContent = `Showing ${list.length} of ${products.length} products`;
  }

  if (!list.length) {
    grid.innerHTML = `<p class="no-results">No products found matching your filter or search.</p>`;
    return;
  }

  grid.innerHTML = list
    .map(
      (p) => `
      <article class="gallery-item" data-cat="${p.cat}">
        <img
          src="${p.img}"
          alt="${p.name} - Streetwear in Pretoria by The Capital Apparel"
          class="responsive-img lightbox-trigger"
          loading="lazy"
          data-full="${p.img}"
          data-title="${p.name}"
          data-price="R ${p.price}.00"
        >
        <div class="product-info">
          <h3>${p.name}</h3>
          <p class="price">R ${p.price}.00</p>
          <span class="tag">${p.tag}</span>
          <button type="button" class="btn-enquire" data-product="${p.name}" data-price="R ${p.price}.00">Enquire</button>
        </div>
      </article>`
    )
    .join("");

  attachLightbox();
  observeScrollFade();
}

function loadProducts(list) {
  if (Array.isArray(list)) {
    const grid = document.getElementById("gallery-grid");
    if (!grid) return;
    grid.innerHTML = list
      .map(
        (p) => `
        <article class="gallery-item" data-cat="${p.cat}">
          <img src="${p.img}" alt="${p.name} - Streetwear in Pretoria" class="responsive-img lightbox-trigger" loading="lazy" data-full="${p.img}">
          <div class="product-info">
            <h3>${p.name}</h3>
            <p class="price">R ${p.price}.00</p>
            <span class="tag">${p.tag}</span>
            <button type="button" class="btn-enquire" data-product="${p.name}" data-price="R ${p.price}.00">Enquire</button>
          </div>
        </article>`
      )
      .join("");
    attachLightbox();
    observeScrollFade();
    return;
  }
  renderProducts();
}

function filterProducts(cat) {
  currentCategory = cat || "all";
  renderProducts();
}

function searchProducts() {
  renderProducts();
}

function sortProducts(v) {
  currentSort = v || "default";
  renderProducts();
}

function attachLightbox() {
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbCaption = document.getElementById("lightbox-caption");
  if (!lb || !lbImg) return;

  document.querySelectorAll(".lightbox-trigger").forEach((img) => {
    img.addEventListener("click", () => {
      lbImg.src = img.dataset.full || img.src;
      lbImg.alt = img.alt;
      if (lbCaption) {
        const title = img.dataset.title || img.alt;
        const price = img.dataset.price ? ` — ${img.dataset.price}` : "";
        lbCaption.textContent = `${title}${price}`;
      }
      lb.style.display = "flex";
      lb.setAttribute("aria-hidden", "false");
    });
  });
}

function closeLightbox() {
  const lb = document.getElementById("lightbox");
  if (!lb) return;
  lb.style.display = "none";
  lb.setAttribute("aria-hidden", "true");
}

function openModal(prod, price) {
  const modal = document.getElementById("productModal");
  if (!modal) return;
  modal.style.display = "flex";
  modal.setAttribute("aria-hidden", "false");
  const prodInput = document.getElementById("enquiryProduct");
  const priceEl = document.getElementById("modalPrice");
  if (prodInput) prodInput.value = prod || "";
  if (priceEl) priceEl.textContent = price || "";
}

function closeModal() {
  const modal = document.getElementById("productModal");
  if (!modal) return;
  modal.style.display = "none";
  modal.setAttribute("aria-hidden", "true");
}

function openTab(evt, name) {
  document.querySelectorAll(".tab-content").forEach((t) => {
    t.style.display = "none";
    t.classList.remove("active");
  });
  document.querySelectorAll(".tab-btn").forEach((b) => {
    b.classList.remove("active");
    b.setAttribute("aria-selected", "false");
  });

  const target = document.getElementById(name);
  if (target) {
    target.style.display = "block";
    target.classList.add("active");
  }
  if (evt && evt.currentTarget) {
    evt.currentTarget.classList.add("active");
    evt.currentTarget.setAttribute("aria-selected", "true");
  }
  if (leafletMap) {
    setTimeout(() => leafletMap.invalidateSize(), 100);
  }
}

function observeScrollFade() {
  if (!("IntersectionObserver" in window)) return;
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("fade-in");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll(".gallery-item, section").forEach((el) => obs.observe(el));
}

function initMap() {
  const mapEl = document.getElementById("map");
  if (!mapEl || typeof L === "undefined") return;
  if (leafletMap) {
    leafletMap.invalidateSize();
    return;
  }
  leafletMap = L.map("map").setView([-25.7479, 28.2293], 14);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors"
  }).addTo(mapEl);
  L.marker([-25.7479, 28.2293])
    .addTo(leafletMap)
    .bindPopup("<strong>THE CAPITAL APPAREL</strong><br>619 Stanza Bopape Street, Arcadia, Pretoria, 0083")
    .openPopup();
}

function setFieldState(el, isValid) {
  if (!el) return;
  el.classList.toggle("error", !isValid);
  el.setAttribute("aria-invalid", String(!isValid));
}

function validateEnquiryForm(e) {
  if (e) e.preventDefault();
  const name = document.getElementById("eName");
  const email = document.getElementById("eEmail");
  const phone = document.getElementById("ePhone");
  const prod = document.getElementById("enquiryProduct");
  const msg = document.getElementById("eMessage");
  const box = document.getElementById("enquiryErrors");

  if (!name || !email || !phone || !msg) return false;

  const errs = [];
  const nameOk = /^[A-Za-z\s]{2,}$/.test(name.value.trim());
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
  const phoneOk = /^0[0-9]{9}$/.test(phone.value.replace(/\s+/g, ""));
  const msgOk = msg.value.trim().length >= 10;

  setFieldState(name, nameOk);
  setFieldState(email, emailOk);
  setFieldState(phone, phoneOk);
  setFieldState(msg, msgOk);

  if (!nameOk) errs.push("Please enter a valid name (at least 2 letters).");
  if (!emailOk) errs.push("Please enter a valid email address.");
  if (!phoneOk) errs.push("Please enter a 10-digit South African number starting with 0.");
  if (!msgOk) errs.push("Please enter an enquiry message of at least 10 characters.");

  if (errs.length) {
    if (box) {
      box.innerHTML = errs.map((x) => `<p>• ${x}</p>`).join("");
      box.style.display = "block";
    }
    return false;
  }

  if (box) box.style.display = "none";
  const productName = prod && prod.value ? prod.value : "General Streetwear Item";
  const sel = products.find((p) => p.name.toLowerCase() === productName.toLowerCase());
  const priceText = sel ? `R${sel.price}.00` : "Confirmed on reply";
  const resp = `Thank you, ${name.value.trim()}! Enquiry logged for ${productName} (${priceText}). Status: In Stock in Pretoria; delivery takes 2–3 business days in Gauteng.`;

  submitFormAJAX("enquiry", { name: name.value.trim(), response: resp });
  return false;
}

function validateContactForm(e) {
  if (e) e.preventDefault();
  const name = document.getElementById("cName");
  const email = document.getElementById("cEmail");
  const type = document.getElementById("cType");
  const msg = document.getElementById("cMessage");
  const box = document.getElementById("contactErrors");

  if (!name || !email || !type || !msg) return false;

  const errs = [];
  const nameOk = /^[A-Za-z\s]{2,}$/.test(name.value.trim());
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
  const typeOk = Boolean(type.value);
  const msgOk = msg.value.trim().length >= 20;

  setFieldState(name, nameOk);
  setFieldState(email, emailOk);
  setFieldState(type, typeOk);
  setFieldState(msg, msgOk);

  if (!nameOk) errs.push("Please enter your full name (at least 2 letters).");
  if (!emailOk) errs.push("Please enter a valid email address.");
  if (!typeOk) errs.push("Please select an enquiry or message type.");
  if (!msgOk) errs.push("Please enter a detailed message of at least 20 characters.");

  if (errs.length) {
    if (box) {
      box.innerHTML = errs.map((x) => `<p>• ${x}</p>`).join("");
      box.style.display = "block";
    }
    return false;
  }

  if (box) box.style.display = "none";
  submitFormAJAX("contact", {
    name: name.value.trim(),
    email: email.value.trim(),
    type: type.value
  });
  return false;
}

function submitFormAJAX(type, data) {
  const statusEl = document.getElementById(`${type}Status`);
  const formEl = document.getElementById(`${type}Form`);
  if (!statusEl) return;

  statusEl.innerHTML = `<p class="loading-msg">Sending your ${type} to info@thecapitalapparel.co.za...</p>`;
  statusEl.style.display = "block";

  setTimeout(() => {
    const detail =
      type === "enquiry"
        ? data.response
        : `Thank you, ${data.name}. Your ${data.type} message has been prepared for info@thecapitalapparel.co.za and we will reply shortly.`;

    statusEl.innerHTML = `
      <div class="success-box" role="status" aria-live="polite">
        <h3>Message Received</h3>
        <p>${detail}</p>
      </div>`;

    if (formEl) {
      formEl.reset();
      formEl.querySelectorAll(".error").forEach((el) => {
        el.classList.remove("error");
        el.removeAttribute("aria-invalid");
      });
    }
  }, 800);
}

document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  initMap();

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const menuToggle = document.querySelector(".hamburger, .menu-toggle, [data-menu-toggle]");
  const navLinks = document.querySelector(".nav-links, nav ul");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
      const expanded = navLinks.classList.contains("active");
      menuToggle.setAttribute("aria-expanded", String(expanded));
    });
  }

  const backToTop = document.getElementById("backToTop") || document.querySelector(".back-to-top");
  if (backToTop) {
    window.addEventListener("scroll", () => {
      backToTop.style.display = window.scrollY > 300 ? "block" : "none";
    });
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  document.addEventListener("click", (e) => {
    const enquireBtn = e.target.closest(".btn-enquire");
    if (enquireBtn) {
      openModal(enquireBtn.dataset.product, enquireBtn.dataset.price);
    }

    if (e.target.classList.contains("accordion-header")) {
      const panel = e.target.nextElementSibling;
      const isOpen = panel && panel.style.display === "block";
      document.querySelectorAll(".accordion-content").forEach((item) => {
        item.style.display = "none";
      });
      if (panel && !isOpen) {
        panel.style.display = "block";
      }
    }

    if (e.target.id === "lightbox") closeLightbox();
    if (e.target.id === "productModal") closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLightbox();
      closeModal();
    }
  });

  const enquiryForm = document.getElementById("enquiryForm");
  if (enquiryForm) enquiryForm.addEventListener("submit", validateEnquiryForm);

  const contactForm = document.getElementById("contactForm");
  if (contactForm) contactForm.addEventListener("submit", validateContactForm);
});
