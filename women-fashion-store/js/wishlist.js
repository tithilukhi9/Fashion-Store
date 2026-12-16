(function () {
  const STORAGE_KEY = "luxe-women-wishlist-v1";

  function read() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (!Array.isArray(saved)) return [];
      return saved.filter((id) => typeof id === "string" && window.STORE_PRODUCTS.some((product) => product.id === id));
    } catch (error) {
      console.error("Could not read the saved wishlist.", error);
      return [];
    }
  }

  function write(ids) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch (error) {
      console.error("Could not save the wishlist in this browser.", error);
      window.dispatchEvent(new CustomEvent("store:storage-error"));
    }
    window.dispatchEvent(new CustomEvent("store:wishlist-change"));
  }

  function toggle(id) {
    if (!window.STORE_PRODUCTS.some((product) => product.id === id)) return false;
    const current = read();
    const exists = current.includes(id);
    write(exists ? current.filter((savedId) => savedId !== id) : current.concat(id));
    return !exists;
  }

  function remove(id) {
    write(read().filter((savedId) => savedId !== id));
  }

  window.LuxeWishlist = { read, toggle, remove };
}());
