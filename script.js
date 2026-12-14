// Portfolio — interactions simples (menu mobile, terminal, filtres, formulaire)

document.addEventListener("DOMContentLoaded", function () {

  // Année automatique dans le pied de page
  document.getElementById("year").textContent = new Date().getFullYear();

  // ----- Menu mobile -----
  var burger = document.getElementById("burger");
  var navLinks = document.getElementById("navLinks");
  burger.addEventListener("click", function () {
    var open = navLinks.classList.toggle("open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  });
  navLinks.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      navLinks.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    }
  });

  // ----- Terminal décoratif : texte tapé lettre par lettre -----
  var terminal = document.getElementById("terminalText");
  var lines = [
    "$ whoami",
    "=> Administrateur Systèmes & Réseaux",
    "$ cat specialisation.txt",
    "=> Cybersécurité : pare-feu, durcissement, VPN",
    "$ ls competences/",
    "windows-server  linux  reseaux  proxmox  docker",
    "$ ./statut",
    "=> Stage du 14/06/2027 au 01/11/2027 — Brest et environs",
    "$ echo \"Bienvenue sur mon portfolio !\""
  ];
  var lineIndex = 0, charIndex = 0;

  function typeTerminal() {
    if (lineIndex >= lines.length) return;
    var line = lines[lineIndex];
    charIndex++;
    terminal.textContent = lines.slice(0, lineIndex).join("\n") + (lineIndex ? "\n" : "") + line.slice(0, charIndex);
    if (charIndex < line.length) {
      setTimeout(typeTerminal, 34);
    } else {
      lineIndex++;
      charIndex = 0;
      setTimeout(typeTerminal, line.startsWith("$") ? 420 : 180);
    }
  }
  typeTerminal();

  // ----- Apparition au scroll + barres de compétences -----
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");

      // Remplit les barres de compétences contenues dans l'élément révélé
      entry.target.querySelectorAll(".skill-bar span[data-level]").forEach(function (bar) {
        bar.style.width = bar.dataset.level + "%";
      });
      if (entry.target.classList.contains("skills-bars")) {
        entry.target.querySelectorAll(".skill-bar span[data-level]").forEach(function (bar) {
          bar.style.width = bar.dataset.level + "%";
        });
      }
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15 });

  document.querySelectorAll(".reveal").forEach(function (el) { observer.observe(el); });

  // ----- Filtre des projets -----
  var filterButtons = document.querySelectorAll(".filter-btn");
  var projectCards = document.querySelectorAll(".project-card");
  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      filterButtons.forEach(function (b) { b.classList.remove("active"); });
      button.classList.add("active");
      var filter = button.dataset.filter;
      projectCards.forEach(function (card) {
        // data-category peut contenir plusieurs catégories (ex. "systemes reseaux securite")
        var categories = (card.dataset.category || "").split(/\s+/);
        var show = filter === "tous" || categories.indexOf(filter) !== -1;
        card.classList.toggle("hidden", !show);
      });
    });
  });

  // ----- Formulaire de contact (démonstration) -----
  // Pour recevoir de vrais messages, branchez-le sur un service gratuit
  // comme Formspree ou Netlify Forms — voir README.md.
  var form = document.getElementById("contactForm");
  var note = document.getElementById("formNote");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    note.textContent = "Merci ! (Démo : reliez ce formulaire à votre e-mail — voir README.md)";
    form.reset();
  });
});
