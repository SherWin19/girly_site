(() => {
  const notes = window.DIARY_NOTES || [];
  const stack = document.querySelector("#note-stack");
  const icons = { like: "👍", love: "💗", dislike: "👎" };
  let counts = read("diary-reactions");
  let voted = read("diary-votes");

  function read(key) { try { return JSON.parse(localStorage.getItem(key) || "{}"); } catch { return {}; } }
  function save() { localStorage.setItem("diary-reactions", JSON.stringify(counts)); localStorage.setItem("diary-votes", JSON.stringify(voted)); }
  function digits(value) { return String(value).replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]); }
  function reactions(note) {
    return Object.entries(icons).map(([key, icon]) => `<button type="button" data-reaction="${key}" class="${voted[note.slug] === key ? "selected" : ""}" aria-label="واکنش ${key}"><span>${icon}</span><b>${digits(counts[note.slug]?.[key] || 0)}</b></button>`).join("");
  }
  function card(note, index) {
    const open = index === 0;
    return `<article class="note-card ${open ? "is-open" : ""}" style="--accent:${note.color};--tilt:${index % 2 ? ".35deg" : "-.25deg"}" data-slug="${note.slug}"><button type="button" class="note-summary" aria-expanded="${open}"><span class="note-number">${digits(String(index + 1).padStart(2,"0"))}</span><span class="note-meta"><span>${note.category}</span><time>${note.date}</time></span><strong>${note.title}</strong><span class="note-teaser">${note.excerpt}</span><span class="expand-icon" aria-hidden="true">${open ? "−" : "+"}</span></button><div class="note-details" aria-hidden="${!open}"><div class="note-content">${note.html}</div><div class="reaction-row"><span>نظرت چی بود؟</span>${reactions(note)}</div></div></article>`;
  }
  stack.innerHTML = notes.map(card).join("");

  stack.addEventListener("click", event => {
    const summary = event.target.closest(".note-summary");
    if (summary) {
      const card = summary.closest(".note-card");
      const wasOpen = card.classList.contains("is-open");
      document.querySelectorAll(".note-card.is-open").forEach(item => { item.classList.remove("is-open"); item.querySelector(".note-summary").setAttribute("aria-expanded","false"); item.querySelector(".note-details").setAttribute("aria-hidden","true"); item.querySelector(".expand-icon").textContent = "+"; });
      if (!wasOpen) { card.classList.add("is-open"); summary.setAttribute("aria-expanded","true"); card.querySelector(".note-details").setAttribute("aria-hidden","false"); card.querySelector(".expand-icon").textContent = "−"; }
      return;
    }
    const button = event.target.closest("[data-reaction]");
    if (!button) return;
    const card = button.closest(".note-card"), slug = card.dataset.slug, key = button.dataset.reaction, previous = voted[slug];
    counts[slug] ||= { like:0, love:0, dislike:0 };
    if (previous) counts[slug][previous] = Math.max(0, counts[slug][previous] - 1);
    if (previous !== key) { counts[slug][key]++; voted[slug] = key; } else delete voted[slug];
    save();
    card.querySelectorAll("[data-reaction]").forEach(item => { const itemKey = item.dataset.reaction; item.classList.toggle("selected", voted[slug] === itemKey); item.querySelector("b").textContent = digits(counts[slug][itemKey]); });
  });
})();
