/**
 * Apply Catalog / Checkout / PDP Architect presentation flags on real pages
 */
(function () {
  "use strict";

  function applyCheckout() {
    const root = document.getElementById("checkoutSteps");
    if (!root || !window.NFStore) return;
    const s = NFStore.settings;
    if (s.checkoutShowGuestOption === false) {
      const guest = root.querySelector('input[name="co"]');
      if (guest) guest.closest("label")?.remove();
    }
    if (s.checkoutShowCouponField === false) {
      document.querySelectorAll("[data-promo-input], [data-promo-apply]").forEach((n) => {
        const field = n.closest(".nf-field") || n;
        field.style.display = "none";
      });
    }
    const place = document.getElementById("placeOrder");
    if (place && s.checkoutConfirmButtonLabel) place.textContent = s.checkoutConfirmButtonLabel;
    const summary = document.getElementById("coSummary");
    if (summary && s.checkoutShowOrderSummarySticky === false) {
      summary.style.position = "static";
    }
    if (s.checkoutShowTrustNote !== false) {
      const note = document.createElement("p");
      note.className = "nf-pdp-note";
      note.textContent = s.checkoutTrustNote || "Demo checkout — UI only.";
      root.parentElement?.insertBefore(note, root);
    }
    if (s.checkoutLayout === "steps") {
      root.classList.add("nf-checkout-steps--linear");
    }
  }

  function applyPdp() {
    if (!document.getElementById("nf-pdp") || !window.NFStore) return;
    const s = NFStore.settings;
    if (s.showMobileBuyBar === false) {
      document.querySelectorAll(".nf-mobile-buy").forEach((n) => (n.style.display = "none"));
    }
    if (s.stickyBuy === false) {
      document.querySelectorAll(".nf-sticky-buy").forEach((n) => n.classList.remove("nf-sticky-buy"));
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyCheckout();
    // PDP mounts async — retry shortly
    applyPdp();
    setTimeout(applyPdp, 50);
    setTimeout(applyPdp, 300);
  });
})();
