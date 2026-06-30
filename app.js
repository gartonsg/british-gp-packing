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

function itemId(bag, pocket, item) {
  return `${bag.id}--${pocket.id}--${item.name}`;
}

function saveState() {
  localStorage.setItem("britishGpPackingState", JSON.stringify(state));
  updateProgress();
  renderFavourites();
  renderInventory();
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

function countBagItems(bag) {
  return bag.pockets.reduce((total, pocket) => total + pocket.items.length, 0);
}

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function safeJsString(text) {
  return String(text).replaceAll("\\", "\\\\").replaceAll("'", "\\'");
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

    bagSection.innerHTML = `
      <div class="bag-hero" style="border-color:${bag.colour}">
        <div class="bag-icon">${bag.icon}</div>
        <div class="bag-title">${escapeHtml(bag.name)}</div>
        <p class="small">${escapeHtml(bag.subtitle || "")}</p>
        <p class="small">${escapeHtml(bag.originalName || "")}</p>
        <div class="bag-mini-progress">
          <div class="bag-mini-fill" id="bag-progress-${bag.id}"></div>
        </div>
        <p class="small" id="bag-progress-text-${bag.id}"></p>
      </div>
    `;

    bag.pockets.forEach(pocket => {
      const pocketEl = document.createElement("div");
      pocketEl.className = "pocket open";

      const itemsHtml = pocket.items.map(item => {
        const id = itemId(bag, pocket, item);
        const checked = state.checked[id] ? "checked" : "";
        const star = state.favourites[id] ? "⭐" : "☆";

        return `
          <li data-search="${escapeHtml(`${bag.name} ${bag.originalName} ${pocket.name} ${item.name} ${item.category} ${item.notes}`)}">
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
  renderFavourites();
  renderInventory();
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
  const total = items.length;
  const packed = items.filter(item => state.checked[item.id]).length;
  const percent = total ? Math.round((packed / total) * 100) : 0;

  progressBar.style.width = `${percent}%`;
  progressText.textContent = `Packed ${packed} of ${total} items — ${percent}% complete`;

  packingData.forEach(bag => {
    const bagItems = [];

    bag.pockets.forEach(pocket => {
      pocket.items.forEach(item => {
        bagItems.push({
          id: itemId(bag, pocket, item)
        });
      });
    });

    const bagPacked = bagItems.filter(item => state.checked[item.id]).length;
    const bagPercent = bagItems.length ? Math.round((bagPacked / bagItems.length) * 100) : 0;

    const fill = document.getElementById(`bag-progress-${bag.id}`);
    const text = document.getElementById(`bag-progress-text-${bag.id}`);

    if (fill) fill.style.width = `${bagPercent}%`;
    if (text) text.textContent = `${bagPacked} of ${bagItems.length} packed — ${bagPercent}%`;
  });
}

function renderFavourites() {
  const favouriteItems = allItems().filter(item => state.favourites[item.id]);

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
            <li>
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
            <li data-search="${escapeHtml(`${item.bagName} ${item.pocketName} ${item.name} ${item.category} ${item.notes}`)}">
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

  if (q) {
    document.querySelectorAll(".pocket").forEach(pocket => pocket.classList.add("open"));

    const firstMatch = document.querySelector("li.match");
    if (firstMatch) {
      const bagSection = firstMatch.closest(".bag");

      if (bagSection && !bagSection.classList.contains("active")) {
        const index = Number(bagSection.dataset.bagIndex);
        showBag(index);
      }

      setTimeout(() => {
        firstMatch.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 120);
    }
  }
}

function resetPacking() {
  if (!confirm("Reset all packed ticks and favourites?")) return;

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
  }, 800);
}

searchInput.addEventListener("input", event => {
  runSearch(event.target.value);
});

window.resetPacking = resetPacking;
window.showView = showView;
window.showBag = showBag;
window.toggleChecked = toggleChecked;
window.toggleFavourite = toggleFavourite;

renderApp();