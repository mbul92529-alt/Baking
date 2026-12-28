(() => {
  const showError = (message) => {
    let box = document.getElementById("gameErrorNotice");
    if (!box) {
      box = document.createElement("div");
      box.id = "gameErrorNotice";
      box.style.cssText = "position:fixed;z-index:99999;left:12px;right:12px;bottom:12px;background:#7b1f2b;color:white;padding:12px 16px;border-radius:12px;font:bold 13px Arial;box-shadow:0 4px 18px #0005";
      document.body.appendChild(box);
    }
    box.textContent = "GAME ERROR: " + message;
  };
  window.addEventListener("error", event => showError(event.message || "JavaScript gagal dijalankan"));
  window.addEventListener("unhandledrejection", event => showError("Promise: " + (event.reason?.message || String(event.reason))));
  document.addEventListener("click", event => {
    const target = event.target instanceof Element ? event.target.closest("#go, #startBtn") : null;
    if (!target) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    target.blur();
    if (typeof window.startSweetBakery === "function") {
      window.startSweetBakery();
    } else {
      showError("script.js belum termuat. Periksa koneksi atau cache, lalu muat ulang.");
    }
  }, true);
})();