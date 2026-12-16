(function () {
  const products = window.STORE_PRODUCTS;
  const formatPrice = (amount) => new Intl.NumberFormat("en-IN", {
    style: "currency", currency: window.STORE_CURRENCY, maximumFractionDigits: 0
  }).format(amount);
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[character]));

  function applyBrandName() {
    document.title = document.title.replace(/LUXE WOMEN/g, window.STORE_BRAND);
    document.querySelectorAll("meta[content]").forEach((meta) => {
      meta.content = meta.content.replace(/LUXE WOMEN/g, window.STORE_BRAND);
    });
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) node.nodeValue = node.nodeValue.replace(/LUXE WOMEN/g, window.STORE_BRAND);
  }

  function renderHeader() {
    const header = document.getElementById("site-header");
    if (!header) return;
    header.innerHTML = `
      <div class="announcement-bar">A little lovely: enjoy up to 25% off selected styles</div>
      <header class="site-header">
        <button class="mobile-menu-button" type="button" aria-label="Open navigation menu" aria-expanded="false" data-menu-toggle><span></span><span></span></button>
        <a class="brand" href="index.html" aria-label="${escapeHtml(window.STORE_BRAND)} home"><span class="brand-mark">L</span><span class="brand-name">${escapeHtml(window.STORE_BRAND)}<small>STYLE, SOFTLY DEFINED</small></span></a>
        <nav class="main-nav" aria-label="Main navigation">
          <a href="index.html">Home</a><a href="products.html?sort=newest">New arrivals</a><a href="products.html?category=Western%20Wear">Clothing</a><a href="products.html?category=Dresses">Dresses</a><a href="products.html?category=Western%20Wear">Western wear</a><a href="products.html?category=Ethnic%20Wear">Ethnic wear</a><a href="products.html?category=Accessories">Accessories</a><a href="index.html#site-footer">Contact</a>
        </nav>
        <div class="header-actions">
          <form class="header-search" role="search" data-search-form><label class="sr-only" for="site-search">Search products</label><input id="site-search" type="search" name="q" placeholder="Search styles..." autocomplete="off"><button type="submit" data-search-toggle aria-label="Search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"></circle><path d="m16 16 5 5"></path></svg></button></form>
          <a class="icon-link account-link" href="checkout.html" aria-label="Checkout"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.3"></circle><path d="M5.2 20c.7-3.5 3.2-5.3 6.8-5.3s6.1 1.8 6.8 5.3"></path></svg></a>
          <a class="icon-link" href="wishlist.html" aria-label="Wishlist"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.4 8.8c0 4.1-8.4 10-8.4 10s-8.4-5.9-8.4-10a4.5 4.5 0 0 1 8.4-2.2 4.5 4.5 0 0 1 8.4 2.2Z"></path></svg><span class="count-badge wishlist-count">0</span></a>
          <a class="icon-link" href="cart.html" aria-label="Shopping bag"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l1.2 12H3.8L5 8Z"></path><path d="M9 9V6a3 3 0 0 1 6 0v3"></path></svg><span class="count-badge cart-count">0</span></a>
        </div>
      </header>`;
  }

  function renderFooter() {
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    footer.innerHTML = `
      <footer class="site-footer">
        <div class="footer-main">
          <div class="footer-brand"><a class="brand footer-logo" href="index.html"><span class="brand-mark">L</span><span class="brand-name">${escapeHtml(window.STORE_BRAND)}<small>STYLE, SOFTLY DEFINED</small></span></a><p>Thoughtful pieces for every version of you. Wear what feels like you.</p><div class="social-links"><a href="https://www.instagram.com/" aria-label="Instagram">ig</a><a href="https://www.pinterest.com/" aria-label="Pinterest">p</a></div></div>
          <div class="footer-column"><h2>Explore</h2><a href="products.html?sort=newest">New arrivals</a><a href="products.html?category=Western%20Wear">Western wear</a><a href="products.html?category=Ethnic%20Wear">Ethnic wear</a><a href="products.html?category=Dresses">Dresses</a><a href="products.html?category=Accessories">Accessories</a></div>
          <div class="footer-column"><h2>Here to help</h2><a href="index.html#site-footer">Contact us</a><a href="cart.html">Your shopping bag</a><a href="wishlist.html">Your wishlist</a><a href="checkout.html">Delivery & returns</a></div>
          <div class="footer-note"><p class="eyebrow">A THOUGHTFUL LITTLE PROMISE</p><p>Style should feel good, fit your life and always be yours.</p><span>Made for you, with care.</span></div>
        </div>
        <div class="footer-bottom"><span>© ${new Date().getFullYear()} ${escapeHtml(window.STORE_BRAND)}. All rights reserved.</span><span>Made with care ♡</span><span>Demo storefront · No real orders or payments</span></div>
      </footer>`;
  }

  function updateHeaderCounts() {
    document.querySelectorAll(".cart-count").forEach((badge) => { badge.textContent = window.LuxeCart.count(); });
    document.querySelectorAll(".wishlist-count").forEach((badge) => { badge.textContent = window.LuxeWishlist.read().length; });
  }

  function discount(product) {
    return Math.max(0, Math.round((1 - product.price / product.oldPrice) * 100));
  }

  function productCard(product) {
    const saved = window.LuxeWishlist.read().includes(product.id);
    return `<article class="product-card">
      <div class="product-image-wrap"><a class="product-image-link" href="product-details.html?id=${encodeURIComponent(product.id)}" aria-label="View ${escapeHtml(product.name)}"><img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy"></a>
        <span class="product-label">${escapeHtml(product.label)}</span>
        <button class="wishlist-button${saved ? " is-saved" : ""}" type="button" data-wishlist="${escapeHtml(product.id)}" aria-label="${saved ? "Remove from" : "Add to"} wishlist" aria-pressed="${saved}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.4 8.8c0 4.1-8.4 10-8.4 10s-8.4-5.9-8.4-10a4.5 4.5 0 0 1 8.4-2.2 4.5 4.5 0 0 1 8.4 2.2Z"></path></svg></button>
        <button class="quick-view-button" type="button" data-quick-view="${escapeHtml(product.id)}">Quick view <span>↗</span></button>
      </div>
      <div class="product-card-info"><a href="product-details.html?id=${encodeURIComponent(product.id)}" class="product-name">${escapeHtml(product.name)}</a><div class="product-rating"><span aria-hidden="true">★</span> ${product.rating.toFixed(1)} <small>(${product.reviews})</small></div>
        <div class="product-price"><strong>${formatPrice(product.price)}</strong><del>${formatPrice(product.oldPrice)}</del><span>${discount(product)}% off</span></div>
        <button class="card-add-button" type="button" data-add-cart="${escapeHtml(product.id)}">Add to bag <span>＋</span></button>
      </div>
    </article>`;
  }

  function renderProductRows() {
    document.querySelectorAll("[data-products]").forEach((container) => {
      const type = container.dataset.products;
      const items = type === "newest" ? products.filter((item) => item.newest).slice(0, 4) : products.filter((item) => item.bestSeller).slice(0, 4);
      container.innerHTML = items.map(productCard).join("");
    });
  }

  function setupCatalog() {
    const grid = document.getElementById("catalog-grid");
    if (!grid) return;
    const params = new URLSearchParams(window.location.search);
    const category = document.getElementById("filter-category");
    const style = document.getElementById("filter-style");
    const brand = document.getElementById("filter-brand");
    const sizeContainer = document.getElementById("size-filters");
    const colorContainer = document.getElementById("color-filters");
    const sizeSet = [...new Set(products.flatMap((item) => item.sizes))].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
    const colorSet = [...new Set(products.flatMap((item) => item.colors))];
    [...new Set(products.map((item) => item.subcategory))].sort().forEach((name) => style.add(new Option(name, name)));
    [...new Set(products.map((item) => item.brand))].forEach((name) => brand.add(new Option(name, name)));
    sizeContainer.innerHTML = sizeSet.map((size) => `<label class="filter-chip"><input type="checkbox" value="${escapeHtml(size)}"><span>${escapeHtml(size)}</span></label>`).join("");
    colorContainer.innerHTML = colorSet.map((color) => `<label class="filter-color" title="${escapeHtml(color)}"><input type="checkbox" value="${escapeHtml(color)}"><span style="--swatch:${window.STORE_COLORS[color]}" aria-hidden="true"></span><small>${escapeHtml(color)}</small></label>`).join("");

    const requestedCategory = params.get("category") || "";
    if ([...category.options].some((option) => option.value === requestedCategory)) category.value = requestedCategory;
    const requestedStyle = params.get("subcategory") || "";
    if ([...style.options].some((option) => option.value === requestedStyle)) style.value = requestedStyle;
    const initialSort = params.get("sort") || "featured";
    const sort = document.getElementById("sort-products");
    const sortMap = { newest: "newest", bestselling: "bestselling", "price-low": "price-low", "price-high": "price-high", rating: "rating" };
    sort.value = sortMap[initialSort] || "featured";
    const searchTerm = (params.get("q") || "").trim().toLowerCase();
    const price = document.getElementById("filter-price");
    const priceOutput = document.getElementById("price-output");
    const resultsCount = document.getElementById("results-count");
    const noResults = document.getElementById("no-results");

    function render() {
      priceOutput.textContent = `Up to ${formatPrice(Number(price.value))}`;
      const checkedSizes = [...sizeContainer.querySelectorAll("input:checked")].map((input) => input.value);
      const checkedColors = [...colorContainer.querySelectorAll("input:checked")].map((input) => input.value);
      let filtered = products.filter((item) => {
        const searchMatches = !searchTerm || `${item.name} ${item.category} ${item.subcategory} ${item.brand}`.toLowerCase().includes(searchTerm);
        return (!category.value || item.category === category.value)
          && (!style.value || item.subcategory === style.value)
          && item.price <= Number(price.value)
          && (!checkedSizes.length || checkedSizes.some((size) => item.sizes.includes(size)))
          && (!checkedColors.length || checkedColors.some((color) => item.colors.includes(color)))
          && (!brand.value || item.brand === brand.value)
          && item.rating >= Number(document.getElementById("filter-rating").value)
          && searchMatches;
      });
      if (sort.value === "price-low") filtered.sort((a, b) => a.price - b.price);
      if (sort.value === "price-high") filtered.sort((a, b) => b.price - a.price);
      if (sort.value === "newest") filtered.sort((a, b) => Number(b.newest) - Number(a.newest));
      if (sort.value === "bestselling") filtered.sort((a, b) => Number(b.bestSeller) - Number(a.bestSeller));
      if (sort.value === "rating") filtered.sort((a, b) => b.rating - a.rating);
      resultsCount.textContent = `${filtered.length} ${filtered.length === 1 ? "piece" : "pieces"} to love`;
      grid.innerHTML = filtered.map(productCard).join("");
      noResults.classList.toggle("hidden", filtered.length > 0);
    }

    [category, style, brand, document.getElementById("filter-rating"), price, sort].forEach((control) => control.addEventListener("input", render));
    category.addEventListener("change", () => {
      if (style.value && !products.some((item) => item.category === category.value && item.subcategory === style.value)) style.value = "";
      render();
    });
    [sizeContainer, colorContainer].forEach((container) => container.addEventListener("change", render));
    document.querySelector("[data-clear-filters]").addEventListener("click", () => {
      category.value = "";
      style.value = "";
      brand.value = "";
      document.getElementById("filter-rating").value = "0";
      price.value = price.max;
      sort.value = "featured";
      sizeContainer.querySelectorAll("input").forEach((input) => { input.checked = false; });
      colorContainer.querySelectorAll("input").forEach((input) => { input.checked = false; });
      render();
    });
    document.querySelector("[data-filter-toggle]").addEventListener("click", () => {
      document.querySelector(".filter-panel").classList.toggle("filter-open");
    });
    render();
  }

  function setupProductDetail() {
    const root = document.getElementById("product-detail");
    if (!root) return;
    const params = new URLSearchParams(window.location.search);
    const product = products.find((item) => item.id === params.get("id")) || products[0];
    document.title = `${product.name} — ${window.STORE_BRAND}`;
    document.getElementById("breadcrumb-product").textContent = product.name;
    const sizeButtons = product.sizes.map((size, index) => `<button type="button" class="size-option${index === 0 ? " selected" : ""}" data-size="${escapeHtml(size)}" aria-pressed="${index === 0}">${escapeHtml(size)}</button>`).join("");
    const colorButtons = product.colors.map((color, index) => `<button type="button" class="color-option${index === 0 ? " selected" : ""}" data-color="${escapeHtml(color)}" style="--swatch:${window.STORE_COLORS[color]}" aria-label="${escapeHtml(color)}" aria-pressed="${index === 0}"><span></span></button>`).join("");
    root.innerHTML = `
      <div class="detail-gallery"><div class="detail-main-image"><img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}"></div><div class="detail-secondary-image"><img src="${escapeHtml(product.secondImage)}" alt="${escapeHtml(product.name)} styled another way" loading="lazy"></div></div>
      <section class="detail-info"><p class="eyebrow">${escapeHtml(product.category)} · ${escapeHtml(product.subcategory)}</p><h1>${escapeHtml(product.name)}</h1>
        <p class="detail-rating"><span>★</span> ${product.rating.toFixed(1)} <small>(${product.reviews} thoughtful reviews)</small></p>
        <div class="detail-price"><strong>${formatPrice(product.price)}</strong><del>${formatPrice(product.oldPrice)}</del><span>${discount(product)}% off</span></div>
        <p class="detail-description">${escapeHtml(product.description)}</p>
        <div class="variant-section"><div class="variant-label"><span>Choose your size</span><a href="#size-note">Size guide</a></div><div class="size-options">${sizeButtons}</div></div>
        <div class="variant-section"><div class="variant-label"><span>Colour</span><span id="selected-color">${escapeHtml(product.colors[0])}</span></div><div class="color-options">${colorButtons}</div></div>
        <div class="detail-actions"><div class="quantity-control"><button type="button" aria-label="Decrease quantity" data-quantity="-1">−</button><span data-quantity-value>1</span><button type="button" aria-label="Increase quantity" data-quantity="1">+</button></div><button class="button button-dark detail-add" type="button" data-detail-add="${escapeHtml(product.id)}">Add to bag <span>→</span></button><button class="detail-heart" type="button" data-wishlist="${escapeHtml(product.id)}" aria-label="Add to wishlist" aria-pressed="${window.LuxeWishlist.read().includes(product.id)}">♡</button></div>
        <button class="button button-outline buy-now-button" type="button" data-buy-now="${escapeHtml(product.id)}">Buy now</button>
        <div class="delivery-note"><strong>Complimentary delivery over ₹2,500</strong><span>Usually arrives in 3–7 business days. Easy 7-day returns on eligible items.</span></div>
        <div class="detail-accordion" id="size-note"><details><summary>Fit & size</summary><p>Designed for a comfortable, true-to-size fit. If you prefer a more relaxed feel, consider sizing up.</p></details><details><summary>Care & materials</summary><p>Please refer to the product label for care instructions. We recommend a gentle wash to keep your piece lovely for longer.</p></details><details><summary>Delivery & returns</summary><p>Delivery estimates vary by location. Eligible unworn items can be returned within 7 days of delivery.</p></details></div>
      </section>`;
    const related = products.filter((item) => item.id !== product.id && item.category === product.category).slice(0, 4);
    document.getElementById("related-products").innerHTML = (related.length ? related : products.filter((item) => item.id !== product.id).slice(0, 4)).map(productCard).join("");
  }

  function lineProduct(line) {
    return products.find((product) => product.id === line.id);
  }

  function renderCart() {
    const container = document.getElementById("cart-items");
    const summary = document.getElementById("cart-summary");
    if (!container || !summary) return;
    const items = window.LuxeCart.read().filter((line) => lineProduct(line));
    if (!items.length) {
      container.innerHTML = `<div class="empty-bag"><span>♡</span><h2>Your bag is taking a little breather.</h2><p>It’s a lovely time to find something that feels like you.</p><a class="button button-dark" href="products.html">Explore the collection <span>→</span></a></div>`;
      summary.innerHTML = "";
      return;
    }
    container.innerHTML = `<div class="cart-items-list">${items.map((line) => {
      const product = lineProduct(line);
      return `<article class="cart-line"><a href="product-details.html?id=${encodeURIComponent(product.id)}"><img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}"></a><div class="cart-line-info"><a class="cart-product-name" href="product-details.html?id=${encodeURIComponent(product.id)}">${escapeHtml(product.name)}</a><span>Colour: ${escapeHtml(line.color)} · Size: ${escapeHtml(line.size)}</span><div class="quantity-control cart-quantity"><button type="button" data-cart-quantity="-1" data-id="${product.id}" data-size="${escapeHtml(line.size)}" data-color="${escapeHtml(line.color)}" aria-label="Decrease quantity">−</button><span>${line.quantity}</span><button type="button" data-cart-quantity="1" data-id="${product.id}" data-size="${escapeHtml(line.size)}" data-color="${escapeHtml(line.color)}" aria-label="Increase quantity">+</button></div></div><div class="cart-line-price"><strong>${formatPrice(product.price * line.quantity)}</strong><button class="remove-line" type="button" data-remove-line data-id="${product.id}" data-size="${escapeHtml(line.size)}" data-color="${escapeHtml(line.color)}">Remove</button></div></article>`;
    }).join("")}</div>`;
    const subtotal = window.LuxeCart.total();
    const delivery = subtotal >= 2500 ? 0 : 99;
    summary.innerHTML = `<h2>Order summary</h2><div class="summary-row"><span>Subtotal</span><span>${formatPrice(subtotal)}</span></div><div class="summary-row"><span>Delivery</span><span>${delivery ? formatPrice(delivery) : "Complimentary"}</span></div><div class="summary-row summary-total"><strong>Total</strong><strong>${formatPrice(subtotal + delivery)}</strong></div><p class="summary-note">${delivery ? `You're ${formatPrice(2500 - subtotal)} away from complimentary delivery.` : "Complimentary delivery is on us."}</p><a class="button button-dark summary-checkout" href="checkout.html">Continue to checkout <span>→</span></a><a class="continue-shopping" href="products.html">Continue discovering</a>`;
  }

  function renderWishlist() {
    const grid = document.getElementById("wishlist-grid");
    if (!grid) return;
    const saved = window.LuxeWishlist.read();
    if (!saved.length) {
      grid.innerHTML = `<div class="empty-bag wishlist-empty"><span>♡</span><h2>Your wishlist is a blank page.</h2><p>Save the styles you love and come back whenever you're ready.</p><a class="button button-dark" href="products.html">Find your favourites <span>→</span></a></div>`;
      return;
    }
    grid.innerHTML = saved.map((id) => {
      const product = products.find((item) => item.id === id);
      return `<div class="wishlist-card-wrap">${productCard(product)}<button class="wishlist-move" type="button" data-move-to-cart="${escapeHtml(id)}">Move to bag <span>→</span></button></div>`;
    }).join("");
  }

  function orderTotal() {
    const subtotal = window.LuxeCart.total();
    return subtotal + (subtotal > 0 && subtotal < 2500 ? 99 : 0);
  }

  function renderCheckoutSummary() {
    const summary = document.getElementById("checkout-summary");
    if (!summary) return;
    const items = window.LuxeCart.read().filter((line) => lineProduct(line));
    if (!items.length) {
      summary.innerHTML = `<h2>Your order</h2><p class="summary-note">Your shopping bag is empty. Find a piece you love to get started.</p><a class="text-link" href="products.html">Explore the collection →</a>`;
      return;
    }
    const subtotal = window.LuxeCart.total();
    const delivery = subtotal >= 2500 ? 0 : 99;
    summary.innerHTML = `<h2>Your order <span>${window.LuxeCart.count()} ${window.LuxeCart.count() === 1 ? "item" : "items"}</span></h2><div class="checkout-order-lines">${items.map((line) => {
      const product = lineProduct(line);
      return `<div class="checkout-order-line"><img src="${escapeHtml(product.image)}" alt=""><span>${escapeHtml(product.name)}<small>${escapeHtml(line.color)} · ${escapeHtml(line.size)} · Qty ${line.quantity}</small></span><strong>${formatPrice(product.price * line.quantity)}</strong></div>`;
    }).join("")}</div><div class="summary-row"><span>Subtotal</span><span>${formatPrice(subtotal)}</span></div><div class="summary-row"><span>Delivery</span><span>${delivery ? formatPrice(delivery) : "Complimentary"}</span></div><div class="summary-row summary-total"><strong>Total</strong><strong>${formatPrice(subtotal + delivery)}</strong></div>`;
  }

  function setupCheckout() {
    const form = document.getElementById("checkout-form");
    if (!form) return;
    const checkoutContent = document.getElementById("checkout-content");
    const confirmation = document.getElementById("order-confirmation");
    const params = new URLSearchParams(window.location.search);
    if (params.get("confirmed") === "1") {
      const saved = sessionStorage.getItem("luxe-women-demo-confirmation");
      if (saved) {
        const order = JSON.parse(saved);
        checkoutContent.classList.add("hidden");
        confirmation.classList.remove("hidden");
        confirmation.innerHTML = `<span class="confirmation-mark">✓</span><p class="eyebrow">A LOVELY LITTLE MOMENT</p><h1>Thank you, ${escapeHtml(order.name)}.</h1><p>Your demo checkout is complete. No payment was collected and no real order was placed.</p><div class="confirmation-details"><span>Demo reference</span><strong>${escapeHtml(order.reference)}</strong><span>Selected payment method</span><strong>${escapeHtml(order.payment)}</strong><span>Demo total</span><strong>${formatPrice(order.total)}</strong></div><a class="button button-dark" href="products.html">Keep exploring <span>→</span></a>`;
        return;
      }
    }
    renderCheckoutSummary();
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      if (!window.LuxeCart.count()) {
        window.location.href = "products.html";
        return;
      }
      const data = new FormData(form);
      const order = {
        name: String(data.get("name")).trim(),
        payment: String(data.get("payment")),
        total: orderTotal(),
        reference: `DEMO-${Date.now().toString().slice(-8)}`
      };
      sessionStorage.setItem("luxe-women-demo-confirmation", JSON.stringify(order));
      window.LuxeCart.clear();
      window.location.href = "checkout.html?confirmed=1";
    });
  }

  function setupInteractions() {
    document.addEventListener("submit", (event) => {
      const search = event.target.closest("[data-search-form]");
      if (search) {
        event.preventDefault();
        const query = new FormData(search).get("q").trim();
        window.location.href = `products.html${query ? `?q=${encodeURIComponent(query)}` : ""}`;
      }
      const newsletter = event.target.closest("[data-newsletter]");
      if (newsletter) {
        event.preventDefault();
        const button = newsletter.querySelector("button");
        button.innerHTML = "You're on the list <span>✓</span>";
        button.disabled = true;
        const notice = newsletter.querySelector("small");
        notice.textContent = "Thank you for joining us. Newsletter sign-up is a demo and no email was sent.";
      }
    });

    document.addEventListener("click", (event) => {
      const searchToggle = event.target.closest("[data-search-toggle]");
      if (searchToggle && window.matchMedia("(max-width: 600px)").matches) {
        const searchForm = searchToggle.closest("[data-search-form]");
        if (!searchForm.classList.contains("search-open")) {
          event.preventDefault();
          searchForm.classList.add("search-open");
          searchForm.querySelector("input").focus();
          return;
        }
      }
      const menuToggle = event.target.closest("[data-menu-toggle]");
      if (menuToggle) {
        const nav = document.querySelector(".main-nav");
        const open = nav.classList.toggle("nav-open");
        menuToggle.setAttribute("aria-expanded", String(open));
        menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
        return;
      }
      const navLink = event.target.closest(".main-nav a");
      if (navLink) {
        document.querySelector(".main-nav").classList.remove("nav-open");
        document.querySelector("[data-menu-toggle]").setAttribute("aria-expanded", "false");
      }
      const wishButton = event.target.closest("[data-wishlist]");
      if (wishButton) {
        const saved = window.LuxeWishlist.toggle(wishButton.dataset.wishlist);
        wishButton.classList.toggle("is-saved", saved);
        wishButton.setAttribute("aria-pressed", String(saved));
        wishButton.setAttribute("aria-label", `${saved ? "Remove from" : "Add to"} wishlist`);
        return;
      }
      const addButton = event.target.closest("[data-add-cart], [data-detail-add]");
      if (addButton) {
        const id = addButton.dataset.addCart || addButton.dataset.detailAdd;
        const detail = addButton.closest("#product-detail");
        const size = detail && detail.querySelector(".size-option.selected") ? detail.querySelector(".size-option.selected").dataset.size : undefined;
        const color = detail && detail.querySelector(".color-option.selected") ? detail.querySelector(".color-option.selected").dataset.color : undefined;
        const quantity = detail && detail.querySelector("[data-quantity-value]") ? Number(detail.querySelector("[data-quantity-value]").textContent) : 1;
        window.LuxeCart.add(id, { size, color, quantity });
        const previous = addButton.innerHTML;
        addButton.innerHTML = "Added to bag <span>✓</span>";
        window.setTimeout(() => { if (addButton.isConnected) addButton.innerHTML = previous; }, 1300);
        return;
      }
      const buyButton = event.target.closest("[data-buy-now]");
      if (buyButton) {
        const detail = buyButton.closest("#product-detail");
        const size = detail.querySelector(".size-option.selected").dataset.size;
        const color = detail.querySelector(".color-option.selected").dataset.color;
        const quantity = Number(detail.querySelector("[data-quantity-value]").textContent);
        window.LuxeCart.add(buyButton.dataset.buyNow, { size, color, quantity });
        window.location.href = "checkout.html";
        return;
      }
      const quickViewButton = event.target.closest("[data-quick-view]");
      if (quickViewButton) {
        const product = products.find((item) => item.id === quickViewButton.dataset.quickView);
        if (!product) return;
        let dialog = document.getElementById("quick-view-dialog");
        if (!dialog) {
          dialog = document.createElement("dialog");
          dialog.id = "quick-view-dialog";
          dialog.className = "quick-view-dialog";
          document.body.appendChild(dialog);
        }
        dialog.innerHTML = `<button type="button" class="dialog-close" aria-label="Close quick view">×</button><img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}"><div class="quick-view-copy"><p class="eyebrow">${escapeHtml(product.category)}</p><h2>${escapeHtml(product.name)}</h2><p>${escapeHtml(product.description)}</p><p class="detail-price"><strong>${formatPrice(product.price)}</strong><del>${formatPrice(product.oldPrice)}</del></p><a class="button button-dark" href="product-details.html?id=${encodeURIComponent(product.id)}">Explore the details <span>→</span></a><button type="button" class="quick-add" data-add-cart="${escapeHtml(product.id)}">Add to bag</button></div>`;
        dialog.showModal();
        return;
      }
      if (event.target.closest(".dialog-close")) {
        const dialog = event.target.closest("dialog");
        if (dialog && dialog.open) dialog.close();
        return;
      }
      const quantityButton = event.target.closest("[data-quantity]");
      if (quantityButton) {
        const value = quantityButton.closest(".detail-info").querySelector("[data-quantity-value]");
        value.textContent = Math.max(1, Number(value.textContent) + Number(quantityButton.dataset.quantity));
        return;
      }
      const sizeButton = event.target.closest("[data-size]");
      if (sizeButton) {
        sizeButton.parentElement.querySelectorAll("[data-size]").forEach((button) => {
          button.classList.toggle("selected", button === sizeButton);
          button.setAttribute("aria-pressed", String(button === sizeButton));
        });
        return;
      }
      const colorButton = event.target.closest("[data-color]");
      if (colorButton) {
        colorButton.parentElement.querySelectorAll("[data-color]").forEach((button) => {
          button.classList.toggle("selected", button === colorButton);
          button.setAttribute("aria-pressed", String(button === colorButton));
        });
        const selected = document.getElementById("selected-color");
        if (selected) selected.textContent = colorButton.dataset.color;
        return;
      }
      const cartQuantity = event.target.closest("[data-cart-quantity]");
      if (cartQuantity) {
        const line = window.LuxeCart.read().find((item) => item.id === cartQuantity.dataset.id && item.size === cartQuantity.dataset.size && item.color === cartQuantity.dataset.color);
        if (line) window.LuxeCart.update(line.id, line.size, line.color, line.quantity + Number(cartQuantity.dataset.cartQuantity));
        return;
      }
      const removeButton = event.target.closest("[data-remove-line]");
      if (removeButton) {
        window.LuxeCart.remove(removeButton.dataset.id, removeButton.dataset.size, removeButton.dataset.color);
        return;
      }
      const moveButton = event.target.closest("[data-move-to-cart]");
      if (moveButton) {
        const product = products.find((item) => item.id === moveButton.dataset.moveToCart);
        if (product) {
          window.LuxeCart.add(product.id);
          window.LuxeWishlist.remove(product.id);
        }
      }
    });
    document.addEventListener("click", (event) => {
      const dialog = event.target;
      if (dialog instanceof HTMLDialogElement && dialog.open && event.target === dialog) dialog.close();
    });
  }

  function init() {
    applyBrandName();
    renderHeader();
    renderFooter();
    updateHeaderCounts();
    renderProductRows();
    setupCatalog();
    setupProductDetail();
    renderCart();
    renderWishlist();
    setupCheckout();
    setupInteractions();
    window.addEventListener("store:cart-change", () => {
      updateHeaderCounts();
      renderCart();
      renderCheckoutSummary();
    });
    window.addEventListener("store:wishlist-change", () => {
      updateHeaderCounts();
      renderWishlist();
      document.querySelectorAll("[data-wishlist]").forEach((button) => {
        const saved = window.LuxeWishlist.read().includes(button.dataset.wishlist);
        button.classList.toggle("is-saved", saved);
        button.setAttribute("aria-pressed", String(saved));
      });
      document.querySelectorAll("[data-products] .product-grid, .product-grid").forEach((grid) => {
        grid.querySelectorAll(".product-card").forEach((card) => {
          const button = card.querySelector("[data-wishlist]");
          if (!button) return;
          const saved = window.LuxeWishlist.read().includes(button.dataset.wishlist);
          button.classList.toggle("is-saved", saved);
          button.setAttribute("aria-pressed", String(saved));
        });
      });
    });
    window.addEventListener("store:storage-error", () => {
      window.alert("Your browser could not save this update. Check that browser storage is enabled.");
    });
  }

  document.addEventListener("DOMContentLoaded", init);
}());
