const DEFAULT_MENU = [
  { id: 1, name: "Ugali", cat: "meals", price: 30, img: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=500&q=80", desc: "Classic white maize ugali - soft and fresh.", bg: "#FFF8E1" },
  { id: 2, name: "Chapati", cat: "meals", price: 30, img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=500&q=80", desc: "Soft layered East African flatbread.", bg: "#FFF3E0" },
  { id: 3, name: "Sukuma Wiki", cat: "meals", price: 40, img: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=500&q=80", desc: "Sauteed greens with onions and tomatoes.", bg: "#E8F5E9" },
  { id: 4, name: "Beef Stew", cat: "meals", price: 120, img: "https://images.unsplash.com/photo-1574653853027-5382a3d23a15?auto=format&fit=crop&w=500&q=80", desc: "Slow-braised beef in rich sauce.", bg: "#FBE9E7" },
  { id: 5, name: "Fried Chicken", cat: "meals", price: 180, img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80", desc: "Golden crispy fried chicken.", bg: "#FFF9C4" },
  { id: 6, name: "Chips (Fries)", cat: "meals", price: 80, img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=500&q=80", desc: "Freshly cut and deep-fried chips.", bg: "#FFFDE7" },
  { id: 7, name: "Pilau", cat: "meals", price: 160, img: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=500&q=80", desc: "Fragrant spiced rice with beef.", bg: "#FFF3E0" },
  { id: 8, name: "Rice (Plain)", cat: "meals", price: 50, img: "https://images.unsplash.com/photo-1536304993881-ff86e0c9ef1d?auto=format&fit=crop&w=500&q=80", desc: "Fluffy steamed white rice.", bg: "#F5F5F5" },
  { id: 9, name: "Githeri", cat: "meals", price: 80, img: "https://images.unsplash.com/photo-1515543237350-b3ecd3d4c6e7?auto=format&fit=crop&w=500&q=80", desc: "Maize and beans slow cooked with spices.", bg: "#F3E5F5" },
  { id: 10, name: "Boiled Egg", cat: "snacks", price: 20, img: "https://images.unsplash.com/photo-1518569656558-1f25e69d2fd4?auto=format&fit=crop&w=500&q=80", desc: "Hard-boiled egg, lightly salted.", bg: "#FFFDE7" },
  { id: 11, name: "Samosa", cat: "snacks", price: 30, img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=500&q=80", desc: "Crispy pastry with spiced filling.", bg: "#FFF3E0" },
  { id: 12, name: "Mandazi", cat: "snacks", price: 20, img: "https://images.unsplash.com/photo-1556217477-d325251ece38?auto=format&fit=crop&w=500&q=80", desc: "Light East African doughnuts.", bg: "#FFF9C4" },
  { id: 13, name: "Bhajia", cat: "snacks", price: 60, img: "https://images.unsplash.com/photo-1606491956391-c89b08934f2b?auto=format&fit=crop&w=500&q=80", desc: "Crispy spiced potato fritters.", bg: "#FFF8E1" },
  { id: 14, name: "Chai (Tea)", cat: "drinks", price: 30, img: "https://images.unsplash.com/photo-1563822249548-9a72b6353cd1?auto=format&fit=crop&w=500&q=80", desc: "Kenyan masala chai with milk.", bg: "#FBE9E7" },
  { id: 15, name: "Black Coffee", cat: "drinks", price: 50, img: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=500&q=80", desc: "Fresh brewed Kenyan coffee.", bg: "#EFEBE9" },
  { id: 16, name: "Fresh Juice", cat: "drinks", price: 80, img: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=500&q=80", desc: "Fresh juice: mango, passion or watermelon.", bg: "#FFF9C4" },
  { id: 17, name: "Soda (500ml)", cat: "drinks", price: 60, img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=500&q=80", desc: "Chilled soft drink.", bg: "#FCE4EC" },
  { id: 18, name: "Bottled Water", cat: "drinks", price: 30, img: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=500&q=80", desc: "500ml chilled mineral water.", bg: "#E3F2FD" }
];

const STORAGE_KEYS = {
  menu: "sironi_menu",
  orders: "sironi_orders",
  orderNum: "sironi_order_num",
  tracked: "sironi_tracked_order"
};

const STEP_ORDER = ["pending", "preparing", "ready", "completed"];
const STATUS_LABEL = {
  pending: "Pending",
  preparing: "Preparing",
  ready: "Ready",
  completed: "Completed"
};

const APP_MODE = document.body.dataset.app;
let menu = loadMenu();
let orders = loadOrders();
let orderNum = loadOrderNum();
let cart = {};
let activeCat = "all";
let lastKnownStatus = null;
let pickedMenuImage = "";
let menuSearchTerm = "";
let editingMenuId = null;
let pickedImageCleared = false;
let staffMenuSearchTerm = "";
let staffAvailabilityFilter = "all";
const BUILTIN_CATEGORIES = ["meals", "snacks", "drinks", "desserts", "sides", "specials"];

function safeParse(value, fallback) {
  try {
    return JSON.parse(value);
  } catch (error) {
    return fallback;
  }
}

function loadMenu() {
  const stored = safeParse(localStorage.getItem(STORAGE_KEYS.menu), null);
  if (Array.isArray(stored) && stored.length) return stored;
  localStorage.setItem(STORAGE_KEYS.menu, JSON.stringify(DEFAULT_MENU));
  return [...DEFAULT_MENU];
}

function loadOrders() {
  const stored = safeParse(localStorage.getItem(STORAGE_KEYS.orders), null);
  if (Array.isArray(stored)) return stored;
  localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify([]));
  return [];
}

function loadOrderNum() {
  const stored = Number(localStorage.getItem(STORAGE_KEYS.orderNum));
  const initial = Number.isFinite(stored) && stored > 100 ? stored : 100;
  localStorage.setItem(STORAGE_KEYS.orderNum, String(initial));
  return initial;
}

function saveMenu() {
  localStorage.setItem(STORAGE_KEYS.menu, JSON.stringify(menu));
}

function saveOrders() {
  localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
}

function saveOrderNum() {
  localStorage.setItem(STORAGE_KEYS.orderNum, String(orderNum));
}

function formatCategory(cat) {
  return cat
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function go(name) {
  if (APP_MODE !== "customer") return;
  document.querySelectorAll(".page").forEach((page) => page.classList.remove("on"));
  const targetPage = document.getElementById("page-" + name);
  if (targetPage) targetPage.classList.add("on");
  document.querySelectorAll(".nl").forEach((tab) => tab.classList.remove("on"));
  const targetTab = document.getElementById("nl-" + name);
  if (targetTab) targetTab.classList.add("on");

  if (name === "menu") renderMenu();
  if (name === "checkout") renderCheckout();

  closeCart();
  window.scrollTo(0, 0);
}

function renderCategoryPills() {
  if (APP_MODE !== "customer") return;
  menu = loadMenu();
  const wrap = document.getElementById("cat-pills");
  if (!wrap) return;
  const categories = [...new Set(menu.map((item) => item.cat))].sort();
  const allCategories = ["all", ...categories];
  wrap.innerHTML = allCategories
    .map((cat) => {
      const active = activeCat === cat ? "on" : "";
      const label = cat === "all" ? "All Items" : formatCategory(cat);
      return `<button class="cp ${active}" onclick="filterCat('${cat}')">${label}</button>`;
    })
    .join("");
}

function filterCat(cat) {
  activeCat = cat;
  renderCategoryPills();
  renderMenu();
}

function renderMenu() {
  if (APP_MODE !== "customer") return;
  menu = loadMenu();
  const grid = document.getElementById("food-grid");
  if (!grid) return;
  const normalizedTerm = menuSearchTerm.trim().toLowerCase();
  const categoryItems = activeCat === "all" ? menu : menu.filter((item) => item.cat === activeCat);
  const items = !normalizedTerm
    ? categoryItems
    : categoryItems.filter((item) => {
      const haystack = `${item.name} ${item.desc || ""} ${item.cat}`.toLowerCase();
      return haystack.includes(normalizedTerm);
    });

  updateSearchSuggestions();
  updateSearchNote(normalizedTerm, items);

  if (!items.length) {
    grid.innerHTML = "<div class='kb-empty'><span>•</span>No menu items found.</div>";
    return;
  }

  grid.innerHTML = items
    .map((item) => {
      const qty = cart[item.id] ? cart[item.id].qty : 0;
      const ctrl =
        item.available === false
          ? `<button class="add-c sold-out" disabled>Sold Out</button>`
          : qty === 0
          ? `<button class="add-c" onclick="addItem(${item.id})">+</button>`
          : `<div class="qty-row">
              <button class="qb" onclick="changeQty(${item.id},-1)">-</button>
              <span class="qn">${qty}</span>
              <button class="qb" onclick="changeQty(${item.id},1)">+</button>
            </div>`;

      return `<div class="fc">
        <div class="fc-img" style="background:${item.bg || "#f0ebe2"}">
          <img src="${item.img || ""}" alt="${item.name}" loading="lazy"
               onerror="this.style.display='none';this.parentNode.querySelector('.fc-fb').style.display='flex'">
          <div class="fc-fb">No Image</div>
          <span class="fc-tag">${formatCategory(item.cat)}</span>
          ${item.available === false ? `<span class="fc-tag fc-tag-out">Sold Out</span>` : ""}
        </div>
        <div class="fc-body">
          <div class="fc-name">${item.name}</div>
          <div class="fc-desc">${item.desc || "Freshly prepared at Sironi."}</div>
          <div class="fc-row">
            <div class="fc-price">KSh ${item.price} <sub>/ item</sub></div>
            ${ctrl}
          </div>
        </div>
      </div>`;
    })
    .join("");
}

function updateSearchSuggestions() {
  if (APP_MODE !== "customer") return;
  const datalist = document.getElementById("menu-suggestions");
  if (!datalist) return;

  datalist.innerHTML = menu
    .slice()
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((item) => `<option value="${item.name}"></option>`)
    .join("");
}

function getSearchSuggestions(term) {
  const q = term.toLowerCase();
  const ranked = menu
    .map((item) => {
      const name = item.name.toLowerCase();
      let score = 0;
      if (name.startsWith(q)) score += 3;
      if (name.includes(q)) score += 2;
      if ((item.cat || "").toLowerCase().includes(q)) score += 1;
      return { name: item.name, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name))
    .slice(0, 3)
    .map((entry) => entry.name);
  return ranked;
}

function updateSearchNote(term, filteredItems) {
  if (APP_MODE !== "customer") return;
  const note = document.getElementById("menu-search-note");
  if (!note) return;
  if (!term) {
    note.textContent = "";
    return;
  }

  if (filteredItems.length) {
    note.textContent = `${filteredItems.length} item${filteredItems.length > 1 ? "s" : ""} found for \"${term}\".`;
    return;
  }

  const suggestions = getSearchSuggestions(term);
  note.textContent = suggestions.length
    ? `\"${term}\" is not in the menu. Try: ${suggestions.join(", ")}.`
    : `\"${term}\" is not in the menu yet.`;
}

function onMenuSearchInput(value) {
  if (APP_MODE !== "customer") return;
  menuSearchTerm = value || "";
  renderMenu();
}

function quickAddByName(name) {
  const found = menu.find((item) => item.name.toLowerCase() === name.toLowerCase());
  if (!found) return;
  addItem(found.id);
}

function addItem(id) {
  if (APP_MODE !== "customer") return;
  menu = loadMenu();
  const item = menu.find((entry) => entry.id === id);
  if (!item) return;
  if (item.available === false) {
    showToast(item.name + " is sold out");
    return;
  }
  if (!cart[id]) cart[id] = { item, qty: 0 };
  cart[id].qty += 1;
  syncCart();
  renderMenu();
  showToast(item.name + " added");
}

function changeQty(id, delta) {
  if (APP_MODE !== "customer") return;
  if (!cart[id]) return;
  cart[id].qty += delta;
  if (cart[id].qty <= 0) delete cart[id];
  syncCart();
  renderMenu();
}

function syncCart() {
  if (APP_MODE !== "customer") return;

  const badge = document.getElementById("cbadge");
  const dsub = document.getElementById("dsub");
  const ditems = document.getElementById("d-items");
  const dfoot = document.getElementById("d-foot");
  const dsubTotal = document.getElementById("d-sub");
  const dtotal = document.getElementById("d-tot");

  if (!badge || !dsub || !ditems || !dfoot || !dsubTotal || !dtotal) return;

  const entries = Object.values(cart);
  const count = entries.reduce((sum, entry) => sum + entry.qty, 0);
  const subtotal = entries.reduce((sum, entry) => sum + entry.qty * entry.item.price, 0);

  badge.textContent = count;
  dsub.textContent = count === 0 ? "No items yet" : `${count} item${count > 1 ? "s" : ""}`;

  if (!entries.length) {
    ditems.innerHTML = "<div class='cart-empty'><span>🛒</span><p>Your cart is empty.<br>Browse the menu to get started.</p></div>";
    dfoot.style.display = "none";
    return;
  }

  ditems.innerHTML = entries
    .map(({ item, qty }) => {
      return `<div class="ci">
        <div class="ci-thumb">
          <img src="${item.img || ""}" alt="${item.name}" onerror="this.style.display='none';this.parentNode.textContent='No image'">
        </div>
        <div class="ci-info"><div class="ci-name">${item.name}</div><div class="ci-unit">KSh ${item.price} each</div></div>
        <div class="ci-r">
          <div class="ci-tot">KSh ${item.price * qty}</div>
          <div class="ci-ctrl">
            <button class="cb" onclick="changeQty(${item.id},-1)">-</button>
            <span class="cq">${qty}</span>
            <button class="cb" onclick="changeQty(${item.id},1)">+</button>
          </div>
        </div>
      </div>`;
    })
    .join("");

  dfoot.style.display = "block";
  dsubTotal.textContent = `KSh ${subtotal}`;
  dtotal.textContent = `KSh ${subtotal + 20}`;
}

function openCart() {
  if (APP_MODE !== "customer") return;
  const drawer = document.getElementById("drawer");
  const scrim = document.getElementById("scrim");
  if (!drawer || !scrim) return;
  drawer.classList.add("on");
  scrim.classList.add("on");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  if (APP_MODE !== "customer") return;
  const drawer = document.getElementById("drawer");
  const scrim = document.getElementById("scrim");
  if (!drawer || !scrim) return;
  drawer.classList.remove("on");
  scrim.classList.remove("on");
  document.body.style.overflow = "";
}

function doCheckout() {
  if (APP_MODE !== "customer") return;
  if (!Object.keys(cart).length) {
    showToast("Add items first");
    return;
  }
  closeCart();
  go("checkout");
}

function renderCheckout() {
  if (APP_MODE !== "customer") return;
  const entries = Object.values(cart);
  const subtotal = entries.reduce((sum, entry) => sum + entry.qty * entry.item.price, 0);
  const list = document.getElementById("co-items");
  const subEl = document.getElementById("co-sub");
  const totalEl = document.getElementById("co-tot");
  if (!list || !subEl || !totalEl) return;

  list.innerHTML = entries
    .map(({ item, qty }) => {
      return `<div class="sl">
        <div><div class="sl-n">${item.name}</div><div class="sl-q">x ${qty}</div></div>
        <div class="sl-p">KSh ${item.price * qty}</div>
      </div>`;
    })
    .join("");

  subEl.textContent = `KSh ${subtotal}`;
  totalEl.textContent = `KSh ${subtotal + 20}`;
}

function placeOrder() {
  if (APP_MODE !== "customer") return;

  const fn = document.getElementById("fn").value.trim();
  const ln = document.getElementById("ln").value.trim();
  const ph = document.getElementById("ph").value.trim();

  if (!fn || !ln || !ph) {
    showToast("Fill in name and phone");
    return;
  }

  if (!Object.keys(cart).length) {
    showToast("Cart is empty");
    return;
  }

  const entries = Object.values(cart);
  const subtotal = entries.reduce((sum, entry) => sum + entry.qty * entry.item.price, 0);
  const nowIso = new Date().toISOString();

  orderNum += 1;
  saveOrderNum();

  const number = "#SR-" + orderNum;
  const order = {
    id: number,
    customer: fn + " " + ln,
    phone: ph,
    studentId: document.getElementById("sid").value.trim(),
    notes: document.getElementById("notes").value.trim(),
    items: entries.map(({ item, qty }) => ({
      name: item.name,
      qty,
      price: item.price,
      total: qty * item.price
    })),
    subtotal,
    total: subtotal + 20,
    status: "pending",
    time: new Date().toLocaleTimeString("en-KE", { hour: "2-digit", minute: "2-digit" }),
    updatedAt: nowIso,
    history: [{ status: "pending", at: nowIso }]
  };

  orders.unshift(order);
  saveOrders();
  localStorage.setItem(STORAGE_KEYS.tracked, order.id);

  cart = {};
  syncCart();
  ["fn", "ln", "ph", "sid", "notes"].forEach((id) => {
    document.getElementById(id).value = "";
  });

  document.getElementById("conf-num").textContent = order.id;
  go("confirm");
}

function normalizeOrderId(value) {
  if (!value) return "";
  const trimmed = value.trim().toUpperCase();
  if (trimmed.startsWith("#SR-")) return trimmed;
  if (trimmed.startsWith("SR-")) return "#" + trimmed;
  if (/^\d+$/.test(trimmed)) return "#SR-" + trimmed;
  return trimmed;
}

function trackOrder() {
  if (APP_MODE !== "customer") return;
  orders = loadOrders();

  const input = document.getElementById("track-id");
  const raw = input ? input.value : "";
  const id = normalizeOrderId(raw);
  const order = orders.find((entry) => entry.id.toUpperCase() === id);

  const stateEl = document.getElementById("track-state");
  const emptyEl = document.getElementById("track-empty");

  if (!order) {
    if (stateEl) stateEl.style.display = "none";
    if (emptyEl) emptyEl.textContent = id ? "No order found with that number yet." : "Enter an order number to start tracking.";
    return;
  }

  localStorage.setItem(STORAGE_KEYS.tracked, order.id);
  renderTrackedOrder(order);
  showToast("Tracking " + order.id);
}

function renderTrackedOrder(order) {
  const stateEl = document.getElementById("track-state");
  const emptyEl = document.getElementById("track-empty");
  const numberEl = document.getElementById("track-number");
  const badgeEl = document.getElementById("track-badge");
  const metaEl = document.getElementById("track-meta");

  if (!stateEl || !emptyEl || !numberEl || !badgeEl || !metaEl) return;

  stateEl.style.display = "block";
  emptyEl.textContent = "";
  numberEl.textContent = order.id;
  badgeEl.textContent = STATUS_LABEL[order.status] || order.status;
  badgeEl.className = "track-badge st-" + order.status;

  STEP_ORDER.forEach((step, index) => {
    const node = document.getElementById("step-" + step);
    if (!node) return;
    node.classList.remove("on");
    const reached = STEP_ORDER.indexOf(order.status) >= index;
    if (reached) node.classList.add("on");
  });

  const lastUpdate = order.updatedAt ? new Date(order.updatedAt) : null;
  const lastText = lastUpdate ? lastUpdate.toLocaleTimeString("en-KE", { hour: "2-digit", minute: "2-digit" }) : order.time;
  metaEl.textContent = "Last update: " + lastText;
  lastKnownStatus = order.status;
}

function checkTrackedOrderChanges() {
  if (APP_MODE !== "customer") return;
  const tracked = localStorage.getItem(STORAGE_KEYS.tracked);
  if (!tracked) return;

  orders = loadOrders();
  const order = orders.find((entry) => entry.id === tracked);
  if (!order) return;

  if (lastKnownStatus && order.status !== lastKnownStatus) {
    showToast("Order " + order.id + " is now " + (STATUS_LABEL[order.status] || order.status));
  }

  renderTrackedOrder(order);
}

function statusAction(status, id) {
  if (status === "pending") return `<button class="oa a-prep" onclick="setStatus('${id}','preparing')">Start Preparing</button>`;
  if (status === "preparing") return `<button class="oa a-rdy" onclick="setStatus('${id}','ready')">Mark Ready</button>`;
  if (status === "ready") return `<button class="oa a-done" onclick="setStatus('${id}','completed')">Collected ✓</button>`;
  return "";
}

function oCard(order) {
  const badgeClass = {
    pending: "b-pend",
    preparing: "b-prep",
    ready: "b-rdy",
    completed: "b-done"
  };

  return `<div class="oc">
    <div class="oc-hd">
      <div>
        <div class="oc-id">${order.id}</div>
        <div class="oc-t">Placed ${order.time}</div>
        <div class="oc-cust">👤 ${order.customer} · ${order.phone}</div>
      </div>
      <span class="badge ${badgeClass[order.status]}">${STATUS_LABEL[order.status] || order.status}</span>
    </div>
    <div class="oc-body">
      <ul class="oc-items">
        ${order.items.map((item) => `<li><span>${item.name} x${item.qty}</span><span>KSh ${item.total}</span></li>`).join("")}
      </ul>
      ${order.notes ? `<div class="oc-note">📝 ${order.notes}</div>` : ""}
    </div>
    <div class="oc-ft">
      <div class="oc-total">KSh ${order.total}</div>
      ${statusAction(order.status, order.id)}
    </div>
  </div>`;
}

function renderStaff() {
  if (APP_MODE !== "staff") return;
  orders = loadOrders();

  const clock = document.getElementById("sclock");
  if (clock) {
    const now = new Date();
    clock.textContent =
      now.toLocaleDateString("en-KE", { weekday: "long", day: "numeric", month: "long" }) +
      " · " +
      now.toLocaleTimeString("en-KE", { hour: "2-digit", minute: "2-digit" });
  }

  const counts = { pending: 0, preparing: 0, ready: 0, completed: 0 };
  orders.forEach((order) => {
    if (counts[order.status] !== undefined) counts[order.status] += 1;
  });

  const statMap = [
    ["st-p", counts.pending],
    ["st-pr", counts.preparing],
    ["st-r", counts.ready],
    ["st-a", orders.length],
    ["kc-p", counts.pending],
    ["kc-pr", counts.preparing],
    ["kc-r", counts.ready]
  ];

  statMap.forEach(([id, value]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(value);
  });

  const columns = {
    pending: document.getElementById("k-pend"),
    preparing: document.getElementById("k-prep"),
    ready: document.getElementById("k-rdy")
  };

  Object.keys(columns).forEach((status) => {
    const node = columns[status];
    if (!node) return;
    const subset = orders.filter((order) => order.status === status);
    node.innerHTML = subset.length
      ? subset.map((order) => oCard(order)).join("")
      : `<div class="kb-empty"><span>📋</span>No ${status} orders</div>`;
  });

  const completed = orders.filter((order) => order.status === "completed");
  const section = document.getElementById("comp-sec");
  const grid = document.getElementById("k-done");
  if (section && grid) {
    section.style.display = completed.length ? "block" : "none";
    grid.innerHTML = completed.map((order) => oCard(order)).join("");
  }

  renderStaffMenuList();
}

function setStatus(id, status) {
  if (APP_MODE !== "staff") return;
  orders = loadOrders();
  const order = orders.find((entry) => entry.id === id);
  if (!order) return;

  order.status = status;
  order.updatedAt = new Date().toISOString();
  if (!Array.isArray(order.history)) order.history = [];
  order.history.push({ status, at: order.updatedAt });

  saveOrders();
  renderStaff();
  showToast(id + " -> " + (STATUS_LABEL[status] || status));
}

function clearCompletedOrders() {
  if (APP_MODE !== "staff") return;
  if (!window.confirm("Clear completed orders?")) return;
  orders = loadOrders().filter((order) => order.status !== "completed");
  saveOrders();
  renderStaff();
  showToast("Completed orders cleared");
}

function toggleCustomCategory(value) {
  if (APP_MODE !== "staff") return;
  const wrap = document.getElementById("mf-custom-wrap");
  if (!wrap) return;
  wrap.style.display = value === "other" ? "block" : "none";
}

function renderPickedImagePreview(src) {
  const preview = document.getElementById("menu-img-preview");
  const image = document.getElementById("menu-img-preview-img");
  if (!preview || !image) return;

  if (!src) {
    preview.style.display = "none";
    image.removeAttribute("src");
    return;
  }

  image.src = src;
  preview.style.display = "flex";
}

function handleMenuImagePick(event) {
  if (APP_MODE !== "staff") return;
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    showToast("Please choose an image file");
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    pickedMenuImage = String(reader.result || "");
    pickedImageCleared = false;
    renderPickedImagePreview(pickedMenuImage);
  };
  reader.onerror = () => showToast("Could not read selected image");
  reader.readAsDataURL(file);
}

function clearPickedImage() {
  if (APP_MODE !== "staff") return;
  pickedMenuImage = "";
  pickedImageCleared = true;
  const fileInput = document.getElementById("mf-file");
  if (fileInput) fileInput.value = "";
  renderPickedImagePreview("");
}

function resetMenuForm() {
  if (APP_MODE !== "staff") return;

  ["mf-name", "mf-price", "mf-category", "mf-custom", "mf-desc", "mf-file"].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (el.tagName === "SELECT") {
      el.selectedIndex = 0;
    } else {
      el.value = "";
    }
  });

  editingMenuId = null;
  pickedMenuImage = "";
  pickedImageCleared = false;
  renderPickedImagePreview("");
  toggleCustomCategory("");

  const submit = document.getElementById("menu-submit-btn");
  const cancel = document.getElementById("menu-cancel-btn");
  if (submit) submit.textContent = "Add Food To Menu";
  if (cancel) cancel.style.display = "none";
}

function beginEditMenuItem(id) {
  if (APP_MODE !== "staff") return;
  menu = loadMenu();
  const item = menu.find((entry) => Number(entry.id) === Number(id));
  if (!item) return;

  editingMenuId = item.id;
  document.getElementById("mf-name").value = item.name || "";
  document.getElementById("mf-price").value = item.price || "";
  document.getElementById("mf-desc").value = item.desc || "";

  const categorySelect = document.getElementById("mf-category");
  const customInput = document.getElementById("mf-custom");
  if (BUILTIN_CATEGORIES.includes(item.cat)) {
    categorySelect.value = item.cat;
    customInput.value = "";
    toggleCustomCategory(item.cat);
  } else {
    categorySelect.value = "other";
    customInput.value = item.cat || "";
    toggleCustomCategory("other");
  }

  const fileInput = document.getElementById("mf-file");
  if (fileInput) fileInput.value = "";
  pickedMenuImage = item.img || "";
  pickedImageCleared = false;
  renderPickedImagePreview(pickedMenuImage);

  const submit = document.getElementById("menu-submit-btn");
  const cancel = document.getElementById("menu-cancel-btn");
  if (submit) submit.textContent = "Update Menu Item";
  if (cancel) cancel.style.display = "inline-block";

  showToast("Editing " + item.name);
}

function deleteMenuItem(id) {
  if (APP_MODE !== "staff") return;
  menu = loadMenu();
  const item = menu.find((entry) => Number(entry.id) === Number(id));
  if (!item) return;
  if (!window.confirm("Delete " + item.name + " from menu?")) return;

  menu = menu.filter((entry) => Number(entry.id) !== Number(id));
  saveMenu();

  if (Number(editingMenuId) === Number(id)) {
    resetMenuForm();
  }

  renderStaffMenuList();
  showToast(item.name + " deleted");
}

function onStaffMenuSearchInput(value) {
  if (APP_MODE !== "staff") return;
  staffMenuSearchTerm = value || "";
  renderStaffMenuList();
}

function onStaffAvailabilityFilter(filter) {
  if (APP_MODE !== "staff") return;
  staffAvailabilityFilter = filter;
  ["all", "available", "soldout"].forEach((value) => {
    const btn = document.getElementById("mft-" + value);
    if (!btn) return;
    btn.classList.toggle("on", value === filter);
  });
  renderStaffMenuList();
}

function toggleMenuItemAvailability(id) {
  if (APP_MODE !== "staff") return;
  menu = loadMenu();
  const idx = menu.findIndex((entry) => Number(entry.id) === Number(id));
  if (idx < 0) return;

  const nextAvailable = menu[idx].available === false;
  menu[idx].available = nextAvailable;
  saveMenu();
  renderStaffMenuList();
  showToast(menu[idx].name + (nextAvailable ? " marked available" : " marked sold out"));
}

function addMenuItem() {
  if (APP_MODE !== "staff") return;

  const name = document.getElementById("mf-name").value.trim();
  const price = Number(document.getElementById("mf-price").value);
  const baseCategory = document.getElementById("mf-category").value;
  const customCategory = document.getElementById("mf-custom").value.trim().toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
  const desc = document.getElementById("mf-desc").value.trim();
  const isEditing = editingMenuId !== null;

  const cat = baseCategory === "other" ? customCategory : baseCategory;

  if (!name || !Number.isFinite(price) || price <= 0 || !cat) {
    showToast("Fill in name, price and category");
    return;
  }

  menu = loadMenu();
  if (isEditing) {
    const idx = menu.findIndex((entry) => Number(entry.id) === Number(editingMenuId));
    if (idx < 0) {
      showToast("Menu item not found");
      return;
    }

    const existing = menu[idx];
    let imageToSave = existing.img || "";
    if (pickedMenuImage) imageToSave = pickedMenuImage;
    if (pickedImageCleared) imageToSave = "";

    menu[idx] = {
      ...existing,
      name,
      cat,
      price,
      img: imageToSave,
      desc,
      bg: existing.bg || "#F9F9F9"
    };
  } else {
    const nextId = menu.length ? Math.max(...menu.map((item) => Number(item.id) || 0)) + 1 : 1;
    menu.push({
      id: nextId,
      name,
      cat,
      price,
      img: pickedMenuImage || "",
      desc,
      available: true,
      bg: "#F9F9F9"
    });
  }

  saveMenu();
  resetMenuForm();
  renderStaffMenuList();
  showToast((isEditing ? "Updated " : "Added ") + name + " in menu");
}

function renderStaffMenuList() {
  if (APP_MODE !== "staff") return;
  menu = loadMenu();
  const list = document.getElementById("staff-menu-list");
  if (!list) return;

  const q = staffMenuSearchTerm.trim().toLowerCase();
  const searchFiltered = !q
    ? menu
    : menu.filter((item) => {
      const haystack = `${item.name} ${item.cat} ${item.desc || ""} ${item.price}`.toLowerCase();
      return haystack.includes(q);
    });

  const filtered = searchFiltered.filter((item) => {
    if (staffAvailabilityFilter === "available") return item.available !== false;
    if (staffAvailabilityFilter === "soldout") return item.available === false;
    return true;
  });

  if (!menu.length) {
    list.innerHTML = "<div class='kb-empty'><span>•</span>No menu items yet.</div>";
    return;
  }

  if (!filtered.length) {
    list.innerHTML = `<div class='kb-empty'><span>•</span>No menu items matched \"${q}\".</div>`;
    return;
  }

  list.innerHTML = filtered
    .slice()
    .sort((a, b) => a.cat.localeCompare(b.cat) || a.name.localeCompare(b.name))
    .map((item) => {
      return `<div class="smi">
        <div class="smi-main">
          <strong>${item.name}</strong>
          <span class="smi-cat">${formatCategory(item.cat)}</span>
          ${item.desc ? `<div class="smi-desc">${item.desc}</div>` : ""}
        </div>
        <div class="smi-actions">
          <div class="smi-price">KSh ${item.price}</div>
          <button class="btn-sm-edit" onclick="toggleMenuItemAvailability(${item.id})">${item.available === false ? "Mark Available" : "Mark Sold Out"}</button>
          <button class="btn-sm-edit" onclick="beginEditMenuItem(${item.id})">Edit</button>
          <button class="btn-sm-danger" onclick="deleteMenuItem(${item.id})">Delete</button>
        </div>
      </div>`;
    })
    .join("");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("on");
  setTimeout(() => toast.classList.remove("on"), 2200);
}

function exposeGlobals() {
  Object.assign(window, {
    go,
    filterCat,
    addItem,
    changeQty,
    openCart,
    closeCart,
    doCheckout,
    placeOrder,
    renderStaff,
    setStatus,
    clearCompletedOrders,
    toggleCustomCategory,
    addMenuItem,
    resetMenuForm,
    beginEditMenuItem,
    deleteMenuItem,
    toggleMenuItemAvailability,
    onStaffMenuSearchInput,
    onStaffAvailabilityFilter,
    handleMenuImagePick,
    clearPickedImage,
    onMenuSearchInput,
    trackOrder,
    quickAddByName
  });
}

function initCustomerSite() {
  const count = document.getElementById("home-count");
  if (count) count.textContent = String(menu.length) + "+";

  renderCategoryPills();
  renderMenu();
  syncCart();

  const trackedId = localStorage.getItem(STORAGE_KEYS.tracked);
  if (trackedId) {
    const input = document.getElementById("track-id");
    if (input) input.value = trackedId;
    const tracked = orders.find((order) => order.id === trackedId);
    if (tracked) renderTrackedOrder(tracked);
  }

  setInterval(checkTrackedOrderChanges, 3000);
}

function initStaffSite() {
  renderStaff();
  setInterval(renderStaff, 5000);
}

exposeGlobals();

if (APP_MODE === "customer") {
  initCustomerSite();
}

if (APP_MODE === "staff") {
  initStaffSite();
}
