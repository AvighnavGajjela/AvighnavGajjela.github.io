// Small helpers: email link (kept out of plain HTML so spam bots can't scrape it)
// and project cards rendered from data/projects.json.
(function () {
  var user = "avighnavgajjela", host = "gmail.com";
  document.querySelectorAll("[data-email]").forEach(function (el) {
    var addr = user + "@" + host;
    el.href = "mailto:" + addr;
    el.textContent = addr;
  });

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  document.querySelectorAll("[data-projects]").forEach(function (box) {
    var limit = parseInt(box.getAttribute("data-projects"), 10) || 0;
    fetch("data/projects.json")
      .then(function (r) { return r.json(); })
      .then(function (list) {
        if (limit) list = list.slice(0, limit);
        box.innerHTML = list.map(function (p) {
          var tags = (p.tags || []).map(function (t) { return '<span class="tag">' + esc(t) + "</span>"; }).join("");
          var links = (p.links || []).map(function (l) {
            return '<a href="' + esc(l.url) + '">' + esc(l.label) + " &rarr;</a>";
          }).join("");
          return '<article class="card">' +
            '<div class="meta"><span class="status">' + esc(p.status || "") + "</span></div>" +
            "<h3>" + esc(p.title) + "</h3>" +
            "<p>" + esc(p.summary) + "</p>" +
            '<div class="meta">' + tags + "</div>" +
            (p.note ? '<p class="note">' + esc(p.note) + "</p>" : "") +
            (links ? '<div class="links">' + links + "</div>" : "") +
            "</article>";
        }).join("");
      })
      .catch(function () { box.innerHTML = "<p>Projects could not load.</p>"; });
  });
})();
