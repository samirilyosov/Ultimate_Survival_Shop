const dictShop = {
    "TrailFlow Water Filter":    {price: 34.95, stock: 38, type: "Water & filtration", image: "images/Equipment%20photograph.png"},
    "Ferrocerium Fire Starter":  {price: 19.95, stock: 52, type: "Fire & warmth", image: "images/Equipment%20photograph-1.png"},
    "RidgeLine Fixed Blade":     {price: 64.0, stock: 17, type: "Tools & navigation", image: "images/Equipment%20photograph-2.png"},
    "Waypoint Headlamp 400":     {price: 39.95, stock: 29, type: "Lighting & power", image: "images/Equipment%20photograph-3.png"},
    "Steel Pot":          {price: 34.95, stock: 24, type: "Food & cooking", image: "https://www.ikea.com/us/en/images/products/ikea-365-pot-with-lid-stainless-steel__1006173_pe825758_s5.jpg"},
    "Hand Axe":           {price: 59.95, stock: 14, type: "Tools & navigation", image: "https://assets.katogroup.eu/i/katogroup/BVAX1_03_beavercraft"},
    "Folding Saw":        {price: 29.95, stock: 22, type: "Tools & navigation", image: "https://m.media-amazon.com/images/I/31kziP3c54L._SL500_.jpg"},
    "First Aid Kit":      {price: 39.95, stock: 35, type: "First aid & safety", image: "https://5.imimg.com/data5/MG/YF/VR/SELLER-7524381/home-first-aid-kit-small-f2-1000x1000.jpg"},
    "Machete":            {price: 34.95, stock: 12, type: "Tools & navigation", image: "https://media.istockphoto.com/id/183028240/photo/machete.jpg?s=612x612&w=0&k=20&c=0oKUCFsX1Kv-BnxraDy55z3oddnYUwug-K_erkIKS0g="},
    "Duct Tape":          {price: 7.95, stock: 60, type: "Tools & navigation", image: "https://img.uline.com/is/image/uline/S-10328GR?MobileZoom"},
    "Snare Wire":         {price: 8.95, stock: 40, type: "Food & cooking", image: "https://cdn.shoplightspeed.com/shops/649119/files/51562687/1500x4000x3/hq-outfitters-hq-outfitters-brass-snare-wire-20-ga.jpg"},
    "Flashlight":         {price: 24.95, stock: 30, type: "Lighting & power", image: "https://i5.walmartimages.com/asr/f981d12e-8a62-453d-9ee1-fa7571d4008c.324f0a0f6617dbe0bf3598c521b72638.jpeg"},
    "Multi tool":         {price: 49.95, stock: 26, type: "Tools & navigation", image: "https://m.media-amazon.com/images/I/71iv4SSwuPL.jpg"},
    "Fish Hooks":         {price: 5.95, stock: 80, type: "Food & cooking", image: "https://i5.walmartimages.com/seo/Dr-Fish-10-Pack-Inline-Single-Hooks-Welded-Eyes-Heavy-Duty-Saltwater-Fishing-Circle-Hook-Replacement_1a92f7d4-0ca7-4409-a4e0-1b7cc371835f.8fca3b6df67fd76c77676baf05de3970.jpeg"},
    "Tent":               {price: 189.0, stock: 9, type: "Shelter & sleep", image: "https://static.vecteezy.com/system/resources/previews/045/909/998/original/orange-camping-tent-cut-out-stock-png.png"},
    "Sleeping Bag":       {price: 119.0, stock: 15, type: "Shelter & sleep", image: "https://i5.walmartimages.com/seo/Sleeping-Bag-Lightweight-3-Season-Weather-Sleep-Bags-Kids-Adults-Girls-Women-Microfiber-Filled-5-20-Degree-Backpacking-Hiking-Camping-Mountaineering-_1baa070f-15c3-4715-af7b-58b1a3549835.ea09f29d8d7fac405f557ccec0bf4668.jpeg"},
    "Shovel":             {price: 27.95, stock: 18, type: "Tools & navigation", image: "https://m.media-amazon.com/images/I/611uWvAKbfL.jpg"},
    "Compass":            {price: 18.95, stock: 45, type: "Tools & navigation", image: "https://i5.walmartimages.com/seo/Solid-Build-Quality-Military-Compass-Multifunctional-Outdoor-Navigation-System-For-Positioning-And-Mapping_4a9ccd46-65db-42b8-81f1-d433204f1e4f.bfde8430583ee61dd7b5f7410d6ce65c.jpeg"},
    "Whistle":            {price: 6.95, stock: 70, type: "First aid & safety", image: "https://pngimg.com/uploads/whistle/whistle_PNG66.png"},
    "Mylar Blanket":      {price: 4.95, stock: 90, type: "Shelter & sleep", image: "https://www.marine-rescue.com/media/catalog/product/cache/0951239f7ea93acc28cd5af9b91698e8/m/y/mylar_blanket_folded.jpg"},
    "Dry Tinder":         {price: 9.95, stock: 50, type: "Fire & warmth", image: "https://tse4.mm.bing.net/th/id/OIP.UzQ0xg7LKKzHMaNf_L1DOQHaFj?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"},
    "Walking Stick":      {price: 32.95, stock: 20, type: "Tools & navigation", image: "https://i5.walmartimages.com/asr/1f65d328-6302-42fd-a492-a5edae0291c9_1.d629633bab0102d1ed5d4992dbbad521.jpeg"},
    "Mosquito Repellent": {price: 8.95, stock: 55, type: "First aid & safety", image: "https://tse1.mm.bing.net/th/id/OIP.EDvTn3msiMn4za1nj5peMgHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"},
    "Walkie Talkies":     {price: 44.95, stock: 16, type: "First aid & safety", image: "https://i5.walmartimages.com/seo/Cobra-RX385-Two-Way-Radios-Pair-Rugged-Water-Resistant-Walkie-Talkies-32-mile-Extended-Range-40-Channels-NOAA-Weather-Chanels-Alerts_9a71928a-9ca8-444b-ba48-4ffeee2cdc0b_1.e9b096735cd8ef437b51b41109df2d14.jpeg"},
};

let Cart = [];
try { Cart = JSON.parse(localStorage.getItem("survival_cart") || "[]"); } catch (e) { Cart = []; }
Cart = Cart.filter(i => dictShop[i.name]);
Cart.forEach(i => { dictShop[i.name].stock = Math.max(0, dictShop[i.name].stock - i.quantity); });

const TYPES = ["Fire & warmth", "Water & filtration", "Shelter & sleep", "Tools & navigation", "First aid & safety", "Food & cooking", "Lighting & power"];

const money = n => "$" + n.toFixed(2);
const saveCart = () => { try { localStorage.setItem("survival_cart", JSON.stringify(Cart)); } catch (e) {} };

function addToCart(name, qty) {
    const product = dictShop[name];
    if (!product || product.stock <= 0) return;
    const amount = Math.min(qty, product.stock);
    const line = Cart.find(i => i.name === name);
    if (line) line.quantity += amount;
    else Cart.push({name, quantity: amount, price: 0});
    (line || Cart[Cart.length - 1]).price = (line || Cart[Cart.length - 1]).quantity * product.price;
    product.stock -= amount;
    saveCart();
}

function removeFromCart(name, qty) {
    const line = Cart.find(i => i.name === name);
    if (!line) return;
    const amount = Math.min(qty, line.quantity);
    line.quantity -= amount;
    line.price = line.quantity * dictShop[name].price;
    dictShop[name].stock += amount;
    if (line.quantity === 0) Cart = Cart.filter(i => i.name !== name);
    saveCart();
}

const DISCOUNTS = {MRBEAST: .25, SAVE20: .2, BLACKFRIDAY: .5, NEWUSER: .1, FREE: 1};

function totalPrice(code) {
    const subtotal = Cart.reduce((s, i) => s + i.price, 0);
    const rate = DISCOUNTS[(code || "").trim().toUpperCase()] || 0;
    return {total: subtotal * (1 - rate), discount: rate * 100 + "%", amount: subtotal * rate};
}

document.addEventListener("DOMContentLoaded", () => {
    const $ = id => document.getElementById(id);
    const grid = $("product-grid"), drawer = $("cart-drawer"), backdrop = $("cart-backdrop");
    let activeCode = "";
    const params = new URLSearchParams(location.search);
    let activeType = TYPES.includes(params.get("type")) ? params.get("type") : "All";
    const filterBar = $("filter-bar");

    const setCart = open => { drawer.classList.toggle("open", open); backdrop.classList.toggle("open", open); };

    function renderFilters() {
        if (!filterBar) return;
        const count = t => Object.values(dictShop).filter(d => t === "All" || d.type === t).length;
        filterBar.innerHTML = ["All", ...TYPES].map(t => `
            <button class="filter-btn ${t === activeType ? "active" : ""}" data-type="${t}" aria-pressed="${t === activeType}">${t} <span>${count(t)}</span></button>`).join("");
    }

    function renderCatalog() {
        if (!grid) return;
        const items = Object.entries(dictShop).filter(([, d]) => activeType === "All" || d.type === activeType);
        const result = $("result-count");
        if (result) result.textContent = `Showing ${items.length} item${items.length === 1 ? "" : "s"}${activeType === "All" ? "" : " in " + activeType}`;
        grid.innerHTML = items.map(([name, d]) => `
            <div class="product-card">
                <div class="product-image-container"><img src="${d.image}" alt="${name}" loading="lazy"></div>
                <div class="product-info">
                    <h3>${name}</h3>
                    <div class="product-meta">
                        <span class="product-price">${money(d.price)}</span>
                        <span class="product-stock ${d.stock === 0 ? "out-of-stock" : ""}">${d.stock > 0 ? d.stock + " in stock" : "Sold Out"}</span>
                    </div>
                </div>
                <button class="add-to-cart-btn" data-name="${name}" ${d.stock === 0 ? "disabled" : ""}>${d.stock > 0 ? "Add to Pack" : "Out of Stock"}</button>
            </div>`).join("");
    }

    function updateUI() {
        renderCatalog();
        const count = Cart.reduce((s, i) => s + i.quantity, 0);
        document.querySelectorAll("#bag-count").forEach(el => el.textContent = count);
        $("drawer-item-count").textContent = count;

        $("cart-items-container").innerHTML = Cart.length ? Cart.map(i => `
            <div class="cart-item-row">
                <div class="cart-item-info"><h4>${i.name}</h4><p>Qty: ${i.quantity}</p></div>
                <div class="cart-item-controls">
                    <span class="item-total-price">${money(i.price)}</span>
                    <button class="cart-qty-btn inc-btn" data-name="${i.name}" aria-label="Add one">+</button>
                    <button class="cart-qty-btn dec-btn" data-name="${i.name}" aria-label="Remove one">-</button>
                </div>
            </div>`).join("") : `<p class="empty-cart-msg">Your survival pack is empty.</p>`;

        const r = totalPrice(activeCode);
        $("cart-subtotal").textContent = money(Cart.reduce((s, i) => s + i.price, 0));
        $("cart-discount-display").textContent = r.discount;
        $("cart-discount-amount").textContent = "-" + money(r.amount);
        $("cart-final-total").textContent = money(r.total);
    }

    // One delegated listener handles catalog, home-page cards and cart buttons
    document.addEventListener("click", e => {
        const btn = e.target.closest("button[data-name]");
        if (!btn) return;
        const name = btn.dataset.name;
        if (btn.classList.contains("dec-btn")) removeFromCart(name, 1);
        else addToCart(name, 1);
        updateUI();
    });

    document.querySelector(".shopping-bag").addEventListener("click", () => setCart(!drawer.classList.contains("open")));
    $("close-cart").addEventListener("click", () => setCart(false));
    backdrop.addEventListener("click", () => setCart(false));
    document.addEventListener("keydown", e => { if (e.key === "Escape") setCart(false); });
    $("apply-discount-btn").addEventListener("click", () => { activeCode = $("discount-code-input").value; updateUI(); });

    if (filterBar) filterBar.addEventListener("click", e => {
        const btn = e.target.closest(".filter-btn");
        if (!btn) return;
        activeType = btn.dataset.type;
        history.replaceState(null, "", activeType === "All" ? "shop.html" : "?type=" + encodeURIComponent(activeType));
        renderFilters();
        renderCatalog();
    });

    // Home-page tabs (visual only for now)
    document.querySelectorAll(".tab").forEach(t => t.addEventListener("click", () => {
        document.querySelectorAll(".tab").forEach(x => x.classList.remove("active"));
        t.classList.add("active");
    }));

    renderFilters();
    updateUI();
});