(() => {
  "use strict";

  /* ---------- Produkte ---------- */
  const products = [
    { cat: "gewuerze",   tag: "Reines Gewürz", name: "Pfeffer schwarz, grob", desc: "Kräftig-aromatisch, frisch geschrotet für Wurst und Steak.", color: "#3b2e26" },
    { cat: "gewuerze",   tag: "Reines Gewürz", name: "Paprika edelsüß",       desc: "Mild, fruchtig und farbintensiv – der Klassiker.",            color: "#b8321f" },
    { cat: "gewuerze",   tag: "Reines Gewürz", name: "Kurkuma gemahlen",      desc: "Erdig-warm mit leuchtend goldener Farbe.",                    color: "#d99414" },
    { cat: "gewuerze",   tag: "Reines Gewürz", name: "Majoran gerebelt",      desc: "Unverzichtbar für Leberwurst und Kartoffelgerichte.",         color: "#6b8a42" },
    { cat: "mischungen", tag: "Mischung",      name: "Bratwurst Gold",        desc: "Ausgewogene Würzung mit Muskat, Ingwer und Zitronennote.",    color: "#c9a35c" },
    { cat: "mischungen", tag: "Mischung",      name: "Gyros-Würzer",          desc: "Mediterran mit Oregano, Knoblauch und Paprika.",              color: "#a6491f" },
    { cat: "mischungen", tag: "Mischung",      name: "Curry Madras",          desc: "Vollmundig-scharf mit Koriander, Kreuzkümmel und Bockshornklee.", color: "#c97a16" },
    { cat: "marinaden",  tag: "Marinade",      name: "Grill-Marinade Rauchig", desc: "Mit Raucharoma und brauner Zuckernote für Spareribs.",       color: "#6e2a17" },
    { cat: "marinaden",  tag: "Marinade",      name: "Kräuter-Knoblauch",     desc: "Frische Kräuter, viel Knoblauch – ideal für Geflügel.",       color: "#58763a" },
    { cat: "marinaden",  tag: "Marinade",      name: "Chili-Limette",         desc: "Fruchtig-scharf, perfekt für Garnelen und Gemüse.",           color: "#d2512c" },
    { cat: "saucen",     tag: "Sauce",         name: "Currysauce Klassik",    desc: "Die Basis für die perfekte Currywurst.",                      color: "#b4401f" },
    { cat: "saucen",     tag: "Dip",           name: "Kräuterdip Garten",     desc: "Cremige Würzbasis für Quark- und Joghurtdips.",               color: "#7d9b4c" }
  ];

  const grid = document.getElementById("products");
  function renderProducts(filter) {
    grid.innerHTML = "";
    products
      .filter(p => filter === "alle" || p.cat === filter)
      .forEach((p, i) => {
        const el = document.createElement("article");
        el.className = "product";
        el.style.animationDelay = (i * 50) + "ms";
        el.innerHTML = `
          <div class="product-visual" style="background:linear-gradient(135deg, ${p.color}22, ${p.color}44)">
            <div class="jar" style="--c:${p.color}"></div>
          </div>
          <div class="product-body">
            <span class="product-tag"></span>
            <h3></h3>
            <p></p>
          </div>`;
        el.querySelector(".product-tag").textContent = p.tag;
        el.querySelector("h3").textContent = p.name;
        el.querySelector("p").textContent = p.desc;
        grid.appendChild(el);
      });
  }
  document.querySelectorAll(".chip").forEach(chip => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".chip").forEach(c => { c.classList.remove("active"); c.setAttribute("aria-selected", "false"); });
      chip.classList.add("active");
      chip.setAttribute("aria-selected", "true");
      renderProducts(chip.dataset.filter);
    });
  });
  renderProducts("alle");

  /* ---------- Gewürz-Entdecker ---------- */
  const spices = [
    { name: "Pfeffer",     color: "#3b2e26", origin: "Indien, Vietnam, Brasilien", aroma: "Scharf, holzig, leicht zitronig", heat: 3, pairs: "Steak, Wurst, Saucen, Erdbeeren", tip: "Pfeffer erst kurz vor dem Servieren mahlen – so bleiben die ätherischen Öle erhalten." },
    { name: "Paprika",     color: "#b8321f", origin: "Spanien, Ungarn, Südamerika", aroma: "Fruchtig, süßlich, mild", heat: 1, pairs: "Gulasch, Geflügel, Kartoffeln", tip: "Paprikapulver nicht zu heiß anbraten, sonst wird es bitter. Lieber mit etwas Flüssigkeit ablöschen." },
    { name: "Kurkuma",     color: "#e9a324", origin: "Indien, Indonesien", aroma: "Erdig, warm, leicht bitter", heat: 1, pairs: "Curry, Reis, Linsen, Smoothies", tip: "Eine Prise schwarzer Pfeffer verstärkt die Wirkung von Kurkuma." },
    { name: "Kreuzkümmel", color: "#9a6b34", origin: "Indien, Türkei, Iran", aroma: "Nussig, erdig, intensiv", heat: 1, pairs: "Chili con Carne, Falafel, Hummus", tip: "Ganze Samen kurz ohne Fett anrösten – das Aroma wird deutlich runder." },
    { name: "Chili",       color: "#d2401f", origin: "Mexiko, Indien, China", aroma: "Fruchtig bis feurig", heat: 5, pairs: "Saucen, Marinaden, Schokolade", tip: "Die Schärfe sitzt vor allem in den Scheidewänden – nicht nur in den Kernen." },
    { name: "Muskat",      color: "#8a5a3c", origin: "Indonesien, Grenada", aroma: "Warm, süßlich, harzig", heat: 1, pairs: "Kartoffelpüree, Bratwurst, Béchamel", tip: "Frisch gerieben ist Muskat um ein Vielfaches aromatischer als vorgemahlen." },
    { name: "Majoran",     color: "#6b8a42", origin: "Ägypten, Deutschland, Frankreich", aroma: "Würzig, süßlich, blumig", heat: 0, pairs: "Leberwurst, Erbsensuppe, Bratkartoffeln", tip: "Getrockneten Majoran zwischen den Händen zerreiben, bevor er ins Gericht kommt." },
    { name: "Zimt",        color: "#a0522d", origin: "Sri Lanka, Indonesien", aroma: "Süß, warm, holzig", heat: 0, pairs: "Gebäck, Schmorgerichte, Kaffee", tip: "Ceylon-Zimt ist feiner und milder als Cassia – ideal für Desserts." }
  ];

  const picker = document.getElementById("spicePicker");
  const card = document.getElementById("spiceCard");
  const $ = id => document.getElementById(id);

  function showSpice(i) {
    const s = spices[i];
    picker.querySelectorAll("button").forEach((b, j) => {
      b.classList.toggle("active", i === j);
      b.setAttribute("aria-pressed", i === j);
    });
    $("spiceName").textContent = s.name;
    $("spiceOrigin").textContent = "Herkunft: " + s.origin;
    $("spiceAroma").textContent = s.aroma;
    $("spiceHeat").textContent = "🌶".repeat(s.heat) + "·".repeat(5 - s.heat);
    $("spiceHeat").setAttribute("aria-label", `Schärfe ${s.heat} von 5`);
    $("spicePairs").textContent = s.pairs;
    $("spiceTip").textContent = "💡 " + s.tip;
    $("spiceSwatch").style.setProperty("--c", s.color);
    card.classList.remove("swap");
    void card.offsetWidth;
    card.classList.add("swap");
  }

  spices.forEach((s, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.style.setProperty("--c", s.color);
    b.innerHTML = "<i></i>";
    b.append(s.name);
    b.addEventListener("click", () => showSpice(i));
    picker.appendChild(b);
  });
  showSpice(0);

  /* ---------- Header / Navigation ---------- */
  const header = document.querySelector(".site-header");
  const nav = document.querySelector(".main-nav");
  const toggle = document.querySelector(".nav-toggle");
  addEventListener("scroll", () => header.classList.toggle("scrolled", scrollY > 10), { passive: true });
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Menü schließen" : "Menü öffnen");
  });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }));

  /* ---------- Reveal + Zähler ---------- */
  function countUp(el) {
    const target = +el.dataset.count, suffix = el.dataset.suffix || "";
    const start = performance.now(), dur = 1600;
    const step = now => {
      const t = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(target * eased).toLocaleString("de-DE") + suffix;
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add("visible");
      e.target.querySelectorAll("[data-count]").forEach(countUp);
      io.unobserve(e.target);
    });
  }, { threshold: 0, rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));

  /* ---------- Kontaktformular (Demo) ---------- */
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  form.addEventListener("submit", e => {
    e.preventDefault();
    let ok = true;
    form.querySelectorAll("[required]").forEach(f => {
      const valid = f.value.trim() !== "" && (f.type !== "email" || /^\S+@\S+\.\S+$/.test(f.value));
      f.classList.toggle("invalid", !valid);
      if (!valid) ok = false;
    });
    if (!ok) {
      status.className = "form-status err";
      status.textContent = "Bitte füllen Sie alle Pflichtfelder korrekt aus.";
      return;
    }
    status.className = "form-status ok";
    status.textContent = "Vielen Dank! Ihre Nachricht wurde vorgemerkt. (Demo – es wird nichts versendet.)";
    form.reset();
  });

  $("year").textContent = new Date().getFullYear();
})();
