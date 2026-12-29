const STORAGE_KEY = "tech_buddy_state_v1";

const DEFAULT_STATE = {
  interests: ["AI & Data", "Fintech", "Software Dev"],
  savedIds: [],
  reservedIds: []
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      interests: Array.isArray(parsed.interests) ? parsed.interests : DEFAULT_STATE.interests,
      savedIds: Array.isArray(parsed.savedIds) ? parsed.savedIds : [],
      reservedIds: Array.isArray(parsed.reservedIds) ? parsed.reservedIds : []
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

let state = loadState();
let activeFilter = "all";
let searchQuery = "";
let toastTimer = null;

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  updateBadges();
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function updateBadges() {
  document.getElementById("saved-count-badge").textContent = state.savedIds.length;
  document.getElementById("saved-count").textContent = state.savedIds.length;
  document.getElementById("reserved-count").textContent = state.reservedIds.length;
}

/* Navigation */
function setView(viewName) {
  document.querySelectorAll(".view").forEach((el) => {
    el.classList.toggle("active", el.id === `view-${viewName}`);
  });
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === viewName);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* News Feed */
function renderNewsFeed() {
  const grid = document.getElementById("news-grid");
  const subtitle = document.getElementById("feed-subtitle");

  const matching = TECH_NEWS.filter((n) => state.interests.includes(n.category));
  const others = TECH_NEWS.filter((n) => !state.interests.includes(n.category));
  const ordered = [...matching, ...others];

  subtitle.textContent = state.interests.length
    ? `Prioritized for: ${state.interests.join(", ")}`
    : "Showing all stories (set interests in Profile to personalize)";

  grid.innerHTML = ordered
    .map((item) => {
      const isMatch = state.interests.includes(item.category);
      return `
        <article class="card">
          <div class="card-meta">
            <span class="tag">${item.category}${isMatch ? " · Matched" : ""}</span>
            <span>${item.source} · ${item.date} · ${item.readTime}</span>
          </div>
          <h3>${item.title}</h3>
          <p class="muted">${item.summary}</p>
        </article>
      `;
    })
    .join("");
}

/* Opportunity Card Builder */
function renderOpportunityCard(opp, options = {}) {
  const isSaved = state.savedIds.includes(opp.id);
  const isReserved = state.reservedIds.includes(opp.id);
  const canReserve = opp.type === "hackathon" || opp.type === "seminar";

  const reserveLabel = isReserved
    ? "Reserved ✓"
    : opp.type === "hackathon"
      ? "Reserve Spot"
      : "RSVP Event";

  return `
    <article class="card">
      <div class="card-meta">
        <span class="tag">${opp.categoryLabel}</span>
        <span>${opp.mode} · Deadline: ${opp.deadline}</span>
      </div>
      <h3>${opp.title}</h3>
      <p class="muted"><strong>${opp.org}</strong> · ${opp.date}</p>
      <p class="muted">${opp.summary}</p>
      <div class="card-actions">
        <button class="btn ${isSaved ? "btn-reserved" : ""}" data-action="save" data-id="${opp.id}">
          ${isSaved ? "Saved ✓" : "Save"}
        </button>
        ${
          canReserve
            ? `<button class="btn ${isReserved ? "btn-reserved" : "btn-primary"}" data-action="reserve" data-id="${opp.id}">
                ${reserveLabel}
              </button>`
            : ""
        }
        ${
          options.showRemoveReserved && isReserved
            ? `<button class="btn btn-ghost" data-action="reserve" data-id="${opp.id}">Cancel Reservation</button>`
            : ""
        }
      </div>
    </article>
  `;
}

/* Explore View */
function renderExplore() {
  const grid = document.getElementById("explore-grid");
  const q = searchQuery.trim().toLowerCase();

  const filtered = OPPORTUNITIES.filter((opp) => {
    const matchesType = activeFilter === "all" || opp.type === activeFilter;
    const matchesQuery =
      !q ||
      opp.title.toLowerCase().includes(q) ||
      opp.org.toLowerCase().includes(q) ||
      opp.tag.toLowerCase().includes(q) ||
      opp.categoryLabel.toLowerCase().includes(q);
    return matchesType && matchesQuery;
  });

  if (!filtered.length) {
    grid.innerHTML = `<p class="empty-state">No opportunities match your filter or search.</p>`;
    return;
  }

  grid.innerHTML = filtered.map((opp) => renderOpportunityCard(opp)).join("");
}

/* Profile View */
function renderInterests() {
  const container = document.getElementById("interests-container");
  container.innerHTML = ALL_INTERESTS.map((topic) => {
    const active = state.interests.includes(topic);
    return `
      <button class="chip ${active ? "active" : ""}" data-interest="${topic}">
        ${topic}
      </button>
    `;
  }).join("");
}

function renderProfileLists() {
  const reservedGrid = document.getElementById("reserved-list");
  const savedGrid = document.getElementById("saved-list");

  const reservedItems = OPPORTUNITIES.filter((o) => state.reservedIds.includes(o.id));
  const savedItems = OPPORTUNITIES.filter((o) => state.savedIds.includes(o.id));

  reservedGrid.innerHTML = reservedItems.length
    ? reservedItems.map((o) => renderOpportunityCard(o, { showRemoveReserved: true })).join("")
    : `<p class="empty-state">No hackathon or event reservations yet. Open Explore to reserve a spot.</p>`;

  savedGrid.innerHTML = savedItems.length
    ? savedItems.map((o) => renderOpportunityCard(o)).join("")
    : `<p class="empty-state">No saved opportunities yet. Bookmark bursaries, internships, or hackathons in Explore.</p>`;
}

/* Actions */
function toggleSave(id) {
  const opp = OPPORTUNITIES.find((o) => o.id === id);
  if (!opp) return;

  if (state.savedIds.includes(id)) {
    state.savedIds = state.savedIds.filter((x) => x !== id);
    showToast(`Removed "${opp.title}" from saved`);
  } else {
    state.savedIds.push(id);
    showToast(`Saved "${opp.title}"`);
  }
  saveState();
  renderAll();
}

function toggleReserve(id) {
  const opp = OPPORTUNITIES.find((o) => o.id === id);
  if (!opp) return;

  if (state.reservedIds.includes(id)) {
    state.reservedIds = state.reservedIds.filter((x) => x !== id);
    showToast(`Cancelled reservation for "${opp.title}"`);
  } else {
    state.reservedIds.push(id);
    showToast(`Reservation confirmed for "${opp.title}"`);
  }
  saveState();
  renderAll();
}

function toggleInterest(topic) {
  if (state.interests.includes(topic)) {
    state.interests = state.interests.filter((t) => t !== topic);
  } else {
    state.interests.push(topic);
  }
  saveState();
  renderInterests();
  renderNewsFeed();
  showToast("Updated feed interests");
}

function renderAll() {
  updateBadges();
  renderNewsFeed();
  renderExplore();
  renderInterests();
  renderProfileLists();
}

/* Event Listeners */
document.addEventListener("pointerdown", (e) => {
  const control = e.target.closest("button, .chip, .nav-btn");
  if (!control) return;
  control.classList.add("is-pressed");
  window.setTimeout(() => control.classList.remove("is-pressed"), 180);
});

document.addEventListener("click", (e) => {
  const navBtn = e.target.closest("[data-view]");
  if (navBtn) {
    e.preventDefault();
    setView(navBtn.dataset.view);
    return;
  }

  const jumpBtn = e.target.closest("[data-jump]");
  if (jumpBtn) {
    setView(jumpBtn.dataset.jump);
    return;
  }

  const chip = e.target.closest("#filter-bar .chip");
  if (chip) {
    activeFilter = chip.dataset.filter;
    document.querySelectorAll("#filter-bar .chip").forEach((c) => {
      c.classList.toggle("active", c === chip);
    });
    renderExplore();
    return;
  }

  const interestBtn = e.target.closest("[data-interest]");
  if (interestBtn) {
    toggleInterest(interestBtn.dataset.interest);
    return;
  }

  const actionBtn = e.target.closest("[data-action]");
  if (actionBtn) {
    const { action, id } = actionBtn.dataset;
    if (action === "save") toggleSave(id);
    if (action === "reserve") toggleReserve(id);
  }
});

document.getElementById("explore-search").addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderExplore();
});

renderAll();