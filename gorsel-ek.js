/* Biyolojik Yaş Hesaplayıcı — Görsel Kronometre, 9 Biyobelirteç Katkı Grafiği, 3 Tema ve Yazı Ölçeği.
   Levine PhenoAge hesaplama kodunu (phenoage.js) değiştirmez; yalnızca mevcut model ve form değerlerini görselleştirir. */
(function () {
  "use strict";

  var KEY = "biyo-tercih-v1";
  var TEMA_META = { light: "#f8f7f4", sepia: "#f3ead8", dark: "#1a1a2e" };
  var OLCEKLER = [1, 1.1, 1.2];
  var tercih = { tema: "light", yazi: 1 };

  function okuTercih() {
    try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; }
  }
  function yazTercih() {
    try { localStorage.setItem(KEY, JSON.stringify(tercih)); } catch (e) {}
  }

  function temaUygula(t) {
    var sec = t === "dark" || t === "sepia" ? t : "light";
    tercih.tema = sec;
    [document.documentElement, document.body].forEach(function (el) {
      if (!el) return;
      el.classList.remove("theme-dark", "theme-sepia", "theme-auto");
      if (sec === "dark") el.classList.add("theme-dark");
      else if (sec === "sepia") el.classList.add("theme-sepia");
    });
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", TEMA_META[sec]);
    Array.prototype.forEach.call(document.querySelectorAll("[data-tema]"), function (b) {
      b.setAttribute("aria-pressed", b.dataset.tema === sec ? "true" : "false");
    });
    yazTercih();
  }

  function yaziUygula(v) {
    var sec = OLCEKLER.indexOf(Number(v)) >= 0 ? Number(v) : 1;
    tercih.yazi = sec;
    document.documentElement.style.setProperty("--yazi-olcek", String(sec));
    var btn = document.getElementById("yazi-btn");
    if (btn) {
      btn.classList.toggle("buyuk", sec > 1);
      btn.title = "Yazı boyutu: %" + Math.round(sec * 100);
    }
    yazTercih();
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function ondalikTr(num) {
    return num.toFixed(1).replace(".", ",");
  }

  function arcPath(cx, cy, r, startDeg, endDeg) {
    var clampedEnd = Math.max(startDeg + 4, Math.min(startDeg + 355, endDeg));
    var a0 = (startDeg * Math.PI) / 180;
    var a1 = (clampedEnd * Math.PI) / 180;
    var x0 = cx + Math.cos(a0) * r;
    var y0 = cy + Math.sin(a0) * r;
    var x1 = cx + Math.cos(a1) * r;
    var y1 = cy + Math.sin(a1) * r;
    var large = clampedEnd - startDeg > 180 ? 1 : 0;
    return "M" + x0.toFixed(1) + "," + y0.toFixed(1) + " A" + r + "," + r + " 0 " + large + ",1 " + x1.toFixed(1) + "," + y1.toFixed(1);
  }

  function gorselGuncelle() {
    var host = document.getElementById("bioage-visual");
    var warnings = document.getElementById("resultWarnings");
    if (!host || !warnings || typeof model === "undefined" || !model || !Array.isArray(formTests) || !formTests.length) return;

    var hasHeadline = warnings.querySelector(".result-headline");
    if (!hasHeadline) {
      host.hidden = true;
      host.textContent = "";
      return;
    }

    var dobEl = document.getElementById("dob");
    var tdEl = document.getElementById("testdate");
    if (!dobEl || !tdEl || !dobEl.value || !tdEl.value) {
      host.hidden = true;
      return;
    }
    var dob = new Date(dobEl.value + "T00:00:00");
    var td = new Date(tdEl.value + "T00:00:00");
    var age = calculateAge(dob, td);
    if (!isFinite(age) || age < 20 || age > 150) {
      host.hidden = true;
      return;
    }

    var rawValues = [];
    var selectedUnits = [];
    for (var i = 0; i < formTests.length; i++) {
      var inp = document.getElementById(formTests[i].id);
      var sel = document.getElementById(formTests[i].id + "Unit");
      if (!inp || !sel) { host.hidden = true; return; }
      var val = parseFloat(String(inp.value || "").replace(",", "."));
      if (isNaN(val)) { host.hidden = true; return; }
      rawValues.push(val);
      selectedUnits.push(sel.value);
    }

    var canonicalValues = { age: age };
    for (var j = 0; j < formTests.length; j++) {
      var tid = formTests[j].id;
      canonicalValues[tid] = toCanonical(rawValues[j], selectedUnits[j], tid, canonicalValues);
    }

    var rollingTotal = 0;
    var medianCanon = { age: age };
    for (var k = 0; k < formTests.length; k++) {
      medianCanon[formTests[k].id] = getDefaultForAge(age, formTests[k].id);
    }

    var contribs = [];
    for (var m = 0; m < model.biomarkers.length; m++) {
      var bm = model.biomarkers[m];
      var mv = bm.test_id === "age"
        ? canonicalValues.age
        : fromCanonical(canonicalValues[bm.test_id], bm.unit, bm.test_id, canonicalValues);
      mv = applyTransform(mv, bm.transform, canonicalValues, bm.transform_floor);
      rollingTotal += mv * bm.coefficient;

      if (bm.test_id !== "age") {
        var medVal = fromCanonical(medianCanon[bm.test_id], bm.unit, bm.test_id, medianCanon);
        medVal = applyTransform(medVal, bm.transform, medianCanon, bm.transform_floor);
        var diffLog = (mv - medVal) * bm.coefficient;
        // Levine mortality model: ~10.9 years per unit linear predictor (1 / gamma_age where coef_age ≈ 0.0804 -> ~12.4 yrs)
        var approxYears = diffLog / 0.0804;
        var def = findTestDef(bm.test_id);
        var ad = def ? capitalizeFirst(def.name) : bm.test_id;
        var isDefault = document.getElementById(bm.test_id).classList.contains("default-value");
        contribs.push({ id: bm.test_id, ad: ad, years: approxYears, isDefault: isDefault });
      }
    }

    var res = calculateMortalityModel(rollingTotal, model.constants);
    if (!res || !isFinite(res.bioAge)) {
      host.hidden = true;
      return;
    }

    var bioAge = res.bioAge;
    var delta = bioAge - age;
    var deltaCls = delta <= -1 ? "genc" : (delta >= 1 ? "ileri" : "");
    var deltaTxt = Math.abs(delta) < 0.5
      ? "Takvim yaşıyla uyumlu"
      : (delta < 0 ? ondalikTr(Math.abs(delta)) + " yıl daha genç" : "+" + ondalikTr(delta) + " yıl ileri");

    // Twin-arc SVG Gauge (scale 20..100 mapped across -210deg..+30deg = 240deg sweep)
    var clampAge = function (a) { return Math.max(20, Math.min(100, a)); };
    var chronoEnd = -210 + ((clampAge(age) - 20) / 80) * 240;
    var bioEnd = -210 + ((clampAge(bioAge) - 20) / 80) * 240;
    var bioCol = delta <= -0.5 ? "var(--accent-emerald)" : (delta >= 0.5 ? "var(--accent-amber)" : "var(--calc-accent)");

    var gaugeSvg =
      '<svg viewBox="0 0 220 206" role="img" aria-label="Biyolojik yaş ve takvim yaşı karşılaştırma göstergesi">' +
        '<path d="' + arcPath(110, 108, 80, -210, 30) + '" fill="none" stroke="var(--calc-border)" stroke-width="10" stroke-linecap="round"/>' +
        '<path d="' + arcPath(110, 108, 64, -210, 30) + '" fill="none" stroke="var(--calc-border)" stroke-opacity="0.6" stroke-width="10" stroke-linecap="round"/>' +
        '<path d="' + arcPath(110, 108, 80, -210, chronoEnd) + '" fill="none" stroke="var(--calc-text-muted)" stroke-width="10" stroke-linecap="round"/>' +
        '<path d="' + arcPath(110, 108, 64, -210, bioEnd) + '" fill="none" stroke="' + bioCol + '" stroke-width="10" stroke-linecap="round"/>' +
        '<text x="110" y="99" text-anchor="middle" fill="' + bioCol + '" font-size="28" font-weight="700">' + esc(ondalikTr(bioAge)) + '</text>' +
        '<text x="110" y="118" text-anchor="middle" fill="var(--calc-text-muted)" font-size="11" font-weight="600">BİYOLOJİK YAŞ</text>' +
        '<text x="110" y="170" text-anchor="middle" fill="var(--calc-text)" font-size="12.5" font-weight="600">Takvim yaşı: ' + esc(ondalikTr(age)) + ' yıl</text>' +
        '<g font-size="10.5" fill="var(--calc-text-muted)">' +
          '<circle cx="48" cy="192" r="4" fill="var(--calc-text-muted)"/><text x="56" y="196">Takvim</text>' +
          '<circle cx="122" cy="192" r="4" fill="' + bioCol + '"/><text x="130" y="196">PhenoAge</text>' +
        '</g>' +
      '</svg>';

    // Diverging horizontal bar chart for 9 biomarkers
    contribs.sort(function (a, b) { return Math.abs(b.years) - Math.abs(a.years); });
    var maxAbs = Math.max(2, Math.max.apply(null, contribs.map(function (c) { return Math.abs(c.years); })));
    var W = 440, rowH = 25, topPad = 22, H = topPad + contribs.length * rowH + 10;
    var labelW = 148, midX = labelW + 118, halfSpan = 104;

    var rowsSvg = contribs.map(function (c, idx) {
      var y = topPad + idx * rowH;
      var w = Math.min(halfSpan, Math.max(2, (Math.abs(c.years) / maxAbs) * halfSpan));
      var isYoung = c.years < 0;
      var bx = isYoung ? midX - w : midX;
      var col = c.isDefault ? "var(--calc-text-faint)" : (isYoung ? "var(--accent-emerald)" : "var(--accent-amber)");
      var lbl = c.ad.length > 21 ? c.ad.slice(0, 20) + "…" : c.ad;
      var valStr = c.isDefault ? "ort." : ((c.years >= 0 ? "+" : "−") + ondalikTr(Math.abs(c.years)) + " y");
      return (
        '<g>' +
          '<text x="' + (labelW - 8) + '" y="' + (y + 13) + '" text-anchor="end" fill="var(--calc-text)" font-size="11.5" font-weight="500">' + esc(lbl) + '</text>' +
          '<rect x="' + bx.toFixed(1) + '" y="' + (y + 3) + '" width="' + w.toFixed(1) + '" height="13" rx="4" fill="' + col + '" fill-opacity="' + (c.isDefault ? "0.35" : "0.86") + '"/>' +
          '<text x="' + (W - 4) + '" y="' + (y + 13) + '" text-anchor="end" fill="' + col + '" font-size="11" font-weight="700">' + esc(valStr) + '</text>' +
        '</g>'
      );
    }).join("");

    var barsSvg =
      '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Dokuz biyobelirtecin biyolojik yaşa göreli katkı yönü">' +
        '<text x="' + (midX - 8) + '" y="13" text-anchor="end" fill="var(--accent-emerald)" font-size="10.5" font-weight="700">← Daha genç yön</text>' +
        '<text x="' + (midX + 8) + '" y="13" text-anchor="start" fill="var(--accent-amber)" font-size="10.5" font-weight="700">Daha ileri yön →</text>' +
        '<line x1="' + midX + '" y1="18" x2="' + midX + '" y2="' + (H - 6) + '" stroke="var(--calc-border)" stroke-width="1.3" stroke-dasharray="3 3"/>' +
        rowsSvg +
      '</svg>';

    host.innerHTML =
      '<div class="bv-head">' +
        '<h2>Biyolojik Yaş ve 9 Biyobelirteç Katkısı</h2>' +
        '<span class="bv-delta ' + deltaCls + '">' + esc(deltaTxt) + '</span>' +
      '</div>' +
      '<div class="bv-grid">' +
        '<div class="bv-gauge">' + gaugeSvg + '</div>' +
        '<div class="bv-bars">' + barsSvg + '</div>' +
      '</div>' +
      '<p class="bv-note">Göreli çubuklar, girdiğiniz her bir belirtecin aynı yaştaki NHANES toplum ortancasına kıyasla Levine modelindeki ağırlıklı katkısını (yaklaşık yıl eşdeğeri) gösterir. Eğitim amaçlıdır.</p>';
    host.hidden = false;
  }

  function ornekDoldur() {
    var dobEl = document.getElementById("dob");
    var tdEl = document.getElementById("testdate");
    if (!dobEl || !tdEl) return;
    var bugun = new Date();
    var dogum = new Date(bugun.getFullYear() - 45, bugun.getMonth(), bugun.getDate() - 10);
    dobEl.value = toDateString(dogum);
    tdEl.value = toDateString(bugun);

    // Türkiye varsayılan birimleriyle örnek 45 yaş sağlıklı profil değerleri
    var ornek = {
      albumin: "4,6",
      creatinine: "0,82",
      glucose: "86",
      crp: "1,1",
      wbc: "5,8",
      lymphocyte: "34",
      mcv: "88",
      rcdw: "12,4",
      ap: "60"
    };
    Object.keys(ornek).forEach(function (id) {
      var inp = document.getElementById(id);
      if (inp) {
        inp.classList.remove("default-value");
        inp.value = ornek[id];
      }
    });
    if (typeof calculateResult === "function") calculateResult();
    setTimeout(gorselGuncelle, 40);
  }

  function formuTemizle() {
    var dobEl = document.getElementById("dob");
    if (dobEl) dobEl.value = "";
    if (Array.isArray(formTests)) {
      formTests.forEach(function (ft) {
        var inp = document.getElementById(ft.id);
        if (inp) {
          inp.classList.remove("default-value");
          inp.value = "";
        }
      });
    }
    if (typeof calculateResult === "function") calculateResult();
    setTimeout(gorselGuncelle, 40);
  }

  function baslat() {
    var kayit = okuTercih();
    temaUygula(kayit.tema || "light");
    yaziUygula(kayit.yazi || 1);

    Array.prototype.forEach.call(document.querySelectorAll("[data-tema]"), function (b) {
      b.addEventListener("click", function () { temaUygula(b.dataset.tema); });
    });
    var yBtn = document.getElementById("yazi-btn");
    if (yBtn) {
      yBtn.addEventListener("click", function () {
        var idx = OLCEKLER.indexOf(Number(tercih.yazi) || 1);
        yaziUygula(OLCEKLER[(idx + 1) % OLCEKLER.length]);
      });
    }
    var demoBtn = document.getElementById("btn-demo-fill");
    if (demoBtn) demoBtn.addEventListener("click", ornekDoldur);
    var clrBtn = document.getElementById("btn-demo-clear");
    if (clrBtn) clrBtn.addEventListener("click", formuTemizle);

    var warnings = document.getElementById("resultWarnings");
    if (warnings && typeof MutationObserver !== "undefined") {
      var timer = null;
      var obs = new MutationObserver(function () {
        clearTimeout(timer);
        timer = setTimeout(gorselGuncelle, 50);
      });
      obs.observe(warnings, { childList: true, subtree: true });
    }
    setTimeout(gorselGuncelle, 350);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", baslat);
  else baslat();
})();

/* 12 Aralık 2026 lansmanına dek GitHub Pages üzerinde ← Rehberler bağlantısını GitHub giriş vitrinine yönlendir */
(function(){if(typeof location==="undefined"||!location.hostname.endsWith("github.io"))return;if(Date.now()>=Date.parse("2026-12-12T00:00:00+03:00"))return;var fn=function(){document.querySelectorAll('a[href*="miracbarisusta.com/rehberler"]').forEach(function(a){a.href="https://github.com/hypothermia15#rehberler";});};if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fn);else fn();})();
