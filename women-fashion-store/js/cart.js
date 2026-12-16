(function () {
  const STORAGE_KEY = "luxe-women-cart-v1";

  function read() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (!Array.isArray(saved)) return [];
      return saved.filter((line) => line && typeof line.id === "string" && Number.isInteger(line.quantity) && line.quantity > 0);
    } catch (error) {
      console.error("Could not read the saved shopping bag.", error);
      return [];
    }
  }

  function write(items) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
      console.error("Could not save the shopping bag in this browser.", error);
      window.dispatchEvent(new CustomEvent("store:storage-error"));
    }
    window.dispatchEvent(new CustomEvent("store:cart-change"));
  }

  function add(id, options) {
    const product = window.STORE_PRODUCTS.find((item) => item.id === id);
    if (!product) return false;
    const settings = options || {};
    const size = settings.size || product.sizes[0];
    const color = settings.color || product.colors[0];
    const items = read();
    const existing = items.find((line) => line.id === id && line.size === size && line.color === color);
    if (existing) existing.quantity += Math.max(1, Number(settings.quantity) || 1);
    else items.push({ id, size, color, quantity: Math.max(1, Number(settings.quantity) || 1) });
    write(items);
    return true;
  }

  function update(id, size, color, quantity) {
    const items = read();
    const line = items.find((item) => item.id === id && item.size === size && item.color === color);
    if (!line) return;
    if (quantity <= 0) write(items.filter((item) => item !== line));
    else {
      line.quantity = Math.floor(quantity);
      write(items);
    }
  }

  function remove(id, size, color) {
    write(read().filter((item) => !(item.id === id && item.size === size && item.color === color)));
  }

  function clear() {
    write([]);
  }

  function count() {
    return read().reduce((total, item) => total + item.quantity, 0);
  }

  function total() {
    return read().reduce((sum, line) => {
      const product = window.STORE_PRODUCTS.find((item) => item.id === line.id);
      return sum + (product ? product.price * line.quantity : 0);
    }, 0);
  }

  window.LuxeCart = { read, add, update, remove, clear, count, total };
}());
