let state = JSON.parse(
  localStorage.getItem("britishGpPackingState") ||
  '{"checked":{},"favourites":{},"reminderSeen":false,"lastMinuteNotifications":true}'
);

const bagsContainer = document.getElementById("bagsContainer");
const bagTabs = document.getElementById("bagTabs");
const searchInput = document.getElementById("searchInput");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const favouritesList = document.getElementById("favouritesList");
const inventoryList = document.getElementById("inventoryList");
const lastMinuteList = document.getElementById("lastMinuteList");

function itemId(bag, pocket, item) {
  return `${bag.id}--${pocket.id}--${item.name}`;
}

function saveState() {
  localStorage.setItem("britishGpPackingState", JSON.stringify(state));
  updateProgress();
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
  return bag.pockets.flatMap(pocket =>
    pocket.items.map(item => ({
      ...item,
      id: itemId(bag, pocket, item)
    }))
  );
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
  if (!Array.isArray(packingData)) {
    bagsContainer.innerHTML = "<p>Could not load bags.js</p>";
    return;
  }

  bagsContainer.innerHTML = "";
  bagTabs.innerHTML = "";

  const allTab = document.createElement("button");
  allTab.className = "tab active";
  allTab.textContent = "📋 All";
  allTab.onclick = showAllBags;
  bagTabs.appendChild(allTab);

  packingData.forEach((bag, index) => {
    const tab = document.createElement("button");
    tab.className = "tab";
    tab.textContent = `${bag.icon} ${bag.name}`;
    tab.onclick = () => showBag(index);
    bagTabs.appendChild(tab);

    const section = document.createElement("section");
    section.className = "bag active";
    section.dataset.bagIndex = index;

    const progress = getProgress(bagItems(bag));

    section.innerHTML = `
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
        const mustPack = item.priority === "must-pack" ? "must-pack" : "";

        return `
          <li class="${mustPack}" data-search="${escapeHtml(`${bag.name} ${bag.originalName} ${pocket.name} ${item.name} ${item.category} ${item.notes}`)}">
            <span class="star" onclick="toggleFavourite('${safeJsString(id)}')">${star}</span>
            <input type="checkbox" ${checked} onchange="toggleChecked('${safeJsString(id)}', this.checked)" />
            <span class="item-name">
              ${item.icon} ${escapeHtml(item.name)}
              ${item.qty > 1 ? `<strong> x${item.qty}</strong>` : ""}
              <span class="location">${bag.icon} ${escapeHtml(bag.name)} → ${pocket.icon} ${escapeHtml(pocket.name)}</span>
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

      section.appendChild(pocketEl);
    });

    bagsContainer.appendChild(section);
  });

  updateProgress();
  renderFavourites();
  renderInventory();
  renderLastMinute();
  setNotificationToggle();
  showLastMinuteReminder();
}

function showAllBags() {
  document.querySelectorAll(".bag").forEach(bag => bag.classList.add("active"));
  document.querySelectorAll(".tab").forEach(tab => tab.classList.remove("active"));
  document.querySelectorAll(".tab")[0]?.classList.add("active");
  showView("bagsView");
}

function showBag(index) {
  document.querySelectorAll(".bag").forEach(bag => bag.classList.remove("active"));
  document.querySelectorAll(".tab").forEach(tab => tab.classList.remove("active"));

  document.querySelector(`.bag[data-bag-index="${index}"]`)?.classList.add("active");
  document.querySelectorAll(".tab")[index + 1]?.classList.add("active");

  showView("bagsView");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showView(viewId) {
  document.querySelectorAll(".view").forEach(view => view.classList.remove("active"));
  document.getElementById(viewId)?.classList.add("active");

  if (viewId === "lastMinuteView") renderLastMinute();
}

function toggleChecked(id, checked) {
  state.checked[id] = checked;
  saveState();
}

function toggleFavourite(id) {
  state.favourites[id] = !state.favourites[id];
  saveState();
  renderApp();
  runSearch(searchInput.value || "");
}

function updateProgress() {
  const progress = getProgress(allItems());

  progressBar.style.width = `${progress.percent}%`;
  progressText.textContent = `Packed ${progress.packed} of ${progress.total} items — ${progress.percent}% complete`;

  packingData.forEach(bag => {
    const bagProgress = getProgress(bagItems(bag));
    const fill = document.getElementById(`bag-progress-${bag.id}`);
    const text = document.getElementById(`bag-progress-text-${bag.id}`);

    if (fill) fill.style.width = `${bagProgress.percent}%`;
    if (text) text.textContent = `${bagProgress.packed} of ${bagProgress.total} packed — ${bagProgress.percent}%`;
  });
}

function renderFavourites() {
  if (!favouritesList) return;

  const items = allItems().filter(item => state.favourites[item.id]);

  favouritesList.innerHTML = `
    <div class="pocket open">
      <div class="pocket-head">
        <strong>⭐ Favourite Items</strong>
        <span>${items.length} items</span>
      </div>
      <div class="pocket-content">
        <ul>
          ${
            items.length
              ? items.map(item => `
                <li>
                  <span>⭐</span>
                  <input type="checkbox" ${state.checked[item.id] ? "checked" : ""} onchange="toggleChecked('${safeJsString(item.id)}', this.checked)" />
                  <span class="item-name">
                    ${item.icon} ${escapeHtml(item.name)}
                    ${item.qty > 1 ? `<strong> x${item.qty}</strong>` : ""}
                    <span class="location">${item.bagIcon} ${escapeHtml(item.bagName)} → ${item.pocketIcon} ${escapeHtml(item.pocketName)}</span>
                  </span>
                </li>
              `).join("")
              : `<li>No favourites yet.</li>`
          }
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
            <li>
              <span>${state.checked[item.id] ? "✅" : "⬜"}</span>
              <span class="item-name">
                ${item.icon} ${escapeHtml(item.name)}
                ${item.qty > 1 ? `<strong> x${item.qty}</strong>` : ""}
                <span class="location">${item.bagIcon} ${escapeHtml(item.bagName)} → ${item.pocketIcon} ${escapeHtml(item.pocketName)}</span>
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

  lastMinuteList.innerHTML = `
    <div class="pocket open">
      <div class="pocket-head">
        <strong>⚠️ Last-Minute Items</strong>
        <span>${items.length} items</span>
      </div>
      <div class="pocket-content">
        <ul>
          ${items.map(item => `
            <li class="${state.checked[item.id] ? "" : "must-pack"}">
              <span>${state.checked[item.id] ? "✅" : "⚠️"}</span>
              <input type="checkbox" ${state.checked[item.id] ? "checked" : ""} onchange="toggleChecked('${safeJsString(item.id)}', this.checked)" />
              <span class="item-name">
                ${item.icon} ${escapeHtml(item.name)}
                <span class="location">${item.bagIcon} ${escapeHtml(item.bagName)} → ${item.pocketIcon} ${escapeHtml(item.pocketName)}</span>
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
    const match = !q || text.includes(q);

    li.classList.toggle("hidden", !match);
    li.classList.toggle("match", Boolean(q && match));
  });

  if (q) {
    showAllBags();
    document.querySelectorAll(".pocket").forEach(pocket => pocket.classList.add("open"));

    const firstMatch = document.querySelector("li.match");
    if (firstMatch) {
      setTimeout(() => {
        firstMatch.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 80);
    }
  }
}

function toggleLastMinuteNotifications(enabled) {
  state.lastMinuteNotifications = enabled;
  saveState();
}

function testLastMinuteReminder() {
  const bag = packingData.find(bag => bag.warning);
  if (!bag) return alert("No last-minute reminder found.");
  alert(`${bag.reminderTitle}\n\n${bag.reminderMessage}`);
}

function showLastMinuteReminder() {
  const bag = packingData.find(bag => bag.warning);

  if (!bag) return;
  if (state.reminderSeen) return;
  if (state.lastMinuteNotifications === false) return;

  setTimeout(() => {
    alert(`${bag.reminderTitle}\n\n${bag.reminderMessage}`);
    state.reminderSeen = true;
    saveState();
  }, 900);
}

function setNotificationToggle() {
  const toggle = document.getElementById("lastMinuteNotificationsToggle");
  if (toggle) toggle.checked = state.lastMinuteNotifications !== false;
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
    reminderSeen: false,
    lastMinuteNotifications: true
  };

  saveState();
  renderApp();
}

searchInput.addEventListener("input", event => {
  runSearch(event.target.value);
});

window.showAllBags = showAllBags;
window.showBag = showBag;
window.showView = showView;
window.toggleChecked = toggleChecked;
window.toggleFavourite = toggleFavourite;
window.resetPackedOnly = resetPackedOnly;
window.clearFavourites = clearFavourites;
window.resetPacking = resetPacking;
window.toggleLastMinuteNotifications = toggleLastMinuteNotifications;
window.testLastMinuteReminder = testLastMinuteReminder;

renderApp();