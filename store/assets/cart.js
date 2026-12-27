/* Rosol cart — localStorage only, no backend. Key: rosol_cart_v1
   Prices are LATIN digits by decision (see STATE.md 2026-12-27). */
(function () {
  var KEY = "rosol_cart_v1";
  var PKG = {
    basic:   { id: "basic",   name: "الأساسي",  price: 300 },
    premium: { id: "premium", name: "بريميوم",  price: 500 },
    ult:     { id: "ult",     name: "ألتيميت",  price: 700 }
  };

  function read() {
    try {
      var raw = localStorage.getItem(KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }
  function write(arr) {
    try { localStorage.setItem(KEY, JSON.stringify(arr)); } catch (e) {}
    document.dispatchEvent(new CustomEvent("rosol:cart", { detail: { items: arr } }));
    paintBadge();
    return arr;
  }
  function keyOf(id, pkg) { return id + "::" + pkg; }

  function add(id, pkg, extra) {
    pkg = PKG[pkg] ? pkg : "basic";
    var arr = read(), k = keyOf(id, pkg), found = false;
    for (var i = 0; i < arr.length; i++) {
      if (arr[i].k === k) { arr[i].qty = Math.min(9, (arr[i].qty || 1) + 1); found = true; }
    }
    if (!found) {
      var item = { k: k, id: id, pkg: pkg, name: (extra && extra.name) || id, img: (extra && extra.img) || "", price: PKG[pkg].price, qty: 1 };
      arr.push(item);
    }
    return write(arr);
  }
  function remove(k) { return write(read().filter(function (x) { return x.k !== k; })); }
  function setQty(k, q) {
    var arr = read();
    for (var i = 0; i < arr.length; i++) {
      if (arr[i].k === k) { arr[i].qty = Math.max(1, Math.min(9, q | 0)); }
    }
    return write(arr);
  }
  function clear() { return write([]); }
  function count() { return read().reduce(function (s, x) { return s + (x.qty || 1); }, 0); }
  function total() { return read().reduce(function (s, x) { return s + (x.price || 0) * (x.qty || 1); }, 0); }
  function money(n) { return String(n) + " ج.م"; }

  function paintBadge() {
    var n = count();
    var els = document.querySelectorAll("[data-cart-count]");
    for (var i = 0; i < els.length; i++) {
      els[i].textContent = n ? String(n) : "";
      els[i].style.display = n ? "inline-flex" : "none";
    }
  }

  window.RosolCart = {
    PKG: PKG, read: read, add: add, remove: remove, setQty: setQty,
    clear: clear, count: count, total: total, money: money, paintBadge: paintBadge
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", paintBadge);
  } else { paintBadge(); }
  window.addEventListener("storage", function (e) { if (e.key === KEY) paintBadge(); });
})();
