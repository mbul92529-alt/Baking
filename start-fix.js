(() => {
  const showError = (message) => {
    let box = document.getElementById("gameErrorNotice");
    if (!box) {
      box = document.createElement("div");
      box.id = "gameErrorNotice";
      box.style.cssText = "position:fixed;z-index:99999;left:12px;right:12px;bottom:12px;background:#7b1f2b;color:white;padding:12px 16px;border-radius:12px;font: bold 13px Arial;box-shadow:0 4px 18px #0005";
      document.body.appendChild(box);
    }
    box.textContent = "GAME ERROR: " + message;
  };
  window.addEventListener("error", (event) => showError(event.message || "JavaScript gagal dijalankan"));
  document.addEventListener("click", (event) => {
    const button = event.target.closest("#go, #startBtn");
    if (!button) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (typeof advance === "function") {
      if (typeof step !== "undefined" && step === 0) advance(10);
      return;
    }
    showError("Mesin game belum berhasil dimuat. Muat ulang halaman; jika tetap muncul, kirim teks error ini.");
  }, true);
})();