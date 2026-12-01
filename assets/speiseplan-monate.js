/*
 * Speiseplan-Monate: blendet abgelaufene Monatspläne automatisch aus.
 *
 * Jeder Plan-Block trägt data-monat="JJJJ-MM".
 *  - Speiseplan-Seite (data-speiseplan-modus="alle"): alle Pläne ab dem
 *    laufenden Monat bleiben sichtbar (laufender + bereits gelieferter nächster).
 *  - Startseite (data-speiseplan-modus="aktuell"): nur der Plan des laufenden
 *    Monats (bzw. der neueste schon begonnene).
 * Sicherheitsnetz: Ist kein Plan mehr aktuell, bleibt der neueste sichtbar,
 * damit die Seite nie leer ist. Ohne JavaScript sind einfach alle sichtbar.
 */
(function () {
  var jetzt = new Date();
  var heute = jetzt.getFullYear() + "-" + String(jetzt.getMonth() + 1).padStart(2, "0");

  document.querySelectorAll("[data-speiseplan-modus]").forEach(function (bereich) {
    var modus = bereich.getAttribute("data-speiseplan-modus");
    var bloecke = Array.prototype.slice.call(bereich.querySelectorAll("[data-monat]"));
    if (!bloecke.length) return;

    var monate = bloecke.map(function (b) { return b.getAttribute("data-monat"); });
    var sortiert = monate.slice().sort();
    var neuester = sortiert[sortiert.length - 1];
    var begonnen = sortiert.filter(function (m) { return m <= heute; });
    var aktuell = begonnen.length ? begonnen[begonnen.length - 1] : sortiert[0];

    bloecke.forEach(function (b) {
      var m = b.getAttribute("data-monat");
      var zeigen;
      if (modus === "aktuell") {
        zeigen = m === aktuell;
      } else {
        zeigen = m >= heute || (neuester < heute && m === neuester);
      }
      if (!zeigen) b.style.display = "none";
    });
  });
})();
