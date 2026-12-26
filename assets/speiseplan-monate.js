/* Monatswechsel nach Berliner Zeit, auch bei geöffnetem Tab. */
(function () {
  var format = new Intl.DateTimeFormat("sv-SE", {timeZone:"Europe/Berlin",year:"numeric",month:"2-digit"});
  var letzterMonat;
  function aktualisieren() {
    var heute = format.format(new Date());
    if (heute === letzterMonat) return;
    letzterMonat = heute;
    document.querySelectorAll("[data-speiseplan-modus]").forEach(function (bereich) {
      var alle = bereich.dataset.speiseplanModus === "alle";
      var plaene = Array.from(bereich.querySelectorAll("[data-monat]"));
      var aktuell = plaene.some(function (p) { return p.dataset.monat === heute; });
      var archiv = plaene.map(function(p){ return p.dataset.monat; }).filter(function(m){return m < heute;}).sort().pop();
      bereich.querySelectorAll(".plan-status").forEach(function(el){ el.remove(); });
      if (!aktuell) {
        var info = document.createElement("p");
        info.className = "plan-status";
        info.textContent = "Der Speiseplan für diesen Monat ist noch nicht verfügbar.";
        bereich.prepend(info);
      }
      plaene.forEach(function (p) {
        var m = p.dataset.monat;
        var alt = !aktuell && alle && m === archiv;
        p.style.display = m === heute || (alle && m > heute) || alt ? "" : "none";
        if (alt) {
          var label = document.createElement("strong");
          label.className = "plan-status";
          label.textContent = "Archiv · ";
          p.prepend(label);
        }
      });
    });
  }
  aktualisieren();
  window.addEventListener("pageshow", aktualisieren);
  document.addEventListener("visibilitychange", aktualisieren);
  setInterval(aktualisieren, 60000);
})();