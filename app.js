const STORAGE_KEY = "eventsphere_frontend_v2";
const AUTO_DEMO_STORAGE_KEY = "eventsphere_auto_demo_removed_v1";
const AI_MIN_WORDS = 25;

const defaultEvents = [
  {
    id: 1,
    title: "Neon Dev Summit",
    category: "Tech",
    city: "Bengaluru",
    date: "May 29, 2026",
    time: "10:00 AM",
    venue: "Bengaluru Convention Hub",
    status: "Published",
    registrations: 1284,
    rating: 4.9,
    image: "linear-gradient(160deg, rgba(124,58,237,.88), rgba(240,93,123,.68)), url('https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80')",
    description: "A full-day summit for builders exploring AI, product engineering, founder stories, and live project demos.",
    speakers: ["Nisha Rao", "Kabir Anand", "Maya Sen"],
    agenda: ["Opening keynote", "AI product workshop", "Founder fireside chat", "Networking lounge"],
    tickets: [
      { name: "Free", price: 0, capacity: 120, sold: 92 },
      { name: "Early Bird", price: 299, capacity: 180, sold: 154, expires: "May 24, 2026" },
      { name: "General", price: 499, capacity: 950, sold: 820 },
      { name: "VIP", price: 1499, capacity: 320, sold: 310 }
    ]
  },
  {
    id: 2,
    title: "Design Systems Night",
    category: "Design",
    city: "Mumbai",
    date: "Jun 02, 2026",
    time: "6:30 PM",
    venue: "Studio 14, Bandra",
    status: "Published",
    registrations: 310,
    rating: 4.7,
    image: "linear-gradient(160deg, rgba(76,29,149,.84), rgba(49,208,170,.62)), url('https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=80')",
    description: "An evening of practical talks on scalable UI systems, tokens, component quality, and product craft.",
    speakers: ["Aria Kapoor", "Dev Malhotra"],
    agenda: ["Design tokens lab", "Component critique", "Portfolio reviews"],
    tickets: [
      { name: "Free", price: 0, capacity: 160, sold: 120 },
      { name: "Early Bird", price: 149, capacity: 90, sold: 70, expires: "May 28, 2026" },
      { name: "General", price: 299, capacity: 180, sold: 160 },
      { name: "VIP", price: 999, capacity: 50, sold: 30 }
    ]
  },
  {
    id: 3,
    title: "Indie Founder Jam",
    category: "Business",
    city: "Pune",
    date: "Jun 08, 2026",
    time: "11:00 AM",
    venue: "Orbit Cowork",
    status: "Published",
    registrations: 520,
    rating: 4.8,
    image: "linear-gradient(160deg, rgba(23,19,33,.82), rgba(255,184,77,.68)), url('https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=900&q=80')",
    description: "Meet solo founders, ship small experiments, and learn how early teams validate ideas without huge budgets.",
    speakers: ["Rohan Shah", "Anika Pillai"],
    agenda: ["Idea clinic", "Landing page teardown", "Founder speed networking"],
    tickets: [
      { name: "Free", price: 0, capacity: 80, sold: 60 },
      { name: "Early Bird", price: 399, capacity: 120, sold: 92, expires: "Jun 01, 2026" },
      { name: "General", price: 599, capacity: 430, sold: 390 },
      { name: "VIP", price: 1599, capacity: 80, sold: 70 }
    ]
  },
  {
    id: 4,
    title: "Campus AI Workshop",
    category: "Tech",
    city: "Lucknow",
    date: "Jun 14, 2026",
    time: "2:00 PM",
    venue: "Innovation Lab",
    status: "Published",
    registrations: 180,
    rating: 4.6,
    image: "linear-gradient(160deg, rgba(124,58,237,.86), rgba(31,145,122,.7)), url('https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=80')",
    description: "Hands-on beginner session covering prompts, small automations, and AI-assisted project planning.",
    speakers: ["Zoya Khan", "Pranav Mehta"],
    agenda: ["Prompt basics", "Build an AI helper", "Demo circle"],
    tickets: [
      { name: "Free", price: 0, capacity: 220, sold: 150 },
      { name: "Early Bird", price: 99, capacity: 100, sold: 76, expires: "Jun 10, 2026" },
      { name: "General", price: 199, capacity: 80, sold: 28 },
      { name: "VIP", price: 699, capacity: 20, sold: 2 }
    ]
  },
  {
    id: 5,
    title: "Creator Expo Weekend",
    category: "Design",
    city: "Delhi",
    date: "Jun 21, 2026",
    time: "12:00 PM",
    venue: "Pragati Arena",
    status: "Published",
    registrations: 940,
    rating: 4.5,
    image: "linear-gradient(160deg, rgba(240,93,123,.78), rgba(124,58,237,.78)), url('https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=900&q=80')",
    description: "A weekend expo for designers, editors, streamers, and creators to showcase work and meet collaborators.",
    speakers: ["Ira Bedi", "Tanish Gupta", "Sia Menon"],
    agenda: ["Creator booths", "Brand collab panel", "Live portfolio stage"],
    tickets: [
      { name: "Free", price: 0, capacity: 250, sold: 210 },
      { name: "Early Bird", price: 449, capacity: 220, sold: 180, expires: "Jun 12, 2026" },
      { name: "General", price: 699, capacity: 650, sold: 600 },
      { name: "VIP", price: 2199, capacity: 160, sold: 130 }
    ]
  },
  {
    id: 6,
    title: "Hack & Hire Mixer",
    category: "Tech",
    city: "Hyderabad",
    date: "Jun 28, 2026",
    time: "5:00 PM",
    venue: "T-Hub Lounge",
    status: "Published",
    registrations: 650,
    rating: 4.9,
    image: "linear-gradient(160deg, rgba(23,19,33,.8), rgba(49,208,170,.66)), url('https://images.unsplash.com/photo-1559223607-a43c990c692c?auto=format&fit=crop&w=900&q=80')",
    description: "A fast networking evening where student developers meet startups hiring interns and junior engineers.",
    speakers: ["Aditi Verma", "Manav Roy"],
    agenda: ["Startup intros", "Lightning portfolio reviews", "Offer room"],
    tickets: [
      { name: "Free", price: 0, capacity: 500, sold: 420 },
      { name: "Early Bird", price: 249, capacity: 120, sold: 88, expires: "Jun 18, 2026" },
      { name: "General", price: 399, capacity: 260, sold: 190 },
      { name: "VIP", price: 1299, capacity: 70, sold: 40 }
    ]
  }
];

const defaultReviews = [
  { id: "REV-1", eventId: 1, name: "Aarav", rating: 5, text: "The check-in flow was ridiculously smooth." },
  { id: "REV-2", eventId: 2, name: "Sana", rating: 5, text: "Loved the practical design teardown." },
  { id: "REV-3", eventId: 6, name: "Riya", rating: 5, text: "Great networking without the usual chaos." }
];

const state = loadState();

let activeFilter = "all";
let selectedModalEventId = null;
let modalStarRating = 5;
let audioContext = null;

const dom = {
  eventGrid: document.querySelector("#eventGrid"),
  searchInput: document.querySelector("#searchInput"),
  modal: document.querySelector("#eventModal"),
  modalContent: document.querySelector("#modalContent"),
  sidebar: document.querySelector(".sidebar"),
  toastHost: document.querySelector("#toastHost")
};

function loadState() {
  const fallback = {
    events: [],
    tickets: [],
    savedEventIds: [],
    entryLog: [],
    reviews: structuredClone(defaultReviews),
    selectedTicketId: null,
    role: null,
    refundRequests: [],
    soundEnabled: true,
    notifications: []
  };

  try {
    if (!canUseLocalStorage()) return fallback;
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved) return fallback;
    const merged = {
      ...fallback,
      ...saved,
      events: Array.isArray(saved.events) ? saved.events : fallback.events,
      reviews: saved.reviews?.length ? saved.reviews : fallback.reviews
    };
    const autoDemoRemoved = localStorage.getItem(AUTO_DEMO_STORAGE_KEY);
    const looksLikeOldAutoDemo = merged.events.length >= 6 && defaultEvents.every((event) =>
      merged.events.some((savedEvent) => savedEvent.title === event.title)
    );
    if (!autoDemoRemoved && looksLikeOldAutoDemo) {
      merged.events = [];
      merged.tickets = [];
      merged.entryLog = [];
      merged.refundRequests = [];
      merged.selectedTicketId = null;
      localStorage.setItem(AUTO_DEMO_STORAGE_KEY, "true");
    }
    merged.events = merged.events.map(ensureEventShape);
    return merged;
  } catch {
    return fallback;
  }
}

function ensureEventShape(event) {
  const hasEarlyBird = event.tickets?.some((ticket) => ticket.name === "Early Bird");
  const tickets = hasEarlyBird ? event.tickets : [
    ...(event.tickets || [{ name: "Free", price: 0, capacity: 80, sold: 0 }]).slice(0, 1),
    { name: "Early Bird", price: 249, capacity: 100, sold: 0, expires: "Soon" },
    ...(event.tickets || []).slice(1)
  ];
  return {
    speakers: ["Guest speaker"],
    agenda: ["Welcome", "Main session", "Networking"],
    status: "Published",
    ...event,
    tickets
  };
}

function saveState() {
  try {
    if (!canUseLocalStorage()) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    showToast("Storage unavailable", "The browser blocked local saving for this page.");
  }
}

function canUseLocalStorage() {
  try {
    return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
  } catch {
    return false;
  }
}

function init() {
  state.role = null;
  renderAll();
  bindNavigation();
  bindActions();
  bindRoleGate();
  applyRole();
  refreshIcons();

  const hash = window.location.hash.replace("#", "");
  if (hash && document.querySelector(`[data-view="${hash}"]`)) setActiveView(hash);
}

function bindRoleGate() {
  document.querySelectorAll("[data-role-choice]").forEach((button) => {
    button.addEventListener("click", () => {
      state.role = button.dataset.roleChoice;
      saveState();
      applyRole();
      setActiveView(state.role === "organiser" ? "organiser" : "discover");
      showToast("Role selected", `You are now using EventSphere as ${state.role}.`);
    });
  });
}

function applyRole() {
  const roleGate = document.querySelector("#roleGate");
  roleGate.classList.toggle("hidden", Boolean(state.role));
  const role = state.role || "attendee";
  document.querySelector("#roleLabel").textContent = role === "organiser" ? "Organiser" : "Attendee";
  document.querySelectorAll("[data-role-nav]").forEach((link) => {
    link.style.display = link.dataset.roleNav === role ? "" : "none";
  });
}

function renderAll() {
  renderFilterOptions();
  renderHero();
  renderRecommendations();
  renderEvents();
  renderTickets();
  renderDashboard();
  renderCheckin();
  renderSidebarSignal();
  applyRole();
  refreshIcons();
}

function renderFilterOptions() {
  const cityFilter = document.querySelector("#cityFilter");
  if (!cityFilter) return;
  const previous = cityFilter.value || "all";
  const cities = [...new Set(state.events.map((event) => event.city))].sort();
  cityFilter.innerHTML = `<option value="all">All cities</option>${cities.map((city) => `<option value="${escapeHtml(city)}">${escapeHtml(city)}</option>`).join("")}`;
  cityFilter.value = cities.includes(previous) ? previous : "all";
}

function refreshIcons() {
  if (window.lucide) window.lucide.createIcons();
}

function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function formatMoney(amount) {
  return `Rs. ${Math.round(amount).toLocaleString("en-IN")}`;
}

function getEvent(eventId) {
  return state.events.find((event) => Number(event.id) === Number(eventId));
}

function getTicket(ticketId) {
  return state.tickets.find((ticket) => ticket.id === ticketId);
}

function ticketSoldCount(event) {
  return event.tickets.reduce((sum, ticket) => sum + Number(ticket.sold || 0), 0);
}

function ticketRevenue(event) {
  return event.tickets.reduce((sum, ticket) => sum + Number(ticket.sold || 0) * Number(ticket.price || 0), 0);
}

function eventAverageRating(eventId) {
  const reviews = state.reviews.filter((review) => Number(review.eventId) === Number(eventId));
  if (!reviews.length) return getEvent(eventId)?.rating || 0;
  return reviews.reduce((sum, review) => sum + Number(review.rating), 0) / reviews.length;
}

function renderHero() {
  const heroEvent = state.events.find((event) => event.status === "Published") || state.events[0];
  if (!heroEvent) return;
  document.querySelector("#heroDate").textContent = heroEvent.date.split(",")[0];
  document.querySelector("#heroTitle").textContent = heroEvent.title;
  document.querySelector("#heroVenue").textContent = heroEvent.venue;
  document.querySelector("#heroRegistrations").textContent = ticketSoldCount(heroEvent).toLocaleString("en-IN");
  document.querySelector("#heroQrReady").textContent = state.tickets.length.toLocaleString("en-IN");
}

function renderSidebarSignal() {
  const label = `${state.tickets.length} ticket${state.tickets.length === 1 ? "" : "s"} stored locally`;
  document.querySelector("#sidebarSignal").textContent = label;
  document.querySelector("#ticketCountPill").textContent = `${state.tickets.length} saved`;
  document.querySelector("#soundToggle").innerHTML = state.soundEnabled
    ? '<i data-lucide="volume-2"></i>'
    : '<i data-lucide="volume-x"></i>';
}

function renderRecommendations() {
  const preferences = new Set();
  state.savedEventIds.forEach((id) => preferences.add(getEvent(id)?.category));
  state.tickets.forEach((ticket) => preferences.add(getEvent(ticket.eventId)?.category));

  const picks = state.events
    .filter((event) => event.status === "Published")
    .sort((a, b) => {
      const aPreferred = preferences.has(a.category) ? 1 : 0;
      const bPreferred = preferences.has(b.category) ? 1 : 0;
      return bPreferred - aPreferred || eventAverageRating(b.id) - eventAverageRating(a.id);
    })
    .slice(0, 3);

  document.querySelector("#recommendationRow").innerHTML = picks.length ? picks.map((event) => `
    <button class="mini-card" type="button" data-open-event="${event.id}">
      <strong>${escapeHtml(event.title)}</strong>
      <small>${escapeHtml(event.category)} in ${escapeHtml(event.city)}</small>
      <small>${preferences.has(event.category) ? "Because you liked this category" : "High rating pick"}</small>
    </button>
  `).join("") : `
    <button class="mini-card" type="button" data-load-demo>
      <strong>No events yet</strong>
      <small>Create your own event or load demo data.</small>
      <small>Demo data is optional.</small>
    </button>
  `;

  document.querySelectorAll("[data-open-event]").forEach((button) => {
    button.addEventListener("click", () => openEventModal(Number(button.dataset.openEvent)));
  });
  document.querySelectorAll("[data-load-demo]").forEach((button) => {
    button.addEventListener("click", loadDemoEvents);
  });
}

function renderEvents() {
  const query = normalizeQuery(dom.searchInput.value);
  const cityFilter = document.querySelector("#cityFilter")?.value || "all";
  const dateFilter = document.querySelector("#dateFilter")?.value || "all";
  const priceFilter = document.querySelector("#priceFilter")?.value || "all";
  const visibleEvents = state.events.filter((event) => {
    if (event.status !== "Published") return false;
    const hasFree = event.tickets.some((ticket) => Number(ticket.price) === 0);
    const hasPaid = event.tickets.some((ticket) => Number(ticket.price) > 0);
    const matchesFilter =
      activeFilter === "all" ||
      event.category === activeFilter ||
      (activeFilter === "Free" && hasFree) ||
      (activeFilter === "Paid" && hasPaid);
    return matchesFilter &&
      eventMatchesAdvancedFilters(event, cityFilter, dateFilter, priceFilter) &&
      eventMatchesSearch(event, query);
  });

  if (!visibleEvents.length) {
    dom.eventGrid.innerHTML = `
      <article class="panel empty-panel">
        <i data-lucide="search-x"></i>
        <h3>No events yet</h3>
        <p>Create a real event from the organiser side, or load demo events for judging/testing.</p>
        <button class="primary-action" data-load-demo>
          <i data-lucide="database"></i>
          Load Demo Events
        </button>
      </article>
    `;
    dom.eventGrid.querySelector("[data-load-demo]").addEventListener("click", loadDemoEvents);
    refreshIcons();
    return;
  }

  dom.eventGrid.innerHTML = visibleEvents.map((event) => {
    const saved = state.savedEventIds.includes(event.id);
    return `
      <article class="event-card reveal">
        <div class="event-art" style="--event-bg: ${event.image}">
          <span class="date-badge">${escapeHtml(event.date.split(",")[0])}</span>
          <span class="price-badge">${priceLabel(event)}</span>
        </div>
        <div class="event-body">
          <span class="eyebrow">${escapeHtml(event.category)}</span>
          <h3>${escapeHtml(event.title)}</h3>
          <div class="event-meta">
            <span>${escapeHtml(event.city)}</span>
            <span>${escapeHtml(event.time)}</span>
            <span>${eventAverageRating(event.id).toFixed(1)} rating</span>
          </div>
          <p>${escapeHtml(event.description)}</p>
          <div class="event-footer">
            <div class="event-actions">
              <button class="primary-action" data-event-id="${event.id}">
                <i data-lucide="ticket"></i>
                Book
              </button>
              <button class="ghost-small" data-reminder-id="${event.id}">
                <i data-lucide="bell-plus"></i>
                Remind
              </button>
            </div>
            <button class="save-button ${saved ? "saved" : ""}" data-save-id="${event.id}" aria-label="Save ${escapeHtml(event.title)}">
              <i data-lucide="heart" ${saved ? 'fill="currentColor"' : ""}></i>
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");

  dom.eventGrid.querySelectorAll("[data-event-id]").forEach((button) => {
    button.addEventListener("click", () => openEventModal(Number(button.dataset.eventId)));
  });

  dom.eventGrid.querySelectorAll("[data-save-id]").forEach((button) => {
    button.addEventListener("click", () => toggleSavedEvent(Number(button.dataset.saveId)));
  });

  dom.eventGrid.querySelectorAll("[data-reminder-id]").forEach((button) => {
    button.addEventListener("click", () => addReminder(Number(button.dataset.reminderId)));
  });

  refreshIcons();
}

function eventMatchesAdvancedFilters(event, city, date, price) {
  if (city !== "all" && event.city !== city) return false;
  if (date === "june" && !event.date.toLowerCase().includes("jun")) return false;
  if (date === "weekend" && !["May 29, 2026", "Jun 14, 2026", "Jun 21, 2026", "Jun 28, 2026"].includes(event.date)) return false;
  const prices = event.tickets.map((ticket) => Number(ticket.price || 0));
  if (price === "free" && !prices.includes(0)) return false;
  if (price === "paid" && !prices.some((value) => value > 0)) return false;
  if (price === "under500" && !prices.some((value) => value > 0 && value <= 500)) return false;
  return true;
}

function priceLabel(event) {
  const prices = event.tickets.map((ticket) => Number(ticket.price || 0));
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  if (min === 0 && max === 0) return "Free";
  if (min === 0) return "From Free";
  return formatMoney(min);
}

function normalizeQuery(query) {
  const synonyms = {
    dev: "developer code tech programming hack",
    developer: "dev code tech programming hack",
    ai: "artificial intelligence ml machine learning prompt",
    design: "ui ux figma interface product",
    founder: "startup business indie entrepreneur",
    free: "zero no-cost",
    mumbai: "bombay"
  };
  const lower = query.trim().toLowerCase();
  if (!lower) return "";
  const expansions = lower.split(/\s+/).map((token) => synonyms[token] || token);
  return [lower, ...expansions].join(" ");
}

function eventMatchesSearch(event, query) {
  if (!query) return true;
  const haystack = [
    event.title,
    event.category,
    event.city,
    event.venue,
    event.description,
    event.speakers.join(" "),
    event.agenda.join(" "),
    priceLabel(event)
  ].join(" ").toLowerCase();
  return query.split(/\s+/).filter(Boolean).some((token) => haystack.includes(token));
}

function toggleSavedEvent(eventId) {
  const index = state.savedEventIds.indexOf(eventId);
  const event = getEvent(eventId);
  if (index >= 0) {
    state.savedEventIds.splice(index, 1);
    showToast("Removed from wishlist", event.title);
    playSound("soft");
  } else {
    state.savedEventIds.push(eventId);
    showToast("Saved to wishlist", event.title);
    playSound("spark");
  }
  saveState();
  renderAll();
}

function addReminder(eventId) {
  const event = getEvent(eventId);
  state.notifications.unshift({
    id: makeId("NOT"),
    title: `Reminder set for ${event.title}`,
    text: `${event.date} at ${event.time}`,
    createdAt: new Date().toISOString()
  });
  showToast("Reminder set", `${event.title} will appear in your notification center.`);
  playSound("spark");
  saveState();
  renderAll();
}

function bindNavigation() {
  document.querySelectorAll("[data-view-link]").forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      setActiveView(trigger.dataset.viewLink);
    });
  });

  document.querySelector("#menuButton").addEventListener("click", () => {
    dom.sidebar.classList.toggle("open");
  });
}

function setActiveView(viewName) {
  document.querySelectorAll("[data-view]").forEach((view) => {
    view.classList.toggle("active", view.dataset.view === viewName);
  });
  document.querySelectorAll("[data-view-link]").forEach((link) => {
    link.classList.toggle("active", link.dataset.viewLink === viewName);
  });
  dom.sidebar.classList.remove("open");
  window.location.hash = viewName;
  renderAll();
}

function bindActions() {
  document.querySelectorAll("[data-scroll-target]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelector(`#${button.dataset.scrollTarget}`).scrollIntoView({ behavior: "smooth" });
    });
  });

  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter;
      document.querySelectorAll("[data-filter]").forEach((pill) => {
        pill.classList.toggle("active", pill === button);
      });
      renderEvents();
    });
  });

  ["#cityFilter", "#dateFilter", "#priceFilter"].forEach((selector) => {
    document.querySelector(selector)?.addEventListener("change", renderEvents);
  });

  dom.searchInput.addEventListener("input", () => {
    renderEvents();
  });

  document.querySelector("#openEventForm").addEventListener("click", openCreateEventModal);
  document.querySelector("#heroCreateButton").addEventListener("click", openCreateEventModal);
  document.querySelector("#exportCsv").addEventListener("click", exportCsv);
  document.querySelector("#downloadTicket").addEventListener("click", downloadTicket);
  document.querySelector("#copyTicketCode").addEventListener("click", copyTicketCode);
  document.querySelector("#checkinButton").addEventListener("click", handleCheckin);
  document.querySelector("#generateDescription").addEventListener("click", generateDescription);
  document.querySelector("#buildSchedule").addEventListener("click", buildSchedule);
  document.querySelector("#aiBullets").addEventListener("input", updateAiWordCounter);
  updateAiWordCounter();
  document.querySelector("#copyDescription").addEventListener("click", copyDescription);
  document.querySelector("#refreshDashboard").addEventListener("click", () => {
    showToast("Dashboard refreshed", "All metrics are synced from local app state.");
    playSound("soft");
    renderDashboard();
  });
  document.querySelector("#resetDemo").addEventListener("click", resetDemo);
  document.querySelector("#soundToggle").addEventListener("click", toggleSound);
  document.querySelector("#notificationButton").addEventListener("click", showNotifications);
  document.querySelector("#profileButton").addEventListener("click", () => {
    state.role = state.role === "organiser" ? "attendee" : "organiser";
    saveState();
    applyRole();
    setActiveView(state.role === "organiser" ? "organiser" : "discover");
    showToast("Role switched", `Now viewing as ${state.role}.`);
  });
}

function openEventModal(eventId) {
  selectedModalEventId = eventId;
  modalStarRating = 5;
  const event = getEvent(eventId);
  const reviews = state.reviews.filter((review) => Number(review.eventId) === Number(eventId));
  const faq = [
    ["Is ID required?", "A college ID or government ID may be requested at entry."],
    ["Can I transfer tickets?", "Yes, share the QR code or ticket code with the attendee."],
    ["Is this online?", event.venue.toLowerCase().includes("online") ? "Yes, joining details appear on the ticket." : "No, this is a physical venue event."]
  ];

  dom.modalContent.innerHTML = `
    <div class="modal-event-art" style="--event-bg: ${event.image}"></div>
    <span class="eyebrow">${escapeHtml(event.category)}</span>
    <h2>${escapeHtml(event.title)}</h2>
    <p>${escapeHtml(event.description)}</p>
    <div class="modal-meta">
      <span>${escapeHtml(event.city)}</span>
      <span>${escapeHtml(event.venue)}</span>
      <span>${escapeHtml(event.date)} - ${escapeHtml(event.time)}</span>
      <span>${ticketSoldCount(event).toLocaleString("en-IN")} registered</span>
    </div>

    <div class="detail-grid">
      <div class="detail-block">
        <h3>Agenda</h3>
        <ul>${event.agenda.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      </div>
      <div class="detail-block">
        <h3>Speakers</h3>
        <ul>${event.speakers.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      </div>
      <div class="detail-block map-card">
        <span>Venue map preview - ${escapeHtml(event.city)}</span>
      </div>
      <div class="detail-block">
        <h3>FAQ</h3>
        <ul>${faq.map(([q, a]) => `<li><strong>${escapeHtml(q)}</strong>: ${escapeHtml(a)}</li>`).join("")}</ul>
      </div>
    </div>

    <div class="ticket-options">
      ${event.tickets.map((ticket) => `
        <div class="quantity-card">
          <div>
            <strong>${escapeHtml(ticket.name)}</strong>
            <small>${formatMoney(ticket.price)} - ${Math.max(ticket.capacity - ticket.sold, 0)} left</small>
          </div>
          <input class="ticket-quantity" type="number" min="0" max="${Math.max(ticket.capacity - ticket.sold, 0)}" value="0" data-ticket-tier="${escapeHtml(ticket.name)}" aria-label="${escapeHtml(ticket.name)} quantity">
        </div>
      `).join("")}
    </div>

    <div class="checkout-grid">
      <label>
        Attendee name
        <input id="buyerName" value="Jay Sharma" autocomplete="name">
      </label>
      <label>
        Email
        <input id="buyerEmail" value="jay@example.com" autocomplete="email">
      </label>
      <label>
        Discount code
        <input id="discountCode" placeholder="Try STUDENT10 or EARLY25">
      </label>
      <label>
        Sandbox card
        <input id="sandboxCard" value="4242 4242 4242 4242">
      </label>
      <label class="full">
        LinkedIn for attendee networking
        <input id="linkedinUrl" placeholder="https://linkedin.com/in/your-profile">
      </label>
    </div>

    <div class="summary-box" id="checkoutSummary"></div>

    <div class="button-row">
      <button class="primary-action" id="checkoutButton" value="default">
        <i data-lucide="credit-card"></i>
        Sandbox Checkout
      </button>
      <button class="ghost-action" id="similarButton" value="default">
        <i data-lucide="git-compare-arrows"></i>
        Find Similar
      </button>
    </div>

    <div class="review-row">
      <h3>Reviews</h3>
      <div>${reviews.length ? reviews.map(renderReview).join("") : "<p>No reviews yet. Be the first after booking.</p>"}</div>
      <div class="star-row" id="starRow">
        ${[1, 2, 3, 4, 5].map((star) => `<button class="star-button" type="button" data-star="${star}">${star <= modalStarRating ? "*" : "-"}</button>`).join("")}
      </div>
      <textarea id="reviewText" placeholder="Write a short public review..."></textarea>
      <button class="ghost-action" id="submitReview" value="default">
        <i data-lucide="message-square-heart"></i>
        Add Review
      </button>
    </div>
  `;

  dom.modal.showModal();
  refreshIcons();
  bindModalControls();
  updateCheckoutSummary();
}

function renderReview(review) {
  return `
    <div class="ticket-option">
      <strong>${escapeHtml(review.name)} - ${"*".repeat(review.rating)}</strong>
      <span>${escapeHtml(review.text)}</span>
    </div>
  `;
}

function bindModalControls() {
  dom.modalContent.querySelectorAll(".ticket-quantity").forEach((input) => {
    input.addEventListener("input", updateCheckoutSummary);
  });
  dom.modalContent.querySelector("#discountCode").addEventListener("input", updateCheckoutSummary);
  dom.modalContent.querySelector("#checkoutButton").addEventListener("click", (event) => {
    event.preventDefault();
    buyTickets();
  });
  dom.modalContent.querySelector("#similarButton").addEventListener("click", (event) => {
    event.preventDefault();
    findSimilarFromModal();
  });
  dom.modalContent.querySelectorAll("[data-star]").forEach((button) => {
    button.addEventListener("click", () => {
      modalStarRating = Number(button.dataset.star);
      dom.modalContent.querySelectorAll("[data-star]").forEach((starButton) => {
        starButton.textContent = Number(starButton.dataset.star) <= modalStarRating ? "*" : "-";
      });
    });
  });
  dom.modalContent.querySelector("#submitReview").addEventListener("click", (event) => {
    event.preventDefault();
    addReviewFromModal();
  });
}

function updateCheckoutSummary() {
  const event = getEvent(selectedModalEventId);
  const quantities = getModalQuantities();
  const subtotal = quantities.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = calculateDiscount(subtotal, dom.modalContent.querySelector("#discountCode")?.value || "");
  const total = Math.max(subtotal - discount, 0);
  const count = quantities.reduce((sum, item) => sum + item.quantity, 0);

  dom.modalContent.querySelector("#checkoutSummary").innerHTML = `
    <div><span>Tickets selected</span><strong>${count}</strong></div>
    <div><span>Subtotal</span><strong>${formatMoney(subtotal)}</strong></div>
    <div><span>Discount</span><strong>${formatMoney(discount)}</strong></div>
    <div><span>Total</span><strong>${formatMoney(total)}</strong></div>
    <small>${count ? "A QR code will be generated for each ticket." : `Choose tickets for ${escapeHtml(event.title)}.`}</small>
  `;
}

function getModalQuantities() {
  const event = getEvent(selectedModalEventId);
  return [...dom.modalContent.querySelectorAll(".ticket-quantity")]
    .map((input) => {
      const ticket = event.tickets.find((item) => item.name === input.dataset.ticketTier);
      const quantity = Math.max(0, Math.min(Number(input.value || 0), ticket.capacity - ticket.sold));
      return { ...ticket, quantity };
    })
    .filter((item) => item.quantity > 0);
}

function calculateDiscount(subtotal, code) {
  const normalized = code.trim().toUpperCase();
  if (normalized === "STUDENT10") return subtotal * 0.1;
  if (normalized === "EARLY25") return subtotal * 0.25;
  return 0;
}

function buyTickets() {
  const event = getEvent(selectedModalEventId);
  const quantities = getModalQuantities();
  const buyerName = dom.modalContent.querySelector("#buyerName").value.trim();
  const buyerEmail = dom.modalContent.querySelector("#buyerEmail").value.trim();
  const linkedinUrl = dom.modalContent.querySelector("#linkedinUrl").value.trim();
  const subtotal = quantities.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = calculateDiscount(subtotal, dom.modalContent.querySelector("#discountCode").value);
  const total = Math.max(subtotal - discount, 0);
  const ticketCount = quantities.reduce((sum, item) => sum + item.quantity, 0);

  if (!ticketCount) {
    showToast("Choose a ticket", "Set at least one ticket quantity before checkout.");
    playSound("error");
    return;
  }

  if (!buyerName || !buyerEmail.includes("@")) {
    showToast("Missing attendee details", "Enter a name and a valid email for the ticket.");
    playSound("error");
    return;
  }

  const discountPerTicket = ticketCount ? discount / ticketCount : 0;
  const createdTickets = [];

  quantities.forEach((item) => {
    const sourceTicket = event.tickets.find((ticket) => ticket.name === item.name);
    sourceTicket.sold += item.quantity;

    for (let index = 0; index < item.quantity; index += 1) {
      const ticket = {
        id: makeId("TKT"),
        code: makeTicketCode(item.name),
        eventId: event.id,
        tier: item.name,
        attendeeName: buyerName,
        email: buyerEmail,
        pricePaid: Math.max(item.price - discountPerTicket, 0),
        orderTotal: total,
        networkingOptIn: Boolean(linkedinUrl),
        linkedinUrl,
        refundStatus: "none",
        checkedIn: false,
        createdAt: new Date().toISOString()
      };
      createdTickets.push(ticket);
      state.tickets.unshift(ticket);
    }
  });

  event.registrations = ticketSoldCount(event);
  state.selectedTicketId = createdTickets[0].id;
  saveState();
  dom.modal.close();
  setActiveView("tickets");
  playSound("success");
  showToast("Tickets booked", `${createdTickets.length} QR ticket${createdTickets.length === 1 ? "" : "s"} generated for ${event.title}.`);
}

function makeTicketCode(tier) {
  const suffix = tier.toUpperCase().replace(/[^A-Z]/g, "").slice(0, 4) || "PASS";
  return `EVS-${Math.floor(1000 + Math.random() * 9000)}-${suffix}`;
}

function renderTickets() {
  if (!state.selectedTicketId && state.tickets.length) {
    state.selectedTicketId = state.tickets[0].id;
  }

  const selectedTicket = getTicket(state.selectedTicketId);
  const activeTicketCard = document.querySelector("#activeTicketCard");

  if (!selectedTicket) {
    activeTicketCard.innerHTML = `
      <div class="empty-panel">
        <i data-lucide="ticket"></i>
        <h3>No ticket selected</h3>
        <p>Book an event and your animated QR ticket will appear here.</p>
      </div>
    `;
  } else {
    const event = getEvent(selectedTicket.eventId);
    activeTicketCard.innerHTML = `
      <div>
        <span class="ticket-label">${escapeHtml(selectedTicket.tier)} PASS</span>
        <h3>${escapeHtml(event.title)}</h3>
        <p>${escapeHtml(selectedTicket.attendeeName)} - ${escapeHtml(event.date)} - ${escapeHtml(event.time)}</p>
        <p>${selectedTicket.checkedIn ? "Checked in" : "Ready for entry"}</p>
        <p>Refund: ${escapeHtml(selectedTicket.refundStatus || "none")}</p>
        <div class="button-row">
          <button class="ghost-action" id="requestRefundButton" type="button">
            <i data-lucide="undo-2"></i>
            Request Refund
          </button>
        </div>
      </div>
      <div class="qr-box" aria-label="Ticket QR code">
        <canvas id="ticketQr" width="260" height="260"></canvas>
      </div>
      <div class="ticket-meta">
        <span>Ticket ID</span>
        <strong id="ticketId">${escapeHtml(selectedTicket.code)}</strong>
        <span>${escapeHtml(event.venue)}</span>
      </div>
    `;
    renderQrCode(selectedTicket);
  }

  document.querySelector("#ticketList").innerHTML = state.tickets.length
    ? state.tickets.map((ticket) => {
      const event = getEvent(ticket.eventId);
      return `
        <button class="ticket-wallet-item ${ticket.id === state.selectedTicketId ? "active" : ""}" type="button" data-ticket-id="${ticket.id}">
          <span>
            <strong>${escapeHtml(event.title)}</strong>
            <small>${escapeHtml(ticket.code)} - ${escapeHtml(ticket.tier)}</small>
          </span>
          <small>${ticket.checkedIn ? "Checked in" : "Ready"}</small>
        </button>
      `;
    }).join("")
    : `<div class="empty-panel"><p>No tickets yet. Book one from Discover.</p></div>`;

  document.querySelectorAll("[data-ticket-id]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedTicketId = button.dataset.ticketId;
      saveState();
      renderTickets();
      refreshIcons();
      playSound("soft");
    });
  });

  document.querySelector("#requestRefundButton")?.addEventListener("click", requestRefundForSelectedTicket);

  renderSidebarSignal();
  renderAttendeeExtras();
  refreshIcons();
}

function renderAttendeeExtras() {
  document.querySelector("#reminderCount").textContent = state.notifications.length;
  document.querySelector("#reminderList").innerHTML = state.notifications.length
    ? state.notifications.slice(0, 5).map((item) => `<div><strong>${escapeHtml(item.title)}</strong><span>${escapeHtml(item.text)}</span></div>`).join("")
    : `<div><strong>No reminders</strong><span>Tap Remind on an event card.</span></div>`;

  const selectedTicket = getTicket(state.selectedTicketId);
  if (!selectedTicket) {
    document.querySelector("#networkingList").innerHTML = `<div><strong>No ticket selected</strong><span>Book a ticket and opt in with LinkedIn.</span></div>`;
    return;
  }
  const networkers = state.tickets.filter((ticket) => ticket.eventId === selectedTicket.eventId && ticket.networkingOptIn);
  document.querySelector("#networkingList").innerHTML = networkers.length
    ? networkers.map((ticket) => `<div><strong>${escapeHtml(ticket.attendeeName)}</strong><span>${escapeHtml(ticket.linkedinUrl || "LinkedIn shared")}</span></div>`).join("")
    : `<div><strong>No opt-ins yet</strong><span>Add LinkedIn during checkout to appear here.</span></div>`;
}

function requestRefundForSelectedTicket() {
  const ticket = getTicket(state.selectedTicketId);
  if (!ticket) return;
  if (ticket.refundStatus && ticket.refundStatus !== "none") {
    showToast("Refund already requested", `Current status: ${ticket.refundStatus}.`);
    return;
  }
  ticket.refundStatus = "pending";
  state.refundRequests.unshift({
    id: makeId("REF"),
    ticketId: ticket.id,
    status: "pending",
    createdAt: new Date().toISOString()
  });
  saveState();
  renderAll();
  showToast("Refund requested", "The organiser can approve or reject it from the dashboard.");
}

function renderQrCode(ticket) {
  const canvas = document.querySelector("#ticketQr");
  if (!canvas) return;

  const payload = JSON.stringify({
    app: "EventSphere",
    code: ticket.code,
    eventId: ticket.eventId,
    tier: ticket.tier,
    attendee: ticket.attendeeName
  });

  if (window.QRCode?.toCanvas) {
    window.QRCode.toCanvas(canvas, payload, {
      width: 260,
      margin: 1,
      color: { dark: "#171321", light: "#ffffff" }
    }, () => {});
  } else {
    drawFallbackQr(canvas, payload);
  }
}

function drawFallbackQr(canvas, payload) {
  const context = canvas.getContext("2d");
  const size = 260;
  const cells = 29;
  const cell = size / cells;
  let hash = 0;
  for (let index = 0; index < payload.length; index += 1) {
    hash = (hash * 31 + payload.charCodeAt(index)) >>> 0;
  }

  context.fillStyle = "#fff";
  context.fillRect(0, 0, size, size);
  context.fillStyle = "#171321";

  drawFinder(context, 2, 2, cell);
  drawFinder(context, 20, 2, cell);
  drawFinder(context, 2, 20, cell);

  for (let y = 0; y < cells; y += 1) {
    for (let x = 0; x < cells; x += 1) {
      const inFinder = (x < 10 && y < 10) || (x > 18 && y < 10) || (x < 10 && y > 18);
      if (inFinder) continue;
      const bit = ((hash >> ((x + y * 7) % 24)) ^ (x * 13 + y * 17)) & 1;
      if (bit) context.fillRect(Math.floor(x * cell), Math.floor(y * cell), Math.ceil(cell), Math.ceil(cell));
    }
  }
}

function drawFinder(context, x, y, cell) {
  context.fillRect(x * cell, y * cell, 7 * cell, 7 * cell);
  context.fillStyle = "#fff";
  context.fillRect((x + 1) * cell, (y + 1) * cell, 5 * cell, 5 * cell);
  context.fillStyle = "#171321";
  context.fillRect((x + 2) * cell, (y + 2) * cell, 3 * cell, 3 * cell);
}

function renderDashboard() {
  const registrations = state.events.reduce((sum, event) => sum + ticketSoldCount(event), 0);
  const revenue = state.events.reduce((sum, event) => sum + ticketRevenue(event), 0);
  const checkedIn = state.tickets.filter((ticket) => ticket.checkedIn).length;
  const ratings = state.reviews.map((review) => Number(review.rating));
  const rating = ratings.length ? ratings.reduce((sum, item) => sum + item, 0) / ratings.length : 0;

  document.querySelector("#metricRegistrations").textContent = registrations.toLocaleString("en-IN");
  document.querySelector("#metricRegistrationNote").textContent = `${state.tickets.length} from live demo purchases`;
  document.querySelector("#metricRevenue").textContent = formatMoney(revenue);
  document.querySelector("#metricCheckins").textContent = checkedIn.toLocaleString("en-IN");
  document.querySelector("#metricCheckinNote").textContent = `${state.entryLog.length} local check-in logs`;
  document.querySelector("#metricRating").textContent = rating.toFixed(1);

  const mix = ["Free", "Early Bird", "General", "VIP"].map((tier) => ({
    tier,
    sold: state.events.reduce((sum, event) => sum + Number(event.tickets.find((ticket) => ticket.name === tier)?.sold || 0), 0)
  }));
  const maxSold = Math.max(...mix.map((item) => item.sold), 1);
  document.querySelector("#ticketMix").innerHTML = mix.map((item) => `
    <div style="--bar: ${(item.sold / maxSold) * 100}%"><span>${item.tier}</span><strong>${item.sold}</strong></div>
  `).join("");

  document.querySelector("#registrationList").innerHTML = state.tickets.length
    ? state.tickets.slice(0, 6).map((ticket) => {
      const event = getEvent(ticket.eventId);
      return `<div><span>${escapeHtml(ticket.attendeeName)}</span><strong>${escapeHtml(ticket.tier)}</strong><small>${escapeHtml(event.title)}</small></div>`;
    }).join("")
    : `<div><span>No live purchases yet</span><strong>-</strong><small>Book a ticket to populate this list.</small></div>`;

  document.querySelector("#eventCountPill").textContent = `${state.events.length} events`;
  document.querySelector("#managerList").innerHTML = state.events.length ? state.events.map((event) => `
    <div class="manager-item">
      <span>
        <strong>${escapeHtml(event.title)}</strong>
        <small>${escapeHtml(event.city)} - ${ticketSoldCount(event)} sold - ${escapeHtml(event.status)}</small>
      </span>
      <button class="ghost-small" data-toggle-status="${event.id}">
        <i data-lucide="${event.status === "Published" ? "eye-off" : "eye"}"></i>
        ${event.status === "Published" ? "Hide" : "Publish"}
      </button>
      <button class="ghost-small" data-feature-event="${event.id}">
        <i data-lucide="star"></i>
        Feature
      </button>
    </div>
  `).join("") : `
    <div class="manager-item">
      <span>
        <strong>No events created</strong>
        <small>Create an event with complete organiser and ticket details, or load demo events.</small>
      </span>
      <button class="ghost-small" data-load-demo>
        <i data-lucide="database"></i>
        Load Demo
      </button>
    </div>
  `;

  document.querySelectorAll("[data-load-demo]").forEach((button) => {
    button.addEventListener("click", loadDemoEvents);
  });

  document.querySelectorAll("[data-toggle-status]").forEach((button) => {
    button.addEventListener("click", () => toggleEventStatus(Number(button.dataset.toggleStatus)));
  });
  document.querySelectorAll("[data-feature-event]").forEach((button) => {
    button.addEventListener("click", () => featureEvent(Number(button.dataset.featureEvent)));
  });

  renderRefundsAndPayouts(revenue);
  refreshIcons();
}

function renderRefundsAndPayouts(revenue) {
  const refunds = state.refundRequests || [];
  document.querySelector("#refundCount").textContent = refunds.filter((refund) => refund.status === "pending").length;
  document.querySelector("#refundList").innerHTML = refunds.length
    ? refunds.map((refund) => {
      const ticket = getTicket(refund.ticketId);
      const event = ticket ? getEvent(ticket.eventId) : null;
      return `
        <div>
          <strong>${escapeHtml(ticket?.code || "Unknown ticket")}</strong>
          <span>${escapeHtml(event?.title || "Deleted event")} - ${escapeHtml(refund.status)}</span>
          <span class="button-row">
            <button class="ghost-small" data-refund-action="approved" data-refund-id="${refund.id}">Approve</button>
            <button class="ghost-small" data-refund-action="rejected" data-refund-id="${refund.id}">Reject</button>
          </span>
        </div>
      `;
    }).join("")
    : `<div><strong>No refund requests</strong><span>Attendee refund requests appear here.</span></div>`;

  const commission = revenue * 0.1;
  const payout = revenue - commission;
  document.querySelector("#payoutList").innerHTML = `
    <div><strong>Gross revenue</strong><span>${formatMoney(revenue)}</span></div>
    <div><strong>Platform commission</strong><span>${formatMoney(commission)}</span></div>
    <div><strong>Next organiser payout</strong><span>${formatMoney(payout)}</span></div>
  `;

  document.querySelectorAll("[data-refund-id]").forEach((button) => {
    button.addEventListener("click", () => handleRefundAction(button.dataset.refundId, button.dataset.refundAction));
  });
}

function handleRefundAction(refundId, status) {
  const refund = state.refundRequests.find((item) => item.id === refundId);
  if (!refund) return;
  refund.status = status;
  const ticket = getTicket(refund.ticketId);
  if (ticket) ticket.refundStatus = status;
  saveState();
  renderAll();
  showToast("Refund updated", `Request marked ${status}.`);
}

function renderCheckin() {
  document.querySelector("#checkedInCount").textContent = state.tickets.filter((ticket) => ticket.checkedIn).length;
  document.querySelector("#entryLog").innerHTML = state.entryLog.length
    ? state.entryLog.slice(0, 10).map((entry) => `
      <div><strong>${escapeHtml(entry.code)}</strong><span>${escapeHtml(entry.message)}</span></div>
    `).join("")
    : `<div><strong>Waiting for first scan</strong><span>Book a ticket, copy its code, then verify it here.</span></div>`;
}

function handleCheckin() {
  const codeInput = document.querySelector("#checkinCode");
  const code = codeInput.value.trim().toUpperCase();
  const toast = document.querySelector("#checkinToast");
  const ticket = state.tickets.find((item) => item.code.toUpperCase() === code);

  toast.classList.remove("error");

  if (!code) {
    showInlineCheckin("Enter a ticket code first.", true);
    playSound("error");
    return;
  }

  if (!ticket) {
    showInlineCheckin("Ticket not found. Book a ticket first or paste a valid code.", true);
    playSound("error");
    return;
  }

  if (ticket.checkedIn) {
    showInlineCheckin("This ticket was already checked in.", true);
    playSound("error");
    return;
  }

  ticket.checkedIn = true;
  ticket.checkedInAt = new Date().toISOString();
  state.entryLog.unshift({
    id: makeId("LOG"),
    code: ticket.code,
    message: `${ticket.attendeeName} checked in for ${getEvent(ticket.eventId).title}`,
    createdAt: new Date().toISOString()
  });
  saveState();
  renderAll();
  showInlineCheckin("Ticket verified. Attendee checked in.", false);
  playSound("success");
}

function showInlineCheckin(message, isError) {
  const toast = document.querySelector("#checkinToast");
  toast.textContent = message;
  toast.classList.toggle("error", Boolean(isError));
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2600);
}

function openCreateEventModal() {
  dom.modalContent.innerHTML = `
    <span class="eyebrow">Create Event</span>
    <h2>New Event</h2>
    <p>Everything here is frontend-only and saved in local storage.</p>
    <div class="form-grid">
      <label>
        Organiser name
        <input id="organiserName" placeholder="Your organisation or team name">
      </label>
      <label>
        Contact email
        <input id="organiserEmail" placeholder="team@example.com">
      </label>
      <label>
        Event name
        <input id="newTitle" placeholder="Event name">
      </label>
      <label>
        Category
        <select id="newCategory">
          <option>Tech</option>
          <option>Design</option>
          <option>Business</option>
        </select>
      </label>
      <label>
        Venue type
        <select id="newVenueType">
          <option value="">Select type</option>
          <option>Physical</option>
          <option>Online</option>
          <option>Hybrid</option>
        </select>
      </label>
      <label>
        City
        <input id="newCity" placeholder="City">
      </label>
      <label>
        Date
        <input id="newDate" type="date">
      </label>
      <label>
        Time
        <input id="newTime" type="time">
      </label>
      <label>
        Venue
        <input id="newVenue" placeholder="Venue name or meeting link">
      </label>
      <label>
        Banner image URL
        <input id="newBanner" placeholder="https://...">
      </label>
      <label>
        General price
        <input id="newGeneralPrice" type="number" min="0" placeholder="499">
      </label>
      <label>
        VIP price
        <input id="newVipPrice" type="number" min="0" placeholder="1499">
      </label>
      <label>
        Free capacity
        <input id="newFreeCapacity" type="number" min="0" placeholder="100">
      </label>
      <label>
        General capacity
        <input id="newGeneralCapacity" type="number" min="1" placeholder="300">
      </label>
      <label>
        VIP capacity
        <input id="newVipCapacity" type="number" min="0" placeholder="50">
      </label>
      <label class="full">
        Description
        <textarea id="newDescription" placeholder="Describe who should attend, what happens, and why it matters."></textarea>
      </label>
    </div>
    <button class="primary-action" id="saveNewEvent" value="default">
      <i data-lucide="save"></i>
      Save Event
    </button>
  `;
  dom.modal.showModal();
  refreshIcons();
  dom.modalContent.querySelector("#saveNewEvent").addEventListener("click", (event) => {
    event.preventDefault();
    createEventFromModal();
  });
}

function createEventFromModal() {
  const organiserName = dom.modalContent.querySelector("#organiserName").value.trim();
  const organiserEmail = dom.modalContent.querySelector("#organiserEmail").value.trim();
  const title = dom.modalContent.querySelector("#newTitle").value.trim();
  const description = dom.modalContent.querySelector("#newDescription").value.trim();
  const venueType = dom.modalContent.querySelector("#newVenueType").value;
  const city = dom.modalContent.querySelector("#newCity").value.trim();
  const date = dom.modalContent.querySelector("#newDate").value;
  const time = dom.modalContent.querySelector("#newTime").value;
  const venue = dom.modalContent.querySelector("#newVenue").value.trim();
  const freeCapacity = Number(dom.modalContent.querySelector("#newFreeCapacity").value || 0);
  const generalCapacity = Number(dom.modalContent.querySelector("#newGeneralCapacity").value || 0);
  const vipCapacity = Number(dom.modalContent.querySelector("#newVipCapacity").value || 0);
  const generalPrice = Number(dom.modalContent.querySelector("#newGeneralPrice").value || 0);
  const vipPrice = Number(dom.modalContent.querySelector("#newVipPrice").value || 0);

  const missing = [];
  if (!organiserName) missing.push("organiser name");
  if (!organiserEmail || !organiserEmail.includes("@")) missing.push("valid contact email");
  if (!title) missing.push("event name");
  if (!venueType) missing.push("venue type");
  if (!city) missing.push("city");
  if (!date) missing.push("date");
  if (!time) missing.push("time");
  if (!venue) missing.push("venue");
  if (!description || description.length < 60) missing.push("description of at least 60 characters");
  if (generalCapacity < 1 && vipCapacity < 1 && freeCapacity < 1) missing.push("at least one ticket capacity");
  if (generalCapacity > 0 && generalPrice < 1) missing.push("general ticket price");
  if (vipCapacity > 0 && vipPrice < 1) missing.push("VIP ticket price");

  if (missing.length) {
    showToast("Event cannot be submitted", `Please add: ${missing.join(", ")}.`);
    playSound("error");
    return;
  }

  const formattedDate = new Date(date).toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" });
  const formattedTime = time;
  const banner = dom.modalContent.querySelector("#newBanner").value.trim();
  const newEvent = {
    id: Date.now(),
    title,
    category: dom.modalContent.querySelector("#newCategory").value,
    city,
    date: formattedDate,
    time: formattedTime,
    venue: `${venueType}: ${venue}`,
    organiserName,
    organiserEmail,
    status: "Pending Review",
    registrations: 0,
    rating: 4.6,
    image: banner
      ? `linear-gradient(160deg, rgba(23,19,33,.42), rgba(124,58,237,.52)), url('${banner}')`
      : "linear-gradient(160deg, rgba(124,58,237,.86), rgba(49,208,170,.66)), url('https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=80')",
    description,
    speakers: ["Guest speaker", "Community mentor"],
    agenda: ["Welcome", "Live demos", "Networking"],
    tickets: [
      { name: "Free", price: 0, capacity: freeCapacity, sold: 0 },
      { name: "Early Bird", price: Math.max(0, generalPrice - 100), capacity: Math.max(0, Math.floor(generalCapacity * 0.25)), sold: 0, expires: "Before launch" },
      { name: "General", price: generalPrice, capacity: generalCapacity, sold: 0 },
      { name: "VIP", price: vipPrice, capacity: vipCapacity, sold: 0 }
    ]
  };

  state.events.unshift(newEvent);
  saveState();
  dom.modal.close();
  renderAll();
  playSound("success");
  showToast("Event submitted", `${newEvent.title} is pending review. Publish it from Event Manager when ready.`);
}

function toggleEventStatus(eventId) {
  const event = getEvent(eventId);
  event.status = event.status === "Published" ? "Hidden" : "Published";
  saveState();
  renderAll();
  showToast("Event updated", `${event.title} is now ${event.status.toLowerCase()}.`);
}

function featureEvent(eventId) {
  const index = state.events.findIndex((event) => Number(event.id) === Number(eventId));
  if (index > 0) {
    const [event] = state.events.splice(index, 1);
    state.events.unshift(event);
    saveState();
    renderAll();
    showToast("Featured event", `${event.title} moved to the hero spot.`);
  }
}

function addReviewFromModal() {
  const text = dom.modalContent.querySelector("#reviewText").value.trim();
  const name = dom.modalContent.querySelector("#buyerName")?.value.trim() || "Guest";
  if (!text) {
    showToast("Review is empty", "Write a short line before adding it.");
    return;
  }
  state.reviews.unshift({
    id: makeId("REV"),
    eventId: selectedModalEventId,
    name,
    rating: modalStarRating,
    text
  });
  saveState();
  openEventModal(selectedModalEventId);
  showToast("Review added", "The public event rating has been updated.");
  playSound("spark");
}

function findSimilarFromModal() {
  const event = getEvent(selectedModalEventId);
  activeFilter = event.category;
  document.querySelectorAll("[data-filter]").forEach((pill) => {
    pill.classList.toggle("active", pill.dataset.filter === event.category);
  });
  dom.modal.close();
  setActiveView("discover");
  showToast("Similar events", `Showing more ${event.category.toLowerCase()} events.`);
}

async function generateDescription() {
  const idea = parseEventIdea();
  if (!validateAiIdea(idea)) {
    playSound("error");
    return;
  }
  const liveOutput = await tryLiveAiGeneration("event-kit", idea);
  if (liveOutput) {
    document.querySelector("#descriptionOutput").textContent = liveOutput;
    showToast("AI event kit generated", "Generated by the selected AI provider.");
    playSound("spark");
    return;
  }
  const titles = suggestTitles(idea);
  const agenda = buildAgendaItems(idea);
  const faqs = buildFaqItems(idea);
  const ticketPlan = suggestTicketPlan(idea);
  document.querySelector("#descriptionOutput").textContent =
    `LOCAL FALLBACK EVENT KIT\n\n` +
    `Best-fit category: ${idea.category}\n` +
    `Likely audience: ${idea.audience}\n` +
    `Suggested format: ${idea.format}\n` +
    `Tone: ${idea.tone}\n\n` +
    `TITLE OPTIONS\n${titles.map((title, index) => `${index + 1}. ${title}`).join("\n")}\n\n` +
    `POLISHED DESCRIPTION\n${makeDescription(idea)}\n\n` +
    `AGENDA\n${agenda.map((item) => `- ${item}`).join("\n")}\n\n` +
    `TICKET STRATEGY\n${ticketPlan.map((item) => `- ${item}`).join("\n")}\n\n` +
    `FAQ TO ADD ON EVENT PAGE\n${faqs.map(([q, a]) => `- ${q}: ${a}`).join("\n")}\n\n` +
    `PROMO CAPTION\n${makePromoCaption(idea)}\n\n` +
    `ORGANISER CHECKLIST\n- Confirm venue capacity and check-in desk\n- Add banner image and speaker names\n- Create Early Bird, General, and VIP ticket capacities\n- Set refund policy before publishing\n- Test QR check-in before event day`;
  showToast("Fallback event kit generated", "Add an API key for real AI generation.");
  playSound("spark");
}

async function buildSchedule() {
  const idea = parseEventIdea();
  if (!validateAiIdea(idea)) {
    playSound("error");
    return;
  }
  const liveOutput = await tryLiveAiGeneration("schedule", idea);
  if (liveOutput) {
    document.querySelector("#descriptionOutput").textContent = liveOutput;
    showToast("AI schedule generated", "Generated by the selected AI provider.");
    playSound("spark");
    return;
  }
  const sessions = buildAgendaItems(idea);
  const schedule = sessions.map((item, index) => {
    const totalMinutes = 10 * 60 + index * 55;
    const hour = Math.floor(totalMinutes / 60);
    const minute = String(totalMinutes % 60).padStart(2, "0");
    return `${String(hour).padStart(2, "0")}:${minute} - ${item}`;
  }).join("\n");
  document.querySelector("#descriptionOutput").textContent =
    `LOCAL FALLBACK SMART SCHEDULE\n\n${schedule}\n\nWHY THIS ORDER WORKS\n- Starts with orientation so beginners are not lost\n- Places the highest-energy session before the break\n- Keeps demos after learning so attendees can judge real outcomes\n- Ends with networking while people still have fresh discussion points\n\nOPERATIONS NOTES\n- Keep 10 minutes buffer between sessions\n- Put QR check-in at least 30 minutes before start\n- If paid, close Early Bird 3-5 days before the event`;
  showToast("Fallback schedule built", "Add an API key for real AI generation.");
  playSound("spark");
}

async function tryLiveAiGeneration(task, idea) {
  const provider = document.querySelector("#aiProvider")?.value || "local";
  const apiKey = document.querySelector("#aiApiKey")?.value.trim() || "";
  if (provider === "local") return "";
  if (!apiKey) {
    showToast("API key needed", "Paste a Gemini API key or switch provider to Local fallback planner.");
    playSound("error");
    return "";
  }

  setAiLoading(true);
  try {
    const prompt = buildAiPrompt(task, idea);
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.8,
          topP: 0.92,
          maxOutputTokens: 1400
        }
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || `Request failed with ${response.status}`);
    }

    const data = await response.json();
    const text = data?.candidates?.[0]?.content?.parts?.map((part) => part.text || "").join("\n").trim();
    if (!text) throw new Error("The AI response was empty.");
    return text;
  } catch (error) {
    showToast("Live AI failed", "Check the API key, internet access, or provider quota. Local fallback was used.");
    return "";
  } finally {
    setAiLoading(false);
  }
}

function buildAiPrompt(task, idea) {
  const base = `You are an expert event strategist for a hackathon event-ticketing app. Generate original, specific planning output. Do not merely rewrite the user's words. Infer missing details, make practical choices, and format the result clearly for an organiser.\n\nEvent idea:\n${idea.raw}\n\nDetected context:\n- Category: ${idea.category}\n- Audience: ${idea.audience}\n- City: ${idea.city}\n- Format: ${idea.format}\n- Tone: ${idea.tone}\n`;

  if (task === "schedule") {
    return `${base}\nTask: Create a smart run-of-show schedule. Include timings, session names, duration, objective, speaker/host notes, transition buffers, check-in timing, and why the order works. Also include two alternate schedule options for shorter and longer versions.`;
  }

  return `${base}\nTask: Create a complete event kit. Include: 5 original event names, positioning statement, polished event description, target audience, agenda, speaker suggestions, ticket tiers with pricing/capacity suggestions, discount/early-bird strategy, FAQ, refund policy, attendee networking idea, social promo caption, operational checklist, and risk notes. Make it concrete and submission-ready.`;
}

function setAiLoading(isLoading) {
  const generateButton = document.querySelector("#generateDescription");
  const scheduleButton = document.querySelector("#buildSchedule");
  [generateButton, scheduleButton].forEach((button) => {
    if (!button) return;
    button.disabled = isLoading;
  });
  if (isLoading) {
    document.querySelector("#descriptionOutput").textContent = "Calling live AI model... generating original event planning output.";
  }
}

function validateAiIdea(idea) {
  if (!idea.raw || idea.words.length < AI_MIN_WORDS) {
    showToast("Event idea is too short", `Write at least ${AI_MIN_WORDS} words with audience, topic, city, and activities.`);
    updateAiWordCounter();
    return false;
  }
  return true;
}

function updateAiWordCounter() {
  const counter = document.querySelector("#aiWordCounter");
  const input = document.querySelector("#aiBullets");
  if (!counter || !input) return;
  const count = (input.value.trim().match(/[a-z0-9]+/gi) || []).length;
  counter.textContent = `${count} / ${AI_MIN_WORDS} words`;
  counter.classList.toggle("valid", count >= AI_MIN_WORDS);
  counter.classList.toggle("invalid", count > 0 && count < AI_MIN_WORDS);
}

function parseEventIdea() {
  const raw = document.querySelector("#aiBullets").value.trim();
  const lower = raw.toLowerCase();
  const words = lower.match(/[a-z0-9]+/g) || [];
  const has = (...terms) => terms.some((term) => lower.includes(term));
  const cityMatch = raw.match(/\b(Delhi|Mumbai|Bengaluru|Bangalore|Hyderabad|Pune|Chennai|Lucknow|Kolkata|Jaipur|Noida|Gurgaon|Online)\b/i);

  let category = "Community";
  if (has("ai", "prompt", "machine learning", "coding", "developer", "hack", "python", "react")) category = "Tech";
  if (has("design", "figma", "ui", "ux", "creator", "portfolio")) category = "Design";
  if (has("founder", "startup", "business", "pitch", "marketing")) category = "Business";

  let audience = "curious attendees";
  if (has("student", "college", "campus")) audience = "students and early-career builders";
  else if (has("founder", "startup")) audience = "founders, operators, and indie builders";
  else if (has("designer", "creator")) audience = "designers, creators, and portfolio builders";
  else if (has("beginner", "beginners")) audience = "beginners who want a practical starting point";

  let format = "talks + practical activities + networking";
  if (has("workshop", "hands-on", "hands on")) format = "hands-on workshop";
  if (has("panel", "founder panel")) format = `${format}, with a panel discussion`;
  if (has("demo", "showcase")) format = `${format}, plus live demos`;

  const tone = has("premium", "exclusive", "vip") ? "premium and curated" : has("fun", "casual") ? "casual and energetic" : "sharp, useful, and modern";
  const city = cityMatch ? cityMatch[0].replace("Bangalore", "Bengaluru") : "your city";
  const activities = extractActivities(raw);
  return { raw, lower, words, has, category, audience, format, tone, city, activities };
}

function extractActivities(raw) {
  const chunks = raw.split(/[\n.,;]+/).map((item) => item.trim()).filter((item) => item.length > 3);
  const activityWords = ["workshop", "panel", "demo", "network", "talk", "session", "showcase", "pitch", "mentoring", "review"];
  const matches = chunks.filter((chunk) => activityWords.some((word) => chunk.toLowerCase().includes(word)));
  return matches.length ? matches.slice(0, 5) : chunks.slice(0, 4);
}

function suggestTitles(idea) {
  const categoryWord = idea.category === "Tech" ? "Build" : idea.category === "Design" ? "Studio" : idea.category === "Business" ? "Launch" : "Gather";
  return [
    `${categoryWord} Night: ${idea.category} for ${capitalizeAudience(idea.audience)}`,
    `${idea.city} ${idea.category} Sessions`,
    `The Practical ${idea.category} Meetup`,
    `${idea.category} After Hours`
  ];
}

function makeDescription(idea) {
  const activityLine = idea.activities.length
    ? `The program includes ${idea.activities.join(", ").toLowerCase()}.`
    : "The program blends structured sessions, discussion, and networking.";
  return `A ${idea.tone} ${idea.category.toLowerCase()} event for ${idea.audience} in ${idea.city}. ${activityLine} Attendees will leave with practical takeaways, new connections, and a clear next step instead of just passive inspiration.`;
}

function buildAgendaItems(idea) {
  const agenda = ["Check-in and welcome desk", `${idea.category} context-setting keynote`];
  idea.activities.forEach((activity) => agenda.push(capitalize(activity)));
  if (!agenda.some((item) => item.toLowerCase().includes("demo"))) agenda.push("Live demo / showcase block");
  if (!agenda.some((item) => item.toLowerCase().includes("network"))) agenda.push("Curated networking round");
  agenda.push("Closing notes and feedback QR");
  return [...new Set(agenda)].slice(0, 7);
}

function suggestTicketPlan(idea) {
  const affordable = idea.has("student", "affordable", "budget", "college");
  const premium = idea.has("premium", "exclusive", "vip");
  return [
    `Free: ${affordable ? "30-50 seats for access and reach" : "limited community passes"}`,
    `Early Bird: ${affordable ? "Rs. 149-299" : "Rs. 299-499"} with expiry 3-5 days before event`,
    `General: ${affordable ? "Rs. 399-599" : "Rs. 699-999"} based on venue cost`,
    `VIP: ${premium ? "Rs. 1999+ with reserved seating and speaker access" : "Rs. 999-1499 with priority seating"}`
  ];
}

function buildFaqItems(idea) {
  return [
    ["Who should attend?", `Best for ${idea.audience}.`],
    ["What should I bring?", idea.category === "Tech" ? "A laptop is recommended for hands-on sessions." : "Bring a notebook, portfolio, or questions."],
    ["Will there be networking?", "Yes, the schedule includes a dedicated networking block."],
    ["Are refunds allowed?", "Allow refund requests until 24-48 hours before the event."]
  ];
}

function makePromoCaption(idea) {
  return `Step into ${idea.city}'s next ${idea.category.toLowerCase()} room. Learn, meet sharp people, and leave with something useful. Early Bird seats should go live first.`;
}

function capitalize(text) {
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : text;
}

function capitalizeAudience(text) {
  return text.split(" ").slice(0, 4).map(capitalize).join(" ");
}

function copyDescription() {
  const text = document.querySelector("#descriptionOutput").textContent;
  copyText(text, "Generated output copied.");
}

function downloadTicket() {
  const ticket = getTicket(state.selectedTicketId);
  if (!ticket) {
    showToast("No ticket", "Book or select a ticket before downloading.");
    return;
  }
  const event = getEvent(ticket.eventId);
  const content = `EventSphere Ticket

Event: ${event.title}
Date: ${event.date} ${event.time}
Venue: ${event.venue}
Attendee: ${ticket.attendeeName}
Tier: ${ticket.tier}
Ticket Code: ${ticket.code}
Status: ${ticket.checkedIn ? "Checked in" : "Ready for entry"}
`;
  downloadBlob(`${ticket.code}.txt`, content, "text/plain");
  showToast("Ticket downloaded", `${ticket.code}.txt is ready.`);
  playSound("soft");
}

function copyTicketCode() {
  const ticket = getTicket(state.selectedTicketId);
  if (!ticket) {
    showToast("No ticket selected", "Choose a ticket from your wallet first.");
    return;
  }
  copyText(ticket.code, "Ticket code copied for check-in.");
}

function exportCsv() {
  const rows = [
    ["ticket_code", "event", "attendee", "tier", "price_paid", "checked_in"],
    ...state.tickets.map((ticket) => [
      ticket.code,
      getEvent(ticket.eventId)?.title || "Unknown",
      ticket.attendeeName,
      ticket.tier,
      Math.round(ticket.pricePaid),
      ticket.checkedIn ? "yes" : "no"
    ])
  ];
  const csv = rows.map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")).join("\n");
  downloadBlob("eventsphere_registrations.csv", csv, "text/csv");
  showToast("CSV exported", "Registration data downloaded from local state.");
  playSound("soft");
}

function resetDemo() {
  loadDemoEvents();
}

function loadDemoEvents() {
  state.events = structuredClone(defaultEvents).map(ensureEventShape);
  state.tickets = [];
  state.savedEventIds = [];
  state.entryLog = [];
  state.reviews = structuredClone(defaultReviews);
  state.refundRequests = [];
  state.selectedTicketId = null;
  state.notifications = [];
  saveState();
  renderAll();
  showToast("Demo events loaded", "Sample events are now visible for testing and judging.");
  playSound("soft");
}

function showNotifications() {
  if (!state.notifications.length) {
    showToast("No reminders yet", "Use the Remind button on an event card.");
    return;
  }
  const latest = state.notifications[0];
  showToast(latest.title, latest.text);
}

function toggleSound() {
  state.soundEnabled = !state.soundEnabled;
  saveState();
  renderSidebarSignal();
  refreshIcons();
  showToast(state.soundEnabled ? "Sound on" : "Sound off", "Tiny interface sounds are now updated.");
  if (state.soundEnabled) playSound("spark");
}

function copyText(text, message) {
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      showToast("Copied", message);
      playSound("soft");
    }).catch(() => fallbackCopy(text, message));
  } else {
    fallbackCopy(text, message);
  }
}

function fallbackCopy(text, message) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  textarea.remove();
  showToast("Copied", message);
  playSound("soft");
}

function downloadBlob(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function showToast(title, text) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<strong>${escapeHtml(title)}</strong><small>${escapeHtml(text)}</small>`;
  dom.toastHost.appendChild(toast);
  window.setTimeout(() => toast.remove(), 3600);
}

function playSound(type = "soft") {
  if (!state.soundEnabled) return;
  try {
    audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const frequencies = {
      soft: [440, 660],
      spark: [660, 990],
      success: [523, 784],
      error: [180, 120]
    };
    const [start, end] = frequencies[type] || frequencies.soft;
    oscillator.type = type === "error" ? "sawtooth" : "sine";
    oscillator.frequency.setValueAtTime(start, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(end, audioContext.currentTime + 0.12);
    gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.06, audioContext.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.18);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.2);
  } catch {
    // Sound is optional; ignore browser audio restrictions.
  }
}

function makeId(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
}

init();
