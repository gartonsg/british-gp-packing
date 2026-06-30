let state = JSON.parse(
  localStorage.getItem("britishGpPackingState") ||
  '{"checked":{},"favourites":{},"reminderSeen":false}'
);

const bagsContainer = document.getElementById("bagsContainer");
const bagTabs = document.getElementById("bagTabs");
const searchInput = document.getElementById("searchInput");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const favouritesList = document.getElementById("favouritesList");
const inventoryList = document.getElementById("inventoryList");

const dashboardSummary = document.getElementById("dashboardSummary");
const dashboardPercent = document.getElementById("dashboardPercent");
const bagProgressCards = document.getElementById("bagProgressCards");
const searchResults = document.getElementById("searchResults");
const lastMinuteList = document.getElementById("lastMinuteList");

function itemId(bag, pocket, item) {
  return `${bag.id}--${pocket.id}--${item.name}`;
}

function saveState() {
  localStorage.setItem("britishGpPackingState", JSON.stringify(state));
  updateProgress();
  renderDashboard();
  renderFavourites();
  renderInventory();
  renderLastMinute();
}

function allItems() {
  const list = [];

  packingData.forEach(bag => {
    bag.pockets.forEach(pocket => {
      pocket.items.forEach(item => {
        list.push({
          ...item,
          bagId: bag.id,
          bagName: bag.name,
          bagIcon: bag.icon,
          bagColour: bag.colour,
          pocketId: pocket.id,
          pocketName: pocket.name,
          pocketIcon: pocket.icon,
          id: itemId(bag, pocket, item)
        });
      });
    });
  });

  return list;
}

function bagItems(bag) {
  const list = [];

  bag.pockets.forEach(pocket => {
    pocket.items.forEach(item => {
      list.push({
        ...item,
        id: itemId(bag, pocket, item),
        pocketName: pocket.name,
        pocketIcon: pocket.icon
      });
    });
  });

  return list;
}

function countBagItems(bag) {
  return bag.pockets.reduce((total, pocket) => total + pocket.items.length, 0);
}

function escapeHtml(text) {
  return String(text ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function safeJsString(text) {
  return String(text).replaceAll("\\", "\\\\").replaceAll("'", "\\'");
}

function getProgress(items) {
  const total = items.length;
  const packed = items.filter(item => state.checked[item.id]).length;
  const percent = total ? Math.round((packed / total) * 100) : 0;

  return { total, packed, percent };
}
function renderApp() {
  bagsContainer.innerHTML = "";
  bagTabs.innerHTML = "";

  packingData.forEach((bag, index) => {
    const tab = document.createElement("button");
    tab.className = "tab" + (index === 0 ? " active" : "");
    tab.textContent = `${bag.icon} ${bag.name}`;
    tab.onclick = () => showBag(index);
    bagTabs.appendChild(tab);

    const bagSection = document.createElement("section");
    bagSection.className = "bag" + (index === 0 ? " active" : "");
    bagSection.dataset.bagIndex = index;
    bagSection.style.setProperty("--bag-colour", bag.colour);

    const progress = getProgress(bagItems(bag));

    bagSection.innerHTML = `
      <div class="bag-hero" style="border-color:${bag.colour}">
        <div class="bag-icon">${bag.icon}</div>
        <div class="bag-title">${escapeHtml(bag.name)}</div>
        <p class="small">${escapeHtml(bag.subtitle || "")}</p>
        <p class="small">${escapeHtml(bag.originalName || "")}</p>

        <div class="bag-mini-progress">
          <div class="bag-mini-fill" id="bag-progress-${bag.id}" style="width:${progress.percent}%"></div>
        </div>
        <p class="small" id="bag-progress-text-${bag.id}">
          ${progress.packed} of ${progress.total} packed — ${progress.percent}%
        </p>
      </div>
    `;

    bag.pockets.forEach(pocket => {
      const pocketEl = document.createElement("div");
      pocketEl.className = "pocket open";

      const itemsHtml = pocket.items.map(item => {
        const id = itemId(bag, pocket, item);
        const checked = state.checked[id] ? "checked" : "";
        const star = state.favourites[id] ? "⭐" : "☆";
        const priorityClass = item.priority === "must-pack" ? "must-pack" : "";

        return `
          <li class="${priorityClass}" data-search="${escapeHtml(`${bag.name} ${bag.originalName} ${pocket.name} ${item.name} ${item.category} ${item.notes}`)}">
            <span class="star" onclick="toggleFavourite('${safeJsString(id)}')">${star}</span>
            <input type="checkbox" ${checked} onchange="toggleChecked('${safeJsString(id)}', this.checked)" />
            <span class="item-name">
              ${item.icon} ${escapeHtml(item.name)}
              ${item.qty > 1 ? `<strong> x${item.qty}</strong>` : ""}
              <span class="location">
                ${bag.icon} ${escapeHtml(bag.name)} → ${pocket.icon} ${escapeHtml(pocket.name)}
              </span>
              <span class="location">
                ${escapeHtml(item.category || "General")} · ${escapeHtml(item.priority || "normal")}
              </span>
              ${item.notes ? `<span class="location">📝 ${escapeHtml(item.notes)}</span>` : ""}
            </span>
          </li>
        `;
      }).join("");

      pocketEl.innerHTML = `
        <div class="pocket-head" onclick="this.parentElement.classList.toggle('open')">
          <strong>${pocket.icon} ${escapeHtml(pocket.name)}</strong>
          <span>${pocket.items.length} items</span>
        </div>
        <div class="pocket-content">
          ${pocket.notes ? `<p class="small" style="padding:0 18px;">📝 ${escapeHtml(pocket.notes)}</p>` : ""}
          <ul>${itemsHtml}</ul>
        </div>
      `;

      bagSection.appendChild(pocketEl);
    });

    bagsContainer.appendChild(bagSection);
  });

  updateProgress();
  renderDashboard();
  renderFavourites();
  renderInventory();
  renderLastMinute();
  runSearch(searchInput.value || "");
  showLastMinuteReminder();
}

function showBag(index) {
  document.querySelectorAll(".bag").forEach(bag => bag.classList.remove("active"));
  document.querySelectorAll(".tab").forEach(tab => tab.classList.remove("active"));

  const selectedBag = document.querySelector(`.bag[data-bag-index="${index}"]`);
  const selectedTab = document.querySelectorAll(".tab")[index];

  if (selectedBag) selectedBag.classList.add("active");
  if (selectedTab) selectedTab.classList.add("active");

  showView("bagsView");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showView(viewId) {
  document.querySelectorAll(".view").forEach(view => view.classList.remove("active"));

  const view = document.getElementById(viewId);
  if (view) view.classList.add("active");

  if (viewId === "searchView") {
    searchInput.focus();
    runSearch(searchInput.value || "");
  }

  if (viewId === "lastMinuteView") {
    renderLastMinute();
  }

  if (viewId === "dashboardView") {
    renderDashboard();
  }
}

function toggleChecked(id, checked) {
  state.checked[id] = checked;
  saveState();
}

function toggleFavourite(id) {
  state.favourites[id] = !state.favourites[id];
  saveState();
  renderApp();
}
function updateProgress() {
  const items = allItems();
  const progress = getProgress(items);

  progressBar.style.width = `${progress.percent}%`;
  progressText.textContent = `Packed ${progress.packed} of ${progress.total} items — ${progress.percent}% complete`;

  packingData.forEach(bag => {
    const progress = getProgress(bagItems(bag));

    const fill = document.getElementById(`bag-progress-${bag.id}`);
    const text = document.getElementById(`bag-progress-text-${bag.id}`);

    if (fill) fill.style.width = `${progress.percent}%`;
    if (text) text.textContent = `${progress.packed} of ${progress.total} packed — ${progress.percent}%`;
  });
}

function renderDashboard() {
  const items = allItems();
  const progress = getProgress(items);
  const remaining = progress.total - progress.packed;

  if (dashboardSummary) {
    dashboardSummary.textContent = `${progress.packed} packed · ${remaining} remaining · ${progress.total} total`;
  }

  if (dashboardPercent) {
    dashboardPercent.textContent = `${progress.percent}%`;
    dashboardPercent.style.background = `conic-gradient(var(--gold) ${progress.percent * 3.6}deg, #333 0deg)`;
  }

  if (!bagProgressCards) return;

  bagProgressCards.innerHTML = packingData.map(bag => {
    const bagProgress = getProgress(bagItems(bag));

    return `
      <div class="progress-card" onclick="showBag(${packingData.indexOf(bag)})">
        <div class="progress-card-head">
          <div>
            <div class="progress-card-title">${bag.icon} ${escapeHtml(bag.name)}</div>
            <div class="small">${escapeHtml(bag.subtitle || "")}</div>
          </div>
          <strong>${bagProgress.percent}%</strong>
        </div>

        <div class="progress-card-bar">
          <div class="progress-card-fill" style="width:${bagProgress.percent}%"></div>
        </div>

        <div class="small" style="margin-top:7px;">
          ${bagProgress.packed} of ${bagProgress.total} packed
        </div>
      </div>
    `;
  }).join("");
}

function renderFavourites() {
  const favouriteItems = allItems().filter(item => state.favourites[item.id]);

  if (!favouritesList) return;

  if (!favouriteItems.length) {
    favouritesList.innerHTML = `
      <div class="pocket open">
        <div class="pocket-content">
          <ul>
            <li>
              <span>⭐</span>
              <span class="item-name">
                No favourites yet
                <span class="location">Tap ☆ beside important items.</span>
              </span>
            </li>
          </ul>
        </div>
      </div>
    `;
    return;
  }

  favouritesList.innerHTML = `
    <div class="pocket open">
      <div class="pocket-head">
        <strong>⭐ Favourite Items</strong>
        <span>${favouriteItems.length} items</span>
      </div>
      <div class="pocket-content">
        <ul>
          ${favouriteItems.map(item => `
            <li class="${item.priority === "must-pack" ? "must-pack" : ""}">
              <span>⭐</span>
              <input type="checkbox" ${state.checked[item.id] ? "checked" : ""} onchange="toggleChecked('${safeJsString(item.id)}', this.checked)" />
              <span class="item-name">
                ${item.icon} ${escapeHtml(item.name)}
                ${item.qty > 1 ? `<strong> x${item.qty}</strong>` : ""}
                <span class="location">${item.bagIcon} ${escapeHtml(item.bagName)} → ${item.pocketIcon} ${escapeHtml(item.pocketName)}</span>
                ${item.notes ? `<span class="location">📝 ${escapeHtml(item.notes)}</span>` : ""}
              </span>
            </li>
          `).join("")}
        </ul>
      </div>
    </div>
  `;
}
function renderInventory() {
  if (!inventoryList) return;

  const items = allItems().sort((a, b) => a.name.localeCompare(b.name));

  inventoryList.innerHTML = `
    <div class="pocket open">
      <div class="pocket-head">
        <strong>📋 Full Inventory</strong>
        <span>${items.length} items</span>
      </div>
      <div class="pocket-content">
        <ul>
          ${items.map(item => `
            <li class="${item.priority === "must-pack" ? "must-pack" : ""}" data-search="${escapeHtml(`${item.bagName} ${item.pocketName} ${item.name} ${item.category} ${item.notes}`)}">
              <span>${state.checked[item.id] ? "✅" : "⬜"}</span>
              <span class="item-name">
                ${item.icon} ${escapeHtml(item.name)}
                ${item.qty > 1 ? `<strong> x${item.qty}</strong>` : ""}
                <span class="location">${item.bagIcon} ${escapeHtml(item.bagName)} → ${item.pocketIcon} ${escapeHtml(item.pocketName)}</span>
                ${item.notes ? `<span class="location">📝 ${escapeHtml(item.notes)}</span>` : ""}
              </span>
            </li>
          `).join("")}
        </ul>
      </div>
    </div>
  `;
}

function renderLastMinute() {
  if (!lastMinuteList) return;

  const items = allItems().filter(item => item.priority === "must-pack");

  if (!items.length) {
    lastMinuteList.innerHTML = `
      <div class="search-card">
        <div class="search-card-icon">✅</div>
        <div class="search-card-main">
          <div class="search-card-title">No last-minute items found</div>
          <div class="search-card-meta">Add items with priority: "must-pack" in bags.js.</div>
        </div>
      </div>
    `;
    return;
  }

  lastMinuteList.innerHTML = items.map(item => `
    <div class="search-card ${state.checked[item.id] ? "" : "must-pack"}">
      <div class="search-card-icon">${state.checked[item.id] ? "✅" : "⚠️"}</div>
      <div class="search-card-main">
        <div class="search-card-title">${item.icon} ${escapeHtml(item.name)}${item.qty > 1 ? ` x${item.qty}` : ""}</div>
        <div class="search-card-meta">${item.bagIcon} ${escapeHtml(item.bagName)} → ${item.pocketIcon} ${escapeHtml(item.pocketName)}</div>
        ${item.notes ? `<div class="search-card-meta">📝 ${escapeHtml(item.notes)}</div>` : ""}
        <button onclick="toggleChecked('${safeJsString(item.id)}', ${!state.checked[item.id]})">
          ${state.checked[item.id] ? "Mark not packed" : "Mark packed"}
        </button>
      </div>
    </div>
  `).join("");
}

function runSearch(query) {
  const q = query.toLowerCase().trim();

  document.querySelectorAll("li").forEach(li => {
    const text = (li.dataset.search || li.textContent).toLowerCase();

    if (!q || text.includes(q)) {
      li.classList.remove("hidden");
      li.classList.toggle("match", Boolean(q));
    } else {
      li.classList.add("hidden");
      li.classList.remove("match");
    }
  });

  renderSearchResults(q);

  if (q) {
    document.querySelectorAll(".pocket").forEach(pocket => pocket.classList.add("open"));
  }
}

function renderSearchResults(q) {
  if (!searchResults) return;

  if (!q) {
    searchResults.innerHTML = `
      <div class="search-card">
        <div class="search-card-icon">🔍</div>
        <div class="search-card-main">
          <div class="search-card-title">Start typing to find something</div>
          <div class="search-card-meta">Try “camera”, “sun cream”, “toothbrush”, “Lucozade”, or “power bank”.</div>
        </div>
      </div>
    `;
    return;
  }

  const matches = allItems().filter(item => {
    const text = `${item.name} ${item.category} ${item.notes} ${item.bagName} ${item.pocketName}`.toLowerCase();
    return text.includes(q);
  });

  if (!matches.length) {
    searchResults.innerHTML = `
      <div class="search-card">
        <div class="search-card-icon">❌</div>
        <div class="search-card-main">
          <div class="search-card-title">No results found</div>
          <div class="search-card-meta">Try a shorter word, like “cable”, “bag”, “towel”, or “wipe”.</div>
        </div>
      </div>
    `;
    return;
  }

  searchResults.innerHTML = matches.map(item => {
    const bagIndex = packingData.findIndex(bag => bag.id === item.bagId);

    return `
      <div class="search-card">
        <div class="search-card-icon">${item.icon}</div>
        <div class="search-card-main">
          <div class="search-card-title">${escapeHtml(item.name)}${item.qty > 1 ? ` x${item.qty}` : ""}</div>
          <div class="search-card-meta">${item.bagIcon} ${escapeHtml(item.bagName)} → ${item.pocketIcon} ${escapeHtml(item.pocketName)}</div>
          <div class="search-card-meta">${escapeHtml(item.category || "General")} · ${escapeHtml(item.priority || "normal")}</div>
          ${item.notes ? `<div class="search-card-meta">📝 ${escapeHtml(item.notes)}</div>` : ""}
          <button onclick="showBag(${bagIndex})">Open Bag</button>
        </div>
      </div>
    `;
  }).join("");
}
function resetPackedOnly() {
  if (!confirm("Reset all packed ticks?")) return;

  state.checked = {};
  saveState();
  renderApp();
}

function clearFavourites() {
  if (!confirm("Clear all favourites?")) return;

  state.favourites = {};
  saveState();
  renderApp();
}

function resetPacking() {
  if (!confirm("Reset all packed ticks, favourites, and reminder status?")) return;

  state = {
    checked: {},
    favourites: {},
    reminderSeen: false
  };

  saveState();
  renderApp();
}

function showLastMinuteReminder() {
  const lastMinuteBag = packingData.find(bag => bag.warning);

  if (!lastMinuteBag || state.reminderSeen) return;

  setTimeout(() => {
    alert(`${lastMinuteBag.reminderTitle}\n\n${lastMinuteBag.reminderMessage}`);
    state.reminderSeen = true;
    saveState();
  }, 900);
}

if (searchInput) {
  searchInput.addEventListener("input", event => {
    runSearch(event.target.value);
  });
}

window.resetPackedOnly = resetPackedOnly;
window.clearFavourites = clearFavourites;
window.resetPacking = resetPacking;
window.showView = showView;
window.showBag = showBag;
window.toggleChecked = toggleChecked;
window.toggleFavourite = toggleFavourite;

renderApp();
