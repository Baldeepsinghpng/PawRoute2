/**
 * PAWROUTE — Main Client-Side Application Logic
 * Mobile-First Operations Platform for Independent Pet Groomers in India
 * Multi-Page Support: Home, Pet Profiles CRM, Saved Shortlist, Services, Booking Simulator, About & Contact
 */

document.addEventListener("DOMContentLoaded", () => {
  // Validate configurations
  const config = (typeof window !== "undefined" && window.PAWROUTE_CONFIG)
    ? window.PAWROUTE_CONFIG
    : (typeof PAWROUTE_CONFIG !== "undefined" ? PAWROUTE_CONFIG : null);

  const pets = (typeof window !== "undefined" && window.PAWROUTE_PETS)
    ? window.PAWROUTE_PETS
    : (typeof PAWROUTE_PETS !== "undefined" 
        ? PAWROUTE_PETS 
        : (config && config.pets ? config.pets : []));

  if (!config) {
    console.error("PawRoute configuration not found. Please ensure data/services.js is loaded.");
    return;
  }

  const { salon, services, faqs } = config;
  const currency = salon.currency || "₹";

  // 1. Shared Global Components
  initTopAnnouncement();
  initMobileNavigation();
  initActiveNavLink();
  initFavouritesGlobal();
  initSalonDetails(salon);
  initGlobalKeyboardShortcuts();

  // 2. Page-Specific Initializers
  // A. Home Page Hero & Spotlights
  if (document.getElementById("featured-hero-card")) {
    initHeroShowcase(pets);
  }
  if (document.getElementById("home-spotlight-grid")) {
    initHomeSpotlight(pets, currency);
  }
  if (document.getElementById("home-services-grid")) {
    initHomeServices(services, currency);
  }

  // B. Adopt / Pet Profiles Catalog Page (adopt.html)
  if (document.getElementById("pets-grid")) {
    initPets(pets, currency);
  }

  // C. Favourites / Shortlist Page (favourites.html)
  if (document.getElementById("favourites-grid")) {
    initFavouritesPage(pets, currency);
  }

  // D. Services Page (services.html)
  if (document.getElementById("services-grid")) {
    initServices(services, currency);
  }

  // E. Booking Dispatch Page (booking.html)
  if (document.getElementById("demo-booking-form")) {
    initBookingForm(services, currency);
  }

  // F. About & FAQ Page (about.html)
  if (document.getElementById("faq-accordion")) {
    initFaqAccordion(faqs);
  }

  // G. Contact Page (contact.html)
  if (document.getElementById("demo-contact-form")) {
    initContactForm();
  }

  // 3. Modals
  if (document.getElementById("pet-detail-modal")) {
    initPetDetailModal(pets, currency);
  }

  // 4. Comparison System
  initPetComparisonModal(pets, currency);
});

/* =====================================================================
   Top Announcement Bar Dismissal
   ===================================================================== */
function initTopAnnouncement() {
  const dismissBtn = document.getElementById("demo-top-dismiss");
  const topBar = document.getElementById("demo-top-bar");
  if (dismissBtn && topBar) {
    dismissBtn.addEventListener("click", () => {
      topBar.style.display = "none";
      try {
        sessionStorage.setItem("pawroute_demo_banner_dismissed", "true");
      } catch (e) {}
    });

    try {
      if (sessionStorage.getItem("pawroute_demo_banner_dismissed") === "true") {
        topBar.style.display = "none";
      }
    } catch (e) {}
  }
}

/* =====================================================================
   Keyboard Shortcuts (e.g. '/' to focus catalog search)
   ===================================================================== */
function initGlobalKeyboardShortcuts() {
  document.addEventListener("keydown", (e) => {
    // Press '/' when not typing in an input
    if (e.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) {
      const searchInput = document.getElementById("pet-search-input");
      if (searchInput) {
        e.preventDefault();
        searchInput.focus();
        searchInput.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  });
}

/* =====================================================================
   Active Nav Link Detection
   ===================================================================== */
function initActiveNavLink() {
  const currentPath = window.location.pathname.split("/").pop() || "index.html";
  const navLinks = document.querySelectorAll(".nav-links a");

  navLinks.forEach(link => {
    const href = link.getAttribute("href");
    if (!href) return;
    const targetFile = href.split("#")[0].split("?")[0] || "index.html";

    if (
      (currentPath === "" && (targetFile === "index.html" || targetFile === "")) ||
      (currentPath === targetFile && !href.startsWith("#"))
    ) {
      link.classList.add("active");
    } else if (!href.startsWith("#")) {
      link.classList.remove("active");
    }
  });
}

/* =====================================================================
   Toast Notification System
   ===================================================================== */
function showToast(message, type = "info") {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    container.className = "toast-container";
    container.setAttribute("aria-live", "polite");
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.setAttribute("role", "status");
  toast.innerHTML = `<span>${message}</span>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("toast-hiding");
    setTimeout(() => {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 300);
  }, 3200);
}

/* =====================================================================
   Accessible Focus Trap Utility
   ===================================================================== */
let lastActiveElementBeforeModal = null;

function trapFocusInModal(modalElement) {
  lastActiveElementBeforeModal = document.activeElement;
  const focusableSelectors = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
  const focusables = modalElement.querySelectorAll(focusableSelectors);
  if (focusables.length === 0) return () => {};

  const firstFocusable = focusables[0];
  const lastFocusable = focusables[focusables.length - 1];

  firstFocusable.focus();

  function handleKeyDown(e) {
    if (e.key === "Tab") {
      if (e.shiftKey) {
        if (document.activeElement === firstFocusable) {
          e.preventDefault();
          lastFocusable.focus();
        }
      } else {
        if (document.activeElement === lastFocusable) {
          e.preventDefault();
          firstFocusable.focus();
        }
      }
    }
  }

  modalElement.addEventListener("keydown", handleKeyDown);

  return function removeTrap() {
    modalElement.removeEventListener("keydown", handleKeyDown);
    if (lastActiveElementBeforeModal && typeof lastActiveElementBeforeModal.focus === "function") {
      lastActiveElementBeforeModal.focus();
    }
  };
}

/* =====================================================================
   Favourites / Shortlist Management System (localStorage)
   ===================================================================== */
const FAV_STORAGE_KEY = "pawroute_favourites_v1";

function getFavourites() {
  try {
    const raw = localStorage.getItem(FAV_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.warn("Could not access localStorage for favourites:", err);
    return [];
  }
}

function saveFavourites(favList) {
  try {
    localStorage.setItem(FAV_STORAGE_KEY, JSON.stringify(favList));
  } catch (err) {
    console.warn("Could not write to localStorage:", err);
  }
  updateFavouritesUI();
}

function isFavourite(petId) {
  const favs = getFavourites();
  return favs.includes(petId);
}

function toggleFavourite(petId, petName = "Pet") {
  const favs = getFavourites();
  const index = favs.indexOf(petId);
  let nowFav = false;

  if (index > -1) {
    favs.splice(index, 1);
    nowFav = false;
    showToast(`Removed <strong>${escapeHtml(petName)}</strong> from saved shortlist`, "info");
  } else {
    favs.push(petId);
    nowFav = true;
    showToast(`Saved <strong>${escapeHtml(petName)}</strong> to VIP shortlist!`, "success");
  }

  saveFavourites(favs);
  return nowFav;
}

function updateFavouritesUI() {
  const favs = getFavourites();
  const count = favs.length;

  // Header Nav Count Badge
  const navBadge = document.getElementById("nav-fav-count");
  if (navBadge) {
    navBadge.textContent = count;
    navBadge.classList.add("bounce");
    setTimeout(() => navBadge.classList.remove("bounce"), 300);
  }

  // Filter Tab Count (on adopt.html)
  const tabCount = document.getElementById("count-fav");
  if (tabCount) tabCount.textContent = count;

  // Update star/heart buttons across cards
  document.querySelectorAll(".card-fav-btn, .hero-fav-btn, .modal-fav-btn").forEach(btn => {
    const petId = btn.getAttribute("data-pet-id");
    if (!petId) return;

    const active = favs.includes(petId);
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
    const icon = btn.querySelector(".heart-icon");
    if (icon) {
      icon.innerHTML = active 
        ? `<svg class="svg-icon" viewBox="0 0 24 24"><path fill="#E26D5C" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`
        : `<svg class="svg-icon" viewBox="0 0 24 24"><path fill="currentColor" d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55l-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z"/></svg>`;
    }
  });

  // Re-render if on dedicated favourites page or active favourites tab
  if (window._renderFavouritesPage) window._renderFavouritesPage();
  const activeTab = document.querySelector(".species-tab.active");
  if (activeTab && activeTab.getAttribute("data-species") === "favourites") {
    if (window._renderPetsList) window._renderPetsList();
  }

  // Update comparison tray visibility
  updateComparisonTray(favs);
}

function initFavouritesGlobal() {
  updateFavouritesUI();

  const navFavBtn = document.getElementById("nav-fav-btn");
  if (navFavBtn && !window.location.pathname.endsWith("favourites.html")) {
    navFavBtn.addEventListener("click", () => {
      window.location.href = "favourites.html";
    });
  }
}

/* =====================================================================
   Pet Comparison Drawer & Side-by-Side Modal
   ===================================================================== */
function updateComparisonTray(favs) {
  let tray = document.getElementById("comparison-tray");
  if (favs.length >= 2) {
    if (!tray) {
      tray = document.createElement("div");
      tray.id = "comparison-tray";
      tray.className = "comparison-tray";
      tray.innerHTML = `
        <span class="comparison-tray-text">Compare <strong id="compare-tray-count">${favs.length}</strong> saved pet records</span>
        <button type="button" class="btn-open-compare" id="btn-trigger-compare">Side-by-Side Care Comparison →</button>
      `;
      document.body.appendChild(tray);

      tray.querySelector("#btn-trigger-compare").addEventListener("click", () => {
        if (window.openComparisonModal) window.openComparisonModal();
      });
    } else {
      tray.style.display = "flex";
      const countEl = tray.querySelector("#compare-tray-count");
      if (countEl) countEl.textContent = favs.length;
    }
  } else if (tray) {
    tray.style.display = "none";
  }
}

function initPetComparisonModal(pets, currency) {
  let overlay = document.getElementById("compare-modal-overlay");
  if (!overlay) {
    overlay = document.createElement("div");
    overlay.id = "compare-modal-overlay";
    overlay.className = "compare-modal-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "Side-by-side Pet Care Comparison");
    overlay.innerHTML = `
      <div class="compare-modal-card">
        <button type="button" class="modal-close-btn" id="btn-close-compare" aria-label="Close comparison">✕</button>
        <span class="modal-demo-badge">Client Record Evaluation</span>
        <h3 class="modal-header-title">Side-by-Side Care Comparison</h3>
        <p class="modal-header-desc">Compare handling needs, temperament quirks, and grooming requirements for your saved clients.</p>
        <div class="compare-grid" id="compare-grid-content"></div>
      </div>
    `;
    document.body.appendChild(overlay);

    overlay.querySelector("#btn-close-compare").addEventListener("click", () => {
      overlay.classList.remove("active");
      document.body.style.overflow = "";
    });

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) {
        overlay.classList.remove("active");
        document.body.style.overflow = "";
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && overlay.classList.contains("active")) {
        overlay.classList.remove("active");
        document.body.style.overflow = "";
      }
    });
  }

  window.openComparisonModal = function() {
    const favs = getFavourites();
    const favPets = pets.filter(p => favs.includes(p.id)).slice(0, 3);
    const content = document.getElementById("compare-grid-content");
    if (!content) return;

    if (favPets.length === 0) {
      showToast("Save at least 2 pet profiles to view side-by-side comparison", "info");
      return;
    }

    content.innerHTML = favPets.map(pet => `
      <div class="compare-col">
        <img src="${escapeHtml(pet.image)}" alt="${escapeHtml(pet.name)}" class="compare-img">
        <h4 style="font-size: 1.3rem; font-weight: 800; color: var(--color-primary);">${escapeHtml(pet.name)}</h4>
        <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 16px;">${escapeHtml(pet.breed)} • ${escapeHtml(pet.age)}</p>
        
        <div class="compare-metric-row"><span class="compare-metric-label">Locality:</span><span class="compare-metric-val">${escapeHtml(pet.location)}</span></div>
        <div class="compare-metric-row"><span class="compare-metric-label">Weight/Size:</span><span class="compare-metric-val">${escapeHtml(pet.size)}</span></div>
        <div class="compare-metric-row"><span class="compare-metric-label">Energy Level:</span><span class="compare-metric-val">${escapeHtml(pet.compatibility.energy)}</span></div>
        <div class="compare-metric-row"><span class="compare-metric-label">With Kids:</span><span class="compare-metric-val">${escapeHtml(pet.compatibility.kids)}</span></div>
        <div class="compare-metric-row"><span class="compare-metric-label">With Dogs:</span><span class="compare-metric-val">${escapeHtml(pet.compatibility.dogs)}</span></div>
        <div class="compare-metric-row"><span class="compare-metric-label">With Cats:</span><span class="compare-metric-val">${escapeHtml(pet.compatibility.cats)}</span></div>
        <div class="compare-metric-row"><span class="compare-metric-label">Health Card:</span><span class="compare-metric-val">Owner-Reported</span></div>
        <div class="compare-metric-row"><span class="compare-metric-label">Sample Rate:</span><span class="compare-metric-val" style="color: var(--color-accent); font-size: 1.1rem;">${currency}${pet.adoptionFee}</span></div>

        <button type="button" class="btn-primary" style="width: 100%; margin-top: 16px; justify-content: center; padding: 10px;" onclick="window.openPetDetailModal('${pet.id}'); document.getElementById('compare-modal-overlay').classList.remove('active');">
          Inspect Profile →
        </button>
      </div>
    `).join("");

    overlay.classList.add("active");
    document.body.style.overflow = "hidden";
    trapFocusInModal(overlay);
  };
}

/* =====================================================================
   Home Page Spotlights & Hero Showcase
   ===================================================================== */
function initHeroShowcase(pets) {
  if (!pets || pets.length === 0) return;
  const featured = pets.find(p => p.featured) || pets[0];
  if (!featured) return;

  const heroImg = document.getElementById("hero-pet-img");
  const heroStatus = document.getElementById("hero-pet-status");
  const heroFavBtn = document.getElementById("hero-pet-fav-btn");
  const heroName = document.getElementById("hero-pet-name");
  const heroSub = document.getElementById("hero-pet-sub");
  const heroSnippet = document.getElementById("hero-pet-snippet");
  const heroTags = document.getElementById("hero-pet-tags");
  const heroMeetBtn = document.getElementById("hero-meet-btn");

  if (heroImg) {
    heroImg.src = featured.image;
    heroImg.alt = `${featured.name} - ${featured.breed}`;
  }
  if (heroStatus) heroStatus.textContent = "📋 Sample Profile";
  if (heroName) heroName.textContent = featured.name;
  if (heroSub) heroSub.textContent = `${featured.breed} • ${featured.age} • ${featured.gender}`;
  if (heroSnippet) heroSnippet.textContent = `"${featured.summary}"`;

  if (heroTags) {
    heroTags.innerHTML = featured.tags
      .slice(0, 3)
      .map(t => `<span class="pill-tag">${escapeHtml(t)}</span>`)
      .join("");
  }

  if (heroFavBtn) {
    heroFavBtn.setAttribute("data-pet-id", featured.id);
    const isFav = isFavourite(featured.id);
    heroFavBtn.classList.toggle("active", isFav);
    heroFavBtn.setAttribute("aria-pressed", isFav ? "true" : "false");

    heroFavBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleFavourite(featured.id, featured.name);
    });
  }

  if (heroMeetBtn) {
    heroMeetBtn.setAttribute("data-pet-id", featured.id);
    heroMeetBtn.textContent = `View Care Notes →`;
    heroMeetBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (window.openPetDetailModal) openPetDetailModal(featured.id);
    });
  }

  const heroCard = document.getElementById("featured-hero-card");
  if (heroCard) {
    heroCard.style.cursor = "pointer";
    heroCard.addEventListener("click", (e) => {
      if (e.target.closest("#hero-pet-fav-btn")) return;
      if (window.openPetDetailModal) openPetDetailModal(featured.id);
    });
  }
}

function initHomeSpotlight(pets, currency) {
  const container = document.getElementById("home-spotlight-grid");
  if (!container || !pets) return;

  container.innerHTML = "";
  const spotlightPets = pets.slice(0, 3);
  const favs = getFavourites();

  spotlightPets.forEach(pet => {
    const isFav = favs.includes(pet.id);
    const card = createPetCardElement(pet, isFav, currency);
    container.appendChild(card);
  });
}

function initHomeServices(services, currency) {
  const container = document.getElementById("home-services-grid");
  if (!container || !services) return;

  container.innerHTML = "";
  const topServices = services.slice(0, 3);

  topServices.forEach(service => {
    const card = document.createElement("div");
    card.className = "service-card";
    if (service.badge === "Most Popular") card.classList.add("highlighted");

    const includesHtml = service.included.slice(0, 3)
      .map(item => `<li>${escapeHtml(item)}</li>`)
      .join("");

    card.innerHTML = `
      ${service.badge ? `<span class="service-badge">${escapeHtml(service.badge)}</span>` : ""}
      <div class="service-card-top">
        <span class="service-category-tag">${service.category.toUpperCase()}</span>
        <h3 class="service-title">${escapeHtml(service.name)}</h3>
        <div class="service-duration"><span>⏱️ ${escapeHtml(service.duration)}</span></div>
        <p class="service-description">${escapeHtml(service.shortDescription)}</p>
        <ul class="service-includes">${includesHtml}</ul>
      </div>
      <div class="service-card-bottom">
        <div class="service-price">
          ${currency}${service.price}
          <small>Standard session</small>
        </div>
        <a href="booking.html?service=${service.id}" class="service-select-btn">
          Select for Dispatch →
        </a>
      </div>
    `;
    container.appendChild(card);
  });
}

/* =====================================================================
   Pet Card DOM Builder (Shared Component)
   ===================================================================== */
function createPetCardElement(pet, isFav, currency, onRemove = null) {
  const card = document.createElement("article");
  card.className = "pet-card";
  card.setAttribute("data-pet-id", pet.id);
  card.setAttribute("tabindex", "0");
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `View care notes for ${pet.name}, a ${pet.age} ${pet.breed}`);

  const tagsHtml = pet.tags.slice(0, 3)
    .map(t => `<span class="pet-tag-chip">${escapeHtml(t)}</span>`)
    .join("");

  card.innerHTML = `
    <div class="pet-card-image-wrap">
      <img 
        src="${escapeHtml(pet.image)}" 
        alt="${escapeHtml(pet.name)} - ${escapeHtml(pet.breed)}" 
        class="pet-card-img" 
        loading="lazy"
        onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=800&q=80';"
      >
      <span class="pet-badge-overlay">${escapeHtml(pet.badge || (pet.species === "dog" ? "Dog" : pet.species === "cat" ? "Cat" : "Pet"))}</span>
      <button 
        type="button" 
        class="card-fav-btn ${isFav ? "active" : ""}" 
        data-pet-id="${pet.id}" 
        aria-label="${isFav ? "Remove" : "Save"} ${escapeHtml(pet.name)} ${isFav ? "from" : "to"} VIP shortlist"
        aria-pressed="${isFav ? "true" : "false"}"
      >
        <span class="heart-icon">
          ${isFav 
            ? `<svg class="svg-icon" viewBox="0 0 24 24"><path fill="#E26D5C" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`
            : `<svg class="svg-icon" viewBox="0 0 24 24"><path fill="currentColor" d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55l-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z"/></svg>`}
        </span>
      </button>
    </div>

    <div class="pet-card-body">
      <div class="pet-card-header">
        <h3 class="pet-title">${escapeHtml(pet.name)}</h3>
        <span class="pet-age-pill">${escapeHtml(pet.age)}</span>
      </div>

      <p class="pet-breed">${escapeHtml(pet.breed)}</p>
      <div class="pet-location-line">📍 ${escapeHtml(pet.location)}</div>

      <div class="pet-tags-container">
        ${tagsHtml}
      </div>

      <div class="pet-stats-row">
        <span>${pet.gender.includes("Female") ? "♀" : "♂"} ${escapeHtml(pet.gender)}</span>
        <span>⚖️ ${escapeHtml(pet.size)}</span>
        <span>📋 Owner Card</span>
      </div>

      <div class="pet-card-footer">
        <div class="pet-fee-wrap">
          <span class="pet-fee-amount">${currency}${pet.adoptionFee}</span>
          <small>Sample Rate</small>
        </div>
        <button type="button" class="btn-card-action" data-pet-id="${pet.id}">
          Inspect Profile →
        </button>
      </div>
    </div>
  `;

  // Favorite button handler
  const favBtn = card.querySelector(".card-fav-btn");
  favBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleFavourite(pet.id, pet.name);
    if (onRemove) onRemove();
  });

  // Card click & keyboard handler -> Opens Detail Modal
  card.addEventListener("click", (e) => {
    if (e.target.closest(".card-fav-btn")) return;
    if (window.openPetDetailModal) openPetDetailModal(pet.id);
  });

  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      if (e.target.closest(".card-fav-btn")) return;
      e.preventDefault();
      if (window.openPetDetailModal) openPetDetailModal(pet.id);
    }
  });

  const actionBtn = card.querySelector(".btn-card-action");
  actionBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (window.openPetDetailModal) openPetDetailModal(pet.id);
  });

  return card;
}

/* =====================================================================
   Adopt / Pet Profiles Catalog Page (adopt.html)
   ===================================================================== */
function initPets(pets, currency) {
  const container = document.getElementById("pets-grid");
  const searchInput = document.getElementById("pet-search-input");
  const searchClearBtn = document.getElementById("pet-search-clear");
  const sortSelect = document.getElementById("pet-sort-select");
  const speciesTabs = document.querySelectorAll(".species-tab");
  const ageSelect = document.getElementById("filter-age");
  const sizeSelect = document.getElementById("filter-size");
  const resetBtn = document.getElementById("btn-reset-filters");
  const resultsCounter = document.getElementById("live-results-count");

  if (!container) return;

  // Read initial query params from URL
  const urlParams = new URLSearchParams(window.location.search);
  const state = {
    search: urlParams.get("search") || "",
    species: urlParams.get("species") || "all",
    age: urlParams.get("age") || "all",
    size: urlParams.get("size") || "all",
    sort: urlParams.get("sort") || "recommended"
  };

  // Sync inputs with URL params
  if (state.search && searchInput) {
    searchInput.value = state.search;
    if (searchClearBtn) searchClearBtn.style.display = "flex";
  }
  if (state.age && ageSelect) ageSelect.value = state.age;
  if (state.size && sizeSelect) sizeSelect.value = state.size;
  if (state.sort && sortSelect) sortSelect.value = state.sort;

  speciesTabs.forEach(tab => {
    const isTab = tab.getAttribute("data-species") === state.species;
    tab.classList.toggle("active", isTab);
    tab.setAttribute("aria-selected", isTab ? "true" : "false");
  });

  function updateUrlParams() {
    const params = new URLSearchParams();
    if (state.search) params.set("search", state.search);
    if (state.species !== "all") params.set("species", state.species);
    if (state.age !== "all") params.set("age", state.age);
    if (state.size !== "all") params.set("size", state.size);
    if (state.sort !== "recommended") params.set("sort", state.sort);

    const newUrl = window.location.pathname + (params.toString() ? `?${params.toString()}` : "");
    window.history.replaceState({}, "", newUrl);
  }

  function updateTabCounts() {
    const countAll = document.getElementById("count-all");
    const countDog = document.getElementById("count-dog");
    const countCat = document.getElementById("count-cat");
    const countOther = document.getElementById("count-other");

    if (countAll) countAll.textContent = pets.length;
    if (countDog) countDog.textContent = pets.filter(p => p.species === "dog").length;
    if (countCat) countCat.textContent = pets.filter(p => p.species === "cat").length;
    if (countOther) countOther.textContent = pets.filter(p => p.species === "other").length;
  }
  updateTabCounts();

  function renderPets() {
    container.innerHTML = "";
    const favs = getFavourites();

    let filtered = pets.filter(pet => {
      if (state.species === "favourites") {
        if (!favs.includes(pet.id)) return false;
      } else if (state.species !== "all") {
        if (pet.species !== state.species) return false;
      }

      if (state.age !== "all" && pet.ageGroup !== state.age) return false;
      if (state.size !== "all" && pet.sizeGroup !== state.size) return false;

      if (state.search.trim() !== "") {
        const query = state.search.toLowerCase().trim();
        const matchesName = pet.name.toLowerCase().includes(query);
        const matchesBreed = pet.breed.toLowerCase().includes(query);
        const matchesLocation = pet.location.toLowerCase().includes(query);
        const matchesSummary = pet.summary.toLowerCase().includes(query);
        const matchesTags = pet.tags.some(t => t.toLowerCase().includes(query));
        if (!matchesName && !matchesBreed && !matchesLocation && !matchesSummary && !matchesTags) {
          return false;
        }
      }
      return true;
    });

    // Sorting
    filtered.sort((a, b) => {
      if (state.sort === "name") return a.name.localeCompare(b.name);
      if (state.sort === "youngest") {
        const getAgeOrder = (pet) => {
          if (pet.ageGroup === "puppy-kitten") return 1;
          if (pet.ageGroup === "young") return 2;
          if (pet.ageGroup === "adult") return 3;
          return 4;
        };
        return getAgeOrder(a) - getAgeOrder(b);
      }
      if (state.sort === "fee") return a.adoptionFee - b.adoptionFee;
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      return 0;
    });

    if (resultsCounter) {
      resultsCounter.innerHTML = `Showing <strong>${filtered.length}</strong> client pet profile${filtered.length === 1 ? "" : "s"}`;
    }

    const hasActiveFilters = state.search !== "" || state.species !== "all" || state.age !== "all" || state.size !== "all";
    if (resetBtn) resetBtn.style.display = hasActiveFilters ? "inline-block" : "none";

    updateUrlParams();

    if (filtered.length === 0) {
      const isFavView = state.species === "favourites";
      container.innerHTML = `
        <div class="no-pets-found">
          <span class="no-pets-icon">${isFavView ? "⭐" : "🔍"}</span>
          <h3 class="no-pets-title">${isFavView ? "No Saved VIP Profiles Yet" : "No Pet Profiles Found"}</h3>
          <p class="no-pets-desc">
            ${isFavView 
              ? "You haven't bookmarked any client records yet. Click the star icon on any pet card to add them to your high-priority shortlist!" 
              : "We couldn't find any client profiles matching your specific search or filter criteria. Try widening your filters."}
          </p>
          <button type="button" class="btn-clear-filters" id="btn-empty-clear">
            ${isFavView ? "Browse All Client Profiles" : "Clear All Filters"}
          </button>
        </div>
      `;
      const emptyClearBtn = document.getElementById("btn-empty-clear");
      if (emptyClearBtn) emptyClearBtn.addEventListener("click", resetAllFilters);
      return;
    }

    filtered.forEach(pet => {
      const isFav = favs.includes(pet.id);
      const card = createPetCardElement(pet, isFav, currency);
      container.appendChild(card);
    });
  }

  window._renderPetsList = renderPets;

  let searchTimeout = null;
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      clearTimeout(searchTimeout);
      state.search = searchInput.value;
      if (searchClearBtn) searchClearBtn.style.display = state.search ? "flex" : "none";
      searchTimeout = setTimeout(renderPets, 180);
    });

    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        searchInput.value = "";
        state.search = "";
        if (searchClearBtn) searchClearBtn.style.display = "none";
        renderPets();
      }
    });
  }

  if (searchClearBtn) {
    searchClearBtn.addEventListener("click", () => {
      searchInput.value = "";
      state.search = "";
      searchClearBtn.style.display = "none";
      searchInput.focus();
      renderPets();
    });
  }

  speciesTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      speciesTabs.forEach(t => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      state.species = tab.getAttribute("data-species");
      renderPets();
    });
  });

  if (ageSelect) ageSelect.addEventListener("change", () => { state.age = ageSelect.value; renderPets(); });
  if (sizeSelect) sizeSelect.addEventListener("change", () => { state.size = sizeSelect.value; renderPets(); });
  if (sortSelect) sortSelect.addEventListener("change", () => { state.sort = sortSelect.value; renderPets(); });

  function resetAllFilters() {
    state.search = "";
    state.species = "all";
    state.age = "all";
    state.size = "all";
    state.sort = "recommended";

    if (searchInput) {
      searchInput.value = "";
      if (searchClearBtn) searchClearBtn.style.display = "none";
    }
    if (ageSelect) ageSelect.value = "all";
    if (sizeSelect) sizeSelect.value = "all";
    if (sortSelect) sortSelect.value = "recommended";

    speciesTabs.forEach(tab => {
      const isAll = tab.getAttribute("data-species") === "all";
      tab.classList.toggle("active", isAll);
      tab.setAttribute("aria-selected", isAll ? "true" : "false");
    });

    renderPets();
  }

  if (resetBtn) resetBtn.addEventListener("click", resetAllFilters);

  renderPets();
}

/* =====================================================================
   Favourites Page (favourites.html)
   ===================================================================== */
function initFavouritesPage(pets, currency) {
  const container = document.getElementById("favourites-grid");
  const countMsg = document.getElementById("fav-summary-count");
  const clearBtn = document.getElementById("btn-clear-all-favs");

  if (!container) return;

  function renderFavourites() {
    const favs = getFavourites();
    const favPets = pets.filter(p => favs.includes(p.id));

    if (countMsg) {
      countMsg.innerHTML = `You have <strong>${favPets.length}</strong> bookmarked client profile${favPets.length === 1 ? "" : "s"}`;
    }

    if (clearBtn) {
      clearBtn.style.display = favPets.length > 0 ? "inline-block" : "none";
    }

    container.innerHTML = "";

    if (favPets.length === 0) {
      container.innerHTML = `
        <div class="no-pets-found">
          <span class="no-pets-icon">⭐</span>
          <h3 class="no-pets-title">Your Shortlist is Empty</h3>
          <p class="no-pets-desc">
            You haven't bookmarked any client records yet. Browse our pet directory across the Tricity and tap the star icon to save your top choices here for easy side-by-side comparison!
          </p>
          <a href="adopt.html" class="btn-primary" style="display: inline-flex; margin-top: 10px;">
            <span>Browse Pet Profiles CRM</span>
          </a>
        </div>
      `;
      return;
    }

    favPets.forEach(pet => {
      const card = createPetCardElement(pet, true, currency, () => {
        renderFavourites();
      });
      container.appendChild(card);
    });
  }

  window._renderFavouritesPage = renderFavourites;

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      if (confirm("Are you sure you want to clear your saved client shortlist?")) {
        saveFavourites([]);
        renderFavourites();
        showToast("Cleared all bookmarked client profiles", "info");
      }
    });
  }

  renderFavourites();
}

/* =====================================================================
   Grooming Services Page (services.html)
   ===================================================================== */
function initServices(services, currency) {
  const container = document.getElementById("services-grid");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const autoshipToggle = document.getElementById("autoship-pricing-toggle");

  if (!container) return;

  let isAutoshipActive = false;
  let activeCategory = "all";

  function render() {
    container.innerHTML = "";

    const filtered = activeCategory === "all"
      ? services
      : services.filter(s => s.category === activeCategory);

    if (filtered.length === 0) {
      container.innerHTML = `<p class="no-services-msg">No grooming services found in this category.</p>`;
      return;
    }

    filtered.forEach(service => {
      const card = document.createElement("div");
      card.className = "service-card";
      if (service.badge === "Most Popular") card.classList.add("highlighted");

      const includesHtml = service.included
        .map(item => `<li>${escapeHtml(item)}</li>`)
        .join("");

      const displayPrice = isAutoshipActive && service.autoshipPrice
        ? service.autoshipPrice
        : service.price;

      card.innerHTML = `
        ${service.badge ? `<span class="service-badge">${escapeHtml(service.badge)}</span>` : ""}
        <div class="service-card-top">
          <span class="service-category-tag">${service.category.toUpperCase()}</span>
          <h3 class="service-title">${escapeHtml(service.name)}</h3>
          <div class="service-duration"><span>⏱️ ${escapeHtml(service.duration)}</span></div>
          <p class="service-description">${escapeHtml(service.shortDescription)}</p>
          <ul class="service-includes">${includesHtml}</ul>
        </div>
        <div class="service-card-bottom">
          <div class="service-price">
            ${currency}${displayPrice}
            <small>${isAutoshipActive ? "Recurring Schedule (15% Savings)" : "Standard session"}</small>
          </div>
          <a href="booking.html?service=${service.id}${isAutoshipActive ? "&autoship=true" : ""}" class="service-select-btn">
            Select for Dispatch →
          </a>
        </div>
      `;
      container.appendChild(card);
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.getAttribute("data-category");
      render();
    });
  });

  if (autoshipToggle) {
    autoshipToggle.addEventListener("change", () => {
      isAutoshipActive = autoshipToggle.checked;
      render();
      showToast(
        isAutoshipActive 
          ? "📅 Recurring Care plan active: 15% discount applied across packages!" 
          : "Switched to standard single-visit rates",
        "info"
      );
    });
  }

  render();
}

/* =====================================================================
   Booking Form Page (booking.html)
   ===================================================================== */
function initBookingForm(services, currency) {
  const serviceSelect = document.getElementById("booking-service");
  const bookingForm = document.getElementById("demo-booking-form");
  const modalOverlay = document.getElementById("demo-modal");
  const closeModalBtn = document.getElementById("btn-close-modal");
  const dateInput = document.getElementById("booking-date");
  const dogRadio = document.querySelector('input[name="pet-species"][value="Dog"]');
  const catRadio = document.querySelector('input[name="pet-species"][value="Cat"]');
  const autoshipCheckbox = document.getElementById("booking-recurring");

  if (dateInput) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.min = today;
  }

  // Populate services dropdown
  if (serviceSelect) {
    serviceSelect.innerHTML = `<option value="">-- Choose a Grooming Package --</option>`;
    services.forEach(s => {
      const option = document.createElement("option");
      option.value = s.id;
      option.setAttribute("data-category", s.category);
      option.textContent = `${s.name} (${currency}${s.price} - ${s.duration})`;
      serviceSelect.appendChild(option);
    });

    // Check URL params
    const urlParams = new URLSearchParams(window.location.search);
    const preselected = urlParams.get("service");
    const preAutoship = urlParams.get("autoship") === "true";
    const prePet = urlParams.get("pet");

    if (prePet && document.getElementById("pet-name")) {
      document.getElementById("pet-name").value = prePet;
    }

    if (preselected && services.some(s => s.id === preselected)) {
      serviceSelect.value = preselected;
      const matched = services.find(s => s.id === preselected);
      // Auto-switch species radio to match service category
      if (matched && matched.category === "cats" && catRadio) {
        catRadio.checked = true;
      } else if (matched && matched.category === "dogs" && dogRadio) {
        dogRadio.checked = true;
      }
    }

    if (preAutoship && autoshipCheckbox) {
      autoshipCheckbox.checked = true;
    }

    // When service changes manually, align species radio
    serviceSelect.addEventListener("change", () => {
      const selectedId = serviceSelect.value;
      const matched = services.find(s => s.id === selectedId);
      if (matched && matched.category === "cats" && catRadio) {
        catRadio.checked = true;
      } else if (matched && matched.category === "dogs" && dogRadio) {
        dogRadio.checked = true;
      }
    });
  }

  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const modelRadio = document.querySelector('input[name="operating-model"]:checked');
      const operatingModel = modelRadio ? modelRadio.value : "Home-Visit";
      const petName = document.getElementById("pet-name")?.value || "N/A";
      const petSpeciesEl = document.querySelector('input[name="pet-species"]:checked');
      const petSpecies = petSpeciesEl ? petSpeciesEl.value : "Dog";
      const petBreed = document.getElementById("pet-breed")?.value || "Standard Breed";
      const selectedServiceId = serviceSelect?.value;
      const selectedService = services.find(s => s.id === selectedServiceId);
      const preferredDate = dateInput?.value || "Flexible";
      const preferredTime = document.getElementById("booking-time")?.value || "Morning Window";
      const ownerName = document.getElementById("owner-name")?.value || "Client";
      const ownerPhone = document.getElementById("owner-phone")?.value || "N/A";
      const locality = document.getElementById("booking-locality")?.value || "Chandigarh Tricity";
      const isRecurring = autoshipCheckbox ? autoshipCheckbox.checked : false;

      const demoRefNumber = "PAW-TRICITY-" + Math.floor(1000 + Math.random() * 9000);

      const refEl = document.getElementById("receipt-ref");
      const modelEl = document.getElementById("receipt-model");
      const petEl = document.getElementById("receipt-pet");
      const serviceEl = document.getElementById("receipt-service");
      const datetimeEl = document.getElementById("receipt-datetime");
      const ownerEl = document.getElementById("receipt-owner");
      const totalEl = document.getElementById("receipt-total");

      if (refEl) refEl.textContent = demoRefNumber;
      if (modelEl) modelEl.textContent = operatingModel === "Home-Visit" ? "🏠 Home-Visit (Portable Kit)" : "🚐 Van-Based Mobile Salon";
      if (petEl) petEl.textContent = `${petName} (${petSpecies}, ${petBreed})`;
      if (serviceEl) {
        serviceEl.textContent = selectedService 
          ? `${selectedService.name} ${isRecurring ? "(Recurring Care Plan)" : ""}` 
          : "Custom Wellness Consultation";
      }
      if (datetimeEl) datetimeEl.textContent = `${preferredDate} (${preferredTime})`;
      if (ownerEl) ownerEl.textContent = `${ownerName} • ${locality} (${ownerPhone})`;
      
      const priceToUse = selectedService 
        ? (isRecurring && selectedService.autoshipPrice ? selectedService.autoshipPrice : selectedService.price)
        : 0;

      if (totalEl) {
        totalEl.textContent = selectedService 
          ? `${currency}${priceToUse}${isRecurring ? " (15% Savings Applied)" : ""}` 
          : "Custom Estimate";
      }

      if (modalOverlay) {
        modalOverlay.classList.add("active");
        trapFocusInModal(modalOverlay);
      }
      showToast("Prototype dispatch preview generated (simulation mode — no live appointment scheduled).", "info");
      bookingForm.reset();
    });
  }

  if (closeModalBtn && modalOverlay) {
    closeModalBtn.addEventListener("click", () => modalOverlay.classList.remove("active"));
    modalOverlay.addEventListener("click", (e) => {
      if (e.target === modalOverlay) modalOverlay.classList.remove("active");
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modalOverlay.classList.contains("active")) {
        modalOverlay.classList.remove("active");
      }
    });
  }
}

/* =====================================================================
   Contact Page Form (contact.html)
   ===================================================================== */
function initContactForm() {
  const form = document.getElementById("demo-contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contact-name")?.value || "Partner";
    showToast(`Prototype Demo Mode: Form inputs validated for ${escapeHtml(name)}. No message was transmitted. To reach the founders directly, please email contact@pawroute.in.`, "info");
    form.reset();
  });
}

/* =====================================================================
   FAQ Accordion (about.html)
   ===================================================================== */
function initFaqAccordion(faqs) {
  const faqContainer = document.getElementById("faq-accordion");
  if (!faqContainer || !faqs) return;

  faqContainer.innerHTML = "";
  faqs.forEach((item, index) => {
    const faqItem = document.createElement("div");
    faqItem.className = "faq-item";
    if (index === 0) faqItem.classList.add("active");

    const answerId = `faq-ans-${index}`;
    faqItem.innerHTML = `
      <button type="button" class="faq-question" aria-expanded="${index === 0}" aria-controls="${answerId}">
        <span>${escapeHtml(item.question)}</span>
        <span class="faq-toggle-icon" aria-hidden="true">+</span>
      </button>
      <div class="faq-answer" id="${answerId}" role="region">
        <p>${escapeHtml(item.answer)}</p>
      </div>
    `;

    const btn = faqItem.querySelector(".faq-question");
    btn.addEventListener("click", () => {
      const isActive = faqItem.classList.contains("active");
      document.querySelectorAll(".faq-item").forEach(el => {
        el.classList.remove("active");
        el.querySelector(".faq-question")?.setAttribute("aria-expanded", "false");
      });
      if (!isActive) {
        faqItem.classList.add("active");
        btn.setAttribute("aria-expanded", "true");
      }
    });

    faqContainer.appendChild(faqItem);
  });
}

/* =====================================================================
   Pet Detail Modal View
   ===================================================================== */
function initPetDetailModal(pets, currency) {
  const modalOverlay = document.getElementById("pet-detail-modal");
  const closeBtn = document.getElementById("btn-close-pet-modal");

  if (!modalOverlay) return;

  let releaseTrap = null;

  function closeModal() {
    modalOverlay.classList.remove("active");
    document.body.style.overflow = "";
    if (releaseTrap) releaseTrap();
  }

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  modalOverlay.addEventListener("click", (e) => { if (e.target === modalOverlay) closeModal(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalOverlay.classList.contains("active")) closeModal();
  });

  window.openPetDetailModal = function(petId) {
    const pet = pets.find(p => p.id === petId);
    if (!pet) return;

    const contentBox = document.getElementById("pet-modal-content");
    if (!contentBox) return;

    const isFav = isFavourite(pet.id);
    const galleryImages = pet.gallery && pet.gallery.length > 0 ? pet.gallery : [pet.image];

    const thumbsHtml = galleryImages.map((imgUrl, i) => `
      <button type="button" class="modal-thumb-btn ${i === 0 ? "active" : ""}" data-img-src="${escapeHtml(imgUrl)}" aria-label="View photo ${i + 1}">
        <img src="${escapeHtml(imgUrl)}" alt="${escapeHtml(pet.name)} thumbnail ${i + 1}">
      </button>
    `).join("");

    contentBox.innerHTML = `
      <div class="pet-modal-grid">
        <div class="modal-left-col">
          <div class="modal-gallery-hero">
            <img src="${escapeHtml(pet.image)}" alt="${escapeHtml(pet.name)}" class="modal-hero-img" id="modal-active-img">
            <span class="modal-badge-status">${escapeHtml(pet.status || "Active Profile")}</span>
          </div>

          ${galleryImages.length > 1 ? `<div class="modal-gallery-thumbs">${thumbsHtml}</div>` : ""}

          <div class="modal-quick-facts">
            <h4>Owner-Reported Care & Immunization (Sample Data)</h4>
            <ul class="facts-list">
              <li class="fact-item">
                <span>Species / Breed</span>
                <strong>${escapeHtml(pet.breed)}</strong>
              </li>
              <li class="fact-item">
                <span>Age & Weight</span>
                <strong>${escapeHtml(pet.age)} (${escapeHtml(pet.size)})</strong>
              </li>
              <li class="fact-item">
                <span>Gender</span>
                <strong>${escapeHtml(pet.gender)}</strong>
              </li>
              <li class="fact-item">
                <span>Core Vaccinations</span>
                <strong>${pet.health.vaccinated ? "Rabies & DHPPiL (Current)" : "Due for Booster"}</strong>
              </li>
              <li class="fact-item">
                <span>Spayed / Neutered</span>
                <strong>${pet.health.spayedNeutered ? "Yes" : "No"}</strong>
              </li>
              <li class="fact-item">
                <span>Health Card</span>
                <strong>Owner-Reported (Unverified)</strong>
              </li>
            </ul>
            <p style="margin-top: 12px; font-size: 0.8rem; color: var(--text-muted); line-height: 1.4;">
              ⚠️ <em>Sample Record Note: Health and immunization details are owner-reported information. PawRoute is an operational software platform and does not provide clinical veterinary certification.</em>
            </p>
          </div>
        </div>

        <div class="modal-right-col">
          <div class="modal-pet-head">
            <div>
              <h2 class="modal-pet-name" id="pet-modal-title">${escapeHtml(pet.name)}</h2>
              <p class="modal-pet-subtitle">${escapeHtml(pet.breed)} • ${escapeHtml(pet.age)}</p>
            </div>

            <div class="modal-head-actions">
              <button 
                type="button" 
                class="modal-fav-btn ${isFav ? "active" : ""}" 
                data-pet-id="${pet.id}" 
                aria-label="${isFav ? "Remove" : "Save"} ${escapeHtml(pet.name)} ${isFav ? "from" : "to"} VIP shortlist"
                title="Toggle bookmark"
              >
                <span class="heart-icon">
                  ${isFav 
                    ? `<svg class="svg-icon" viewBox="0 0 24 24"><path fill="#E26D5C" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`
                    : `<svg class="svg-icon" viewBox="0 0 24 24"><path fill="currentColor" d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55l-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z"/></svg>`}
                </span>
              </button>
              <button 
                type="button" 
                class="modal-share-btn" 
                id="btn-share-pet" 
                aria-label="Share ${escapeHtml(pet.name)}'s profile"
                title="Copy share link"
              >
                🔗
              </button>
            </div>
          </div>

          <div class="modal-location-tag">
            📍 Locality: <strong>${escapeHtml(pet.location)}</strong>
          </div>

          <div class="modal-story-box">
            <h4>About & Care Notes</h4>
            <p>${escapeHtml(pet.story)}</p>
          </div>

          <div class="modal-compatibility-box">
            <h4>Temperament & Handling Insights</h4>
            <div class="compat-grid">
              <div class="compat-item">
                👶 Kids: <strong>${escapeHtml(pet.compatibility.kids)}</strong>
              </div>
              <div class="compat-item">
                🐕 Dogs: <strong>${escapeHtml(pet.compatibility.dogs)}</strong>
              </div>
              <div class="compat-item">
                🐈 Cats: <strong>${escapeHtml(pet.compatibility.cats)}</strong>
              </div>
              <div class="compat-item">
                ⚡ Energy: <strong>${escapeHtml(pet.compatibility.energy)}</strong>
              </div>
            </div>
          </div>

          <div class="modal-fee-bar">
            <div>
              <strong>${currency}${pet.adoptionFee}</strong>
              <small>Illustrative sample session rate (configurable by groomer)</small>
            </div>
          </div>

          <div class="modal-actions-row">
            <a href="booking.html?service=dog-full-groom&pet=${encodeURIComponent(pet.name)}" class="btn-adopt-modal" style="text-align: center; text-decoration: none;">
              Schedule Grooming for ${escapeHtml(pet.name)} →
            </a>
          </div>
        </div>
      </div>
    `;

    contentBox.querySelectorAll(".modal-thumb-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        contentBox.querySelectorAll(".modal-thumb-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        const newSrc = btn.getAttribute("data-img-src");
        const activeImg = document.getElementById("modal-active-img");
        if (activeImg && newSrc) activeImg.src = newSrc;
      });
    });

    const modalFavBtn = contentBox.querySelector(".modal-fav-btn");
    if (modalFavBtn) {
      modalFavBtn.addEventListener("click", () => {
        toggleFavourite(pet.id, pet.name);
      });
    }

    const shareBtn = contentBox.querySelector("#btn-share-pet");
    if (shareBtn) {
      shareBtn.addEventListener("click", () => {
        const url = window.location.origin + window.location.pathname;
        if (navigator.clipboard) {
          navigator.clipboard.writeText(url).then(() => {
            showToast("Profile link copied to clipboard!", "success");
          }).catch(() => {
            showToast("PawRoute profile ready to share!", "info");
          });
        } else {
          showToast("PawRoute profile ready to share!", "info");
        }
      });
    }

    modalOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
    releaseTrap = trapFocusInModal(modalOverlay);
  };
}

/* =====================================================================
   Salon Details Dynamic Injection
   ===================================================================== */
function initSalonDetails(salon) {
  const addressEls = document.querySelectorAll(".js-salon-address");
  addressEls.forEach(el => el.textContent = salon.address);

  const phoneEls = document.querySelectorAll(".js-salon-phone");
  phoneEls.forEach(el => {
    el.textContent = salon.phone;
    if (el.tagName === "A") el.href = `tel:${salon.phone.replace(/[^0-9+]/g, '')}`;
  });

  const emailEls = document.querySelectorAll(".js-salon-email");
  emailEls.forEach(el => {
    el.textContent = salon.email;
    if (el.tagName === "A") el.href = `mailto:${salon.email.replace(/[\[\]]/g, '')}`;
  });

  const hoursEls = document.querySelectorAll(".js-salon-hours");
  hoursEls.forEach(el => el.textContent = salon.openingHours);

  const regEls = document.querySelectorAll(".js-salon-reg");
  regEls.forEach(el => el.textContent = salon.registrationNumber);
}

/* =====================================================================
   Mobile Navigation Toggle
   ===================================================================== */
function initMobileNavigation() {
  const toggleBtn = document.getElementById("mobile-menu-btn");
  const navLinks = document.getElementById("nav-links");

  if (!toggleBtn || !navLinks) return;

  toggleBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    const isOpen = navLinks.classList.contains("open");
    toggleBtn.setAttribute("aria-expanded", isOpen);
    toggleBtn.innerHTML = isOpen ? "✕" : "☰";
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      toggleBtn.innerHTML = "☰";
      toggleBtn.setAttribute("aria-expanded", "false");
    });
  });

  // Close on outside click
  document.addEventListener("click", (e) => {
    if (navLinks.classList.contains("open") && !navLinks.contains(e.target) && !toggleBtn.contains(e.target)) {
      navLinks.classList.remove("open");
      toggleBtn.innerHTML = "☰";
      toggleBtn.setAttribute("aria-expanded", "false");
    }
  });
}

/* =====================================================================
   HTML Escaping Helper
   ===================================================================== */
function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
