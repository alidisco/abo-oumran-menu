// Menu sections and items (prices in L.L)
const MENU_CATEGORIES = [
  { id: "dine-in", title: "داخل المحل" },
  { id: "takeaway", title: "سفري" },
  { id: "boxes", title: "علب نص كيلو / كيلو" },
  { id: "drinks", title: "مشروبات" },
  { id: "sahlab", title: "سحلب" },
  { id: "habayeb", title: "حبايب" },
];

const MENU_ITEMS = [
  // داخل المحل
  { id: "dine-hummus-tahina", name: "حمص بطحينة", cartName: "حمص بطحينة (داخل المحل)", price: 200000, category: "dine-in" },
  { id: "dine-hummus-madkouk", name: "حمص مدقوق", cartName: "حمص مدقوق (داخل المحل)", price: 200000, category: "dine-in" },
  { id: "dine-foul-hamod", name: "فول بحامض", cartName: "فول بحامض (داخل المحل)", price: 200000, category: "dine-in" },
  { id: "dine-foul-tahina", name: "فول بطحينة", cartName: "فول بطحينة (داخل المحل)", price: 200000, category: "dine-in" },
  { id: "dine-fatteh", name: "فتة", cartName: "فتة (داخل المحل)", price: 250000, category: "dine-in" },
  { id: "dine-malayzie", name: "ماليزية", cartName: "ماليزية (داخل المحل)", price: 250000, category: "dine-in", isNew: true },
  { id: "dine-labneh", name: "لبنة", cartName: "لبنة (داخل المحل)", price: 150000, category: "dine-in" },
  { id: "dine-cheese", name: "جبنة", cartName: "جبنة (داخل المحل)", price: 150000, category: "dine-in" },
  { id: "dine-mortadella", name: "مارتدلا", cartName: "مارتدلا (داخل المحل)", price: 150000, category: "dine-in" },
  { id: "dine-eggs", name: "بيض", cartName: "بيض (داخل المحل)", price: 150000, category: "dine-in" },
  { id: "dine-shanklish", name: "شنكليش", cartName: "شنكليش (داخل المحل)", price: 100000, category: "dine-in" },
  { id: "dine-makdous", name: "مكدوس", cartName: "مكدوس (داخل المحل)", price: 100000, category: "dine-in" },

  // سفري
  { id: "takeaway-hummus-tahina", name: "حمص بطحينة", cartName: "حمص بطحينة (سفري)", price: 250000, category: "takeaway" },
  { id: "takeaway-hummus-madkouk", name: "حمص مدقوق", cartName: "حمص مدقوق (سفري)", price: 250000, category: "takeaway" },
  { id: "takeaway-foul-hamod", name: "فول بحامض", cartName: "فول بحامض (سفري)", price: 250000, category: "takeaway" },
  { id: "takeaway-foul-tahina", name: "فول بطحينة", cartName: "فول بطحينة (سفري)", price: 250000, category: "takeaway" },
  { id: "takeaway-fatteh", name: "فتة", cartName: "فتة (سفري)", price: 250000, category: "takeaway" },
  { id: "takeaway-malayzie", name: "ماليزية", cartName: "ماليزية (سفري)", price: 250000, category: "takeaway", isNew: true },
  { id: "takeaway-labneh", name: "لبنة", cartName: "لبنة (سفري)", price: 200000, category: "takeaway" },
  { id: "takeaway-cheese", name: "جبنة", cartName: "جبنة (سفري)", price: 200000, category: "takeaway" },
  { id: "takeaway-mortadella", name: "مارتدلا", cartName: "مارتدلا (سفري)", price: 200000, category: "takeaway" },
  { id: "takeaway-eggs", name: "بيض", cartName: "بيض (سفري)", price: 200000, category: "takeaway" },
  { id: "takeaway-shanklish", name: "شنكليش", cartName: "شنكليش (سفري)", price: 150000, category: "takeaway" },
  { id: "takeaway-makdous", name: "مكدوس", cartName: "مكدوس (سفري)", price: 150000, category: "takeaway" },

  // علب نص كيلو / كيلو
  { id: "box-half-hummus-tahina", name: "حمص بطحينة نص كيلو", price: 180000, category: "boxes", subgroup: "علب نص كيلو" },
  { id: "box-half-hummus-madkouk", name: "حمص مدقوق نص كيلو", price: 180000, category: "boxes", subgroup: "علب نص كيلو" },
  { id: "box-half-foul-hamod", name: "فول بحامض نص كيلو", price: 180000, category: "boxes", subgroup: "علب نص كيلو" },
  { id: "box-half-foul-tahina", name: "فول بطحينة نص كيلو", price: 180000, category: "boxes", subgroup: "علب نص كيلو" },
  { id: "box-kilo-hummus-tahina", name: "حمص بطحينة كيلو", price: 350000, category: "boxes", subgroup: "علب كيلو" },
  { id: "box-kilo-hummus-madkouk", name: "حمص مدقوق كيلو", price: 350000, category: "boxes", subgroup: "علب كيلو" },
  { id: "box-kilo-foul-hamod", name: "فول بحامض كيلو", price: 350000, category: "boxes", subgroup: "علب كيلو" },
  { id: "box-kilo-foul-tahina", name: "فول بطحينة كيلو", price: 350000, category: "boxes", subgroup: "علب كيلو" },

  // مشروبات
  { id: "drink-can-pepsi", name: "بيبسي", cartName: "بيبسي (تنك)", price: 100000, category: "drinks", subgroup: "تنك" },
  { id: "drink-can-mirinda", name: "ميرندا", cartName: "ميرندا (تنك)", price: 100000, category: "drinks", subgroup: "تنك" },
  { id: "drink-can-7up", name: "سفن اب", cartName: "سفن اب (تنك)", price: 100000, category: "drinks", subgroup: "تنك" },
  { id: "drink-glass-pepsi", name: "بيبسي", cartName: "بيبسي (قزاز)", price: 50000, category: "drinks", subgroup: "قزاز" },
  { id: "drink-glass-mirinda", name: "ميرندا", cartName: "ميرندا (قزاز)", price: 50000, category: "drinks", subgroup: "قزاز" },
  { id: "drink-glass-7up", name: "سفن اب", cartName: "سفن اب (قزاز)", price: 50000, category: "drinks", subgroup: "قزاز" },
  { id: "drink-water", name: "مي", price: 50000, category: "drinks", subgroup: "مي وشاي" },
  { id: "drink-tea", name: "شاي", price: 50000, category: "drinks", subgroup: "مي وشاي" },

  // سحلب
  { id: "sahlab-small", name: "كباية صغيرة", cartName: "سحلب - كباية صغيرة", price: 50000, category: "sahlab" },
  { id: "sahlab-medium", name: "كباية وسط", cartName: "سحلب - كباية وسط", price: 80000, category: "sahlab" },
  { id: "sahlab-large", name: "كباية كبيرة", cartName: "سحلب - كباية كبيرة", price: 100000, category: "sahlab" },
  { id: "sahlab-half", name: "نص كيلو", cartName: "سحلب - نص كيلو", price: 180000, category: "sahlab" },
  { id: "sahlab-kilo", name: "كيلو", cartName: "سحلب - كيلو", price: 350000, category: "sahlab" },

  // حبايب
  { id: "habayeb-small", name: "كباية صغيرة", cartName: "حبايب - كباية صغيرة", price: 50000, category: "habayeb" },
  { id: "habayeb-medium", name: "كباية وسط", cartName: "حبايب - كباية وسط", price: 80000, category: "habayeb" },
  { id: "habayeb-large", name: "كباية كبيرة", cartName: "حبايب - كباية كبيرة", price: 100000, category: "habayeb" },
  { id: "habayeb-half", name: "نص كيلو", cartName: "حبايب - نص كيلو", price: 180000, category: "habayeb" },
  { id: "habayeb-kilo", name: "كيلو", cartName: "حبايب - كيلو", price: 350000, category: "habayeb" },
];

// Restaurant phone in international format for WhatsApp (Lebanon 03/478350 -> 9613478350)
const WHATSAPP_NUMBER = "9613478350";
const STORAGE_KEY = "abo_oumran_cart_v2";

let activeCategory = "all";
let cart = loadCart();

const menuListEl = document.getElementById("menuList");
const topCartCountEl = document.getElementById("topCartCount");
const stickyCartBarEl = document.getElementById("stickyCartBar");
const stickyCountEl = document.getElementById("stickyCount");
const stickyTotalEl = document.getElementById("stickyTotal");
const cartOverlayEl = document.getElementById("cartOverlay");
const cartDrawerEl = document.getElementById("cartDrawer");
const emptyCartStateEl = document.getElementById("emptyCartState");
const cartItemsListEl = document.getElementById("cartItemsList");
const checkoutFormEl = document.getElementById("checkoutForm");
const drawerFooterEl = document.getElementById("drawerFooter");
const drawerTotalEl = document.getElementById("drawerTotal");
const addressFieldEl = document.getElementById("addressField");
const toastEl = document.getElementById("toast");

let toastTimer = null;

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveCart() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // Ignore storage errors in private browsing
  }
}

function getItemLabel(item) {
  return item.cartName || item.name;
}

function getCartEntries() {
  return MENU_ITEMS.filter((item) => (cart[item.id] || 0) > 0).map((item) => ({
    ...item,
    displayName: getItemLabel(item),
    qty: cart[item.id],
    subtotal: item.price * cart[item.id],
  }));
}

function getCartTotals() {
  const entries = getCartEntries();
  const totalQty = entries.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = entries.reduce((sum, item) => sum + item.subtotal, 0);
  return { entries, totalQty, totalPrice };
}

function updateQuantity(itemId, delta) {
  const nextQty = (cart[itemId] || 0) + delta;
  if (nextQty <= 0) {
    delete cart[itemId];
  } else {
    cart[itemId] = nextQty;
  }
  saveCart();
  renderAll();
}

function removeFromCart(itemId) {
  delete cart[itemId];
  saveCart();
  renderAll();
}

function clearCart() {
  cart = {};
  saveCart();
  renderAll();
  showToast("تم تفريغ السلة");
}

function formatPrice(amount) {
  return `${amount.toLocaleString("en-US")}L.L`;
}

function formatArabicCount(count) {
  if (count === 1) return "صنف واحد";
  if (count === 2) return "صنفان";
  if (count >= 3 && count <= 10) return `${count} أصناف`;
  return `${count} صنف`;
}

function createMenuItemRow(item) {
  const qty = cart[item.id] || 0;
  const label = getItemLabel(item);
  const li = document.createElement("li");
  li.className = `menu-item${qty > 0 ? " in-cart" : ""}`;

  const infoDiv = document.createElement("div");
  infoDiv.className = "item-info";

  const nameSpan = document.createElement("span");
  nameSpan.className = "item-name";
  nameSpan.textContent = item.name;
  infoDiv.appendChild(nameSpan);

  if (item.isNew) {
    const badge = document.createElement("span");
    badge.className = "new-badge";
    badge.textContent = "جديدنا";
    infoDiv.appendChild(badge);
  }

  const priceSpan = document.createElement("span");
  priceSpan.className = "item-price";
  priceSpan.dir = "ltr";
  priceSpan.textContent = formatPrice(item.price);

  const controlsDiv = document.createElement("div");
  controlsDiv.className = "item-controls";

  if (qty === 0) {
    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "add-btn";
    addBtn.textContent = "+ أضف للسلة";
    addBtn.addEventListener("click", () => {
      updateQuantity(item.id, 1);
      showToast(`تمت إضافة ${label} إلى السلة`);
    });
    controlsDiv.appendChild(addBtn);
  } else {
    controlsDiv.appendChild(createStepper(item.id, qty, label));
  }

  li.append(infoDiv, priceSpan, controlsDiv);
  return li;
}

function renderMenu() {
  const categoriesToShow =
    activeCategory === "all"
      ? MENU_CATEGORIES
      : MENU_CATEGORIES.filter((cat) => cat.id === activeCategory);

  menuListEl.innerHTML = "";

  categoriesToShow.forEach((category) => {
    const groupItems = MENU_ITEMS.filter((item) => item.category === category.id);
    if (groupItems.length === 0) return;

    const section = document.createElement("section");
    section.className = "menu-group";
    section.setAttribute("aria-label", category.title);

    const heading = document.createElement("h2");
    heading.className = "group-heading";
    heading.textContent = category.title;
    section.appendChild(heading);

    let currentSubgroup = null;
    let currentList = null;

    groupItems.forEach((item) => {
      const subgroup = item.subgroup || null;
      if (!currentList || subgroup !== currentSubgroup) {
        currentSubgroup = subgroup;
        if (subgroup) {
          const subHeading = document.createElement("h3");
          subHeading.className = "subgroup-heading";
          subHeading.textContent = subgroup;
          section.appendChild(subHeading);
        }
        currentList = document.createElement("ul");
        currentList.className = "menu-list";
        section.appendChild(currentList);
      }

      currentList.appendChild(createMenuItemRow(item));
    });

    menuListEl.appendChild(section);
  });
}

function createStepper(itemId, qty, itemName) {
  const stepper = document.createElement("div");
  stepper.className = "qty-stepper";

  const plusBtn = document.createElement("button");
  plusBtn.type = "button";
  plusBtn.className = "qty-btn";
  plusBtn.textContent = "+";
  plusBtn.setAttribute("aria-label", `زيادة ${itemName}`);
  plusBtn.addEventListener("click", () => updateQuantity(itemId, 1));

  const qtyText = document.createElement("span");
  qtyText.className = "qty-value";
  qtyText.textContent = qty;

  const minusBtn = document.createElement("button");
  minusBtn.type = "button";
  minusBtn.className = "qty-btn minus";
  minusBtn.textContent = "−";
  minusBtn.setAttribute("aria-label", `إنقاص ${itemName}`);
  minusBtn.addEventListener("click", () => updateQuantity(itemId, -1));

  stepper.append(plusBtn, qtyText, minusBtn);
  return stepper;
}

function renderCartDrawer() {
  const { entries, totalQty, totalPrice } = getCartTotals();

  topCartCountEl.textContent = totalQty;
  stickyCountEl.textContent = formatArabicCount(totalQty);
  stickyTotalEl.textContent = formatPrice(totalPrice);
  drawerTotalEl.textContent = formatPrice(totalPrice);

  if (totalQty === 0) {
    stickyCartBarEl.classList.add("hidden");
    emptyCartStateEl.classList.remove("hidden");
    cartItemsListEl.classList.add("hidden");
    checkoutFormEl.classList.add("hidden");
    drawerFooterEl.classList.add("hidden");
    cartItemsListEl.innerHTML = "";
    return;
  }

  stickyCartBarEl.classList.remove("hidden");
  emptyCartStateEl.classList.add("hidden");
  cartItemsListEl.classList.remove("hidden");
  checkoutFormEl.classList.remove("hidden");
  drawerFooterEl.classList.remove("hidden");

  cartItemsListEl.innerHTML = "";
  entries.forEach((entry) => {
    const li = document.createElement("li");
    li.className = "cart-item-row";

    const details = document.createElement("div");
    const title = document.createElement("div");
    title.className = "cart-item-title";
    title.textContent = entry.displayName;

    const meta = document.createElement("div");
    meta.className = "cart-item-meta";
    meta.textContent = `${entry.qty} × ${formatPrice(entry.price)} = ${formatPrice(entry.subtotal)}`;
    details.append(title, meta);

    const actions = document.createElement("div");
    actions.className = "cart-item-actions";
    actions.appendChild(createStepper(entry.id, entry.qty, entry.displayName));

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "remove-item-btn";
    removeBtn.textContent = "🗑";
    removeBtn.setAttribute("aria-label", `حذف ${entry.displayName}`);
    removeBtn.addEventListener("click", () => removeFromCart(entry.id));

    actions.appendChild(removeBtn);
    li.append(details, actions);
    cartItemsListEl.appendChild(li);
  });
}

function renderAll() {
  renderMenu();
  renderCartDrawer();
}

function openCart() {
  cartOverlayEl.classList.remove("hidden");
  cartDrawerEl.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  cartOverlayEl.classList.add("hidden");
  cartDrawerEl.classList.add("hidden");
  document.body.style.overflow = "";
}

function buildOrderMessage() {
  const { entries, totalPrice } = getCartTotals();
  const orderType =
    document.querySelector('input[name="orderType"]:checked')?.value || "ديلفري";
  const name = document.getElementById("customerName").value.trim();
  const address = document.getElementById("customerAddress").value.trim();
  const notes = document.getElementById("orderNotes").value.trim();

  const lines = ["السلام عليكم، طلب جديد من قائمة *مطعم أبو عمران*:", ""];
  entries.forEach((item, index) => {
    lines.push(`${index + 1}. ${item.displayName} × ${item.qty} = ${formatPrice(item.subtotal)}`);
  });
  lines.push("");
  lines.push(`*المجموع الكلي:* ${formatPrice(totalPrice)}`);
  lines.push(`*نوع الطلب:* ${orderType}`);
  if (name) lines.push(`*الاسم:* ${name}`);
  if (orderType === "ديلفري" && address) lines.push(`*العنوان:* ${address}`);
  if (notes) lines.push(`*ملاحظات:* ${notes}`);

  return lines.join("\n");
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.add("hidden");
  }, 2200);
}

// Category tabs
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    renderMenu();
  });
});

// Cart drawer triggers
document.getElementById("openCartBtn").addEventListener("click", openCart);
document.getElementById("stickyOpenCartBtn").addEventListener("click", openCart);
document.getElementById("closeCartBtn").addEventListener("click", closeCart);
cartOverlayEl.addEventListener("click", closeCart);
document.getElementById("clearCartBtn").addEventListener("click", clearCart);

// Show/hide address field based on delivery vs pickup
document.querySelectorAll('input[name="orderType"]').forEach((radio) => {
  radio.addEventListener("change", () => {
    const isDelivery = radio.value === "ديلفري" && radio.checked;
    addressFieldEl.classList.toggle("hidden", !isDelivery);
  });
});

// Send via WhatsApp
document.getElementById("whatsappOrderBtn").addEventListener("click", () => {
  const { totalQty } = getCartTotals();
  if (totalQty === 0) return;
  const text = encodeURIComponent(buildOrderMessage());
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank", "noopener");
});

// Copy order text
document.getElementById("copyOrderBtn").addEventListener("click", async () => {
  const { totalQty } = getCartTotals();
  if (totalQty === 0) return;
  const msg = buildOrderMessage();
  try {
    await navigator.clipboard.writeText(msg);
    showToast("تم نسخ تفاصيل الطلب");
  } catch {
    showToast("تعذر النسخ التلقائي");
  }
});

// Escape key closes drawer
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !cartDrawerEl.classList.contains("hidden")) {
    closeCart();
  }
});

renderAll();
