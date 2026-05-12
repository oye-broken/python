// app.js - student implementation
// Required functions:
// formatRupee(n)
// renderMenu(items)
// renderTray()
// addToTray(id)
// removeOne(id)
// removeAll(id)
// clearTray()
// applyFilters()
// resetFilters()
// escapeHtml(s)

// Sample menu data (id must be numeric for tests to call functions with id)
const MENU_ITEMS = [
  { id: 1, name: "Veg Thali", category: "Meals", price: 120 },
  { id: 2, name: "Chicken Biryani", category: "Meals", price: 180 },
  { id: 3, name: "Samosa", category: "Snacks", price: 30 },
  { id: 4, name: "Veg Sandwich", category: "Snacks", price: 70 },
  { id: 5, name: "Cold Coffee", category: "Drinks", price: 60 },
  { id: 6, name: "Masala Chai", category: "Drinks", price: 20 }
];

// Internal tray storage as array of item ids (can contain duplicates)
// We'll store as an array for simple operations and grouping when rendering
let tray = [];

// Utility: format number as ₹<integer>
function formatRupee(n) {
  // Round to integer as tests expect integers with no decimals
  return "₹" + Math.round(Number(n || 0));
}

// Escape HTML to prevent accidental injection when using innerHTML
function escapeHtml(s) {
  if (s === null || s === undefined) return "";
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Renders menu items into #menuGrid as .card elements
function renderMenu(items) {
  const grid = document.getElementById("menuGrid");
  if (!grid) return;
  let html = "";
  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    // Ensure values are escaped when injecting into innerHTML
    html += '<div class="card">';
    html += '<div class="name">' + escapeHtml(it.name) + '</div>';
    html += '<div class="meta">' + escapeHtml(it.category) + '</div>';
    html += '<div class="price">' + formatRupee(it.price) + '</div>';
    // Button label must be exactly "Add" and call addToTray(id) inline
    html += '<div><button onclick="addToTray(' + Number(it.id) + ')">Add</button></div>';
    html += '</div>';
  }
  grid.innerHTML = html;
}

// Render the tray grouped by id into #trayList and compute total into #trayTotal
function renderTray() {
  const list = document.getElementById("trayList");
  const totalEl = document.getElementById("trayTotal");
  if (!list || !totalEl) return;

  if (!tray || tray.length === 0) {
    list.textContent = "Tray is empty";
    totalEl.textContent = formatRupee(0);
    return;
  }

  // Build counts map
  const counts = {};
  for (let i = 0; i < tray.length; i++) {
    const id = tray[i];
    counts[id] = (counts[id] || 0) + 1;
  }

  // Build rows
  let rows = "";
  let total = 0;
  for (const idStr in counts) {
    if (!counts.hasOwnProperty(idStr)) continue;
    const id = Number(idStr);
    const qty = counts[idStr];
    const item = MENU_ITEMS.find(m => Number(m.id) === id);
    if (!item) continue;
    const lineTotal = Math.round(Number(item.price) * qty);
    total += lineTotal;

    // Each row must include the name and 'x <qty>' in the same text so regex /x\s*2/ matches
    rows += '<li class="tray-row">';
    rows += '<div class="left"><span class="tray-name">' + escapeHtml(item.name) + ' x ' + qty + '</span></div>';
    // Controls: − , + , Remove (exact labels), inline onclicks
    rows += '<div class="tray-controls">';
    rows += '<button onclick="removeOne(' + id + ')">−</button>';
    rows += '<button onclick="addToTray(' + id + ')">+</button>';
    rows += '<button onclick="removeAll(' + id + ')">Remove</button>';
    rows += '</div>';
    rows += '</li>';
  }

  list.innerHTML = rows;
  totalEl.textContent = formatRupee(total);
}

// Adds item id to tray and re-renders
function addToTray(id) {
  // ensure numeric id
  const nid = Number(id);
  const exists = MENU_ITEMS.some(m => Number(m.id) === nid);
  if (!exists) return;
  tray.push(nid);
  renderTray();
}

// Remove one quantity of id from tray
function removeOne(id) {
  const nid = Number(id);
  // remove first occurrence
  for (let i = 0; i < tray.length; i++) {
    if (Number(tray[i]) === nid) {
      tray.splice(i, 1);
      break;
    }
  }
  renderTray();
}

// Remove all of an item from tray
function removeAll(id) {
  const nid = Number(id);
  tray = tray.filter(x => Number(x) !== nid);
  renderTray();
}

// Clear the tray completely
function clearTray() {
  tray = [];
  renderTray();
}

// Apply filters and sorting from the selects, then render menu
function applyFilters() {
  const cat = document.getElementById("categorySelect").value;
  const sort = document.getElementById("sortSelect").value;
  let filtered = MENU_ITEMS.slice();

  if (cat && cat !== "ALL") {
    filtered = filtered.filter(it => it.category === cat);
  }

  // Sorting by price numeric value
  if (sort === "PRICE_ASC") {
    filtered.sort(function(a,b){ return Number(a.price) - Number(b.price); });
  } else if (sort === "PRICE_DESC") {
    filtered.sort(function(a,b){ return Number(b.price) - Number(a.price); });
  }

  renderMenu(filtered);
}

// Reset filters to defaults and render full menu
function resetFilters() {
  const catEl = document.getElementById("categorySelect");
  const sortEl = document.getElementById("sortSelect");
  if (catEl) catEl.value = "ALL";
  if (sortEl) sortEl.value = "NONE";
  renderMenu(MENU_ITEMS);
}

// Initialize app on load
(function init(){
  // initial render menu and tray
  renderMenu(MENU_ITEMS);
  renderTray();
})();
