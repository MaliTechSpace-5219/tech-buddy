const STORAGE_KEY = "tech_buddy_state_v1";

const DEFAULT_STATE = {
  interests: ["AI & Data", "Fintech", "Software Dev"],
  savedIds: []
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      interests: Array.isArray(parsed.interests) ? parsed.interests : DEFAULT_STATE.interests,
      savedIds: Array.isArray(parsed.savedIds) ? parsed.savedIds : []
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
      const imageMarkup = item.image
        ? `<div class="card-media"><img src="${item.image}" alt="${item.title}" loading="lazy" onerror="this.parentElement.classList.add('is-fallback');this.remove();" /></div>`
        : "";

      return `
        <article class="card">
          ${imageMarkup}
          <div class="card-body">
            <div class="card-meta">
              <span class="tag">${item.category}${isMatch ? " · Matched" : ""}</span>
              <span>${item.source} · ${item.date} · ${item.readTime}</span>
            </div>
            <h3>${item.title}</h3>
            <p class="muted">${item.summary}</p>
          </div>
        </article>
      `;
    })
    .join("");
}

/* Opportunity Card Builder */
function renderOpportunityCard(opp) {
  const isSaved = state.savedIds.includes(opp.id);
  const imageMarkup = opp.image
    ? `<div class="card-media"><img src="${opp.image}" alt="${opp.title}" loading="lazy" onerror="this.parentElement.classList.add('is-fallback');this.remove();" /></div>`
    : "";

  return `
    <article class="card">
      ${imageMarkup}
      <div class="card-body">
        <div class="card-meta">
          <span class="tag">${opp.categoryLabel}</span>
          <span>${opp.mode} · Deadline: ${opp.deadline}</span>
        </div>
        <h3>${opp.title}</h3>
        <p class="muted"><strong>${opp.org}</strong> · ${opp.date}</p>
        <p class="muted">${opp.summary}</p>
        <div class="card-actions">
          <button
            class="btn bookmark-btn ${isSaved ? "is-saved" : ""}"
            data-action="save"
            data-id="${opp.id}"
            aria-label="${isSaved ? "Remove bookmark" : "Bookmark opportunity"}"
            title="${isSaved ? "Saved" : "Save"}"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="${isSaved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
            </svg>
          </button>
        </div>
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
  const savedGrid = document.getElementById("saved-list");
  const savedItems = OPPORTUNITIES.filter((o) => state.savedIds.includes(o.id));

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

  const actionBtn = e.target.closest('[data-action="save"]');
  if (actionBtn) {
    toggleSave(actionBtn.dataset.id);
  }
});

document.getElementById("explore-search").addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderExplore();
});

renderAll();