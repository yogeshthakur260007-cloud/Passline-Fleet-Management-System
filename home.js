// Hash destinations use the same screen IDs as the dispatch workspace.
function showHome() {
  const icon = (key) => IC[key];
  const links = (ids) =>
    ids
      .map((n) => `<a href="#${n}">${icon(icons[n - 1])}${nav[n - 1]}</a>`)
      .join("");
  const dropdown = (name, ids) =>
    `<details><summary>${name}<span></span></summary><div>${links(ids)}</div></details>`;
  const home = document.createElement("section");
  home.className = "home";
  home.innerHTML = `
    <div class="scenery"></div>
    <header>
      <div class="brand"><b>${icon("route")}</b>Passline</div>
      <nav aria-label="Fleet navigation">
        <a href="#1">Overview</a>
        ${dropdown("Fleet", [2, 3, 4])}
        ${dropdown("Operations", [5, 6, 8])}
        <a href="#7">Reports</a>
      </nav>
      <a class="login" href="#0">Sign in <span>↗</span></a>
      <details class="mobileNav"><summary aria-label="Menu">${icon("menu")}</summary><div>${links([1, 2, 3, 4, 5, 6, 7, 8, 9])}</div></details>
    </header>
    <article>
      <div class="eyebrow">Fleet management</div>
      <h1>Your fleet,<br>in full view<span>.</span></h1>
      <p>Track vehicles, manage drivers and schedule service across the Punjab–Himachal corridor.</p>
      <div class="actions"><a href="#1">Open dashboard <span>→</span></a><a href="#2">${icon("map")} View map</a></div>
    </article>
    <footer>
      <div class="metrics">
        <a href="#3"><strong>08</strong>Vehicles</a>
        <a href="#14"><strong>05</strong>On the road</a>
        <a href="#8"><strong>03</strong>Open alerts</a>
      </div>
      <a href="#2" class="route"><small>North corridor</small>Jalandhar <i></i> Mandi</a>
    </footer>`;
  const menus = [...home.querySelectorAll("details")];
  home.addEventListener("click", (event) =>
    menus.forEach((m) => {
      if (!m.contains(event.target)) m.open = false;
    }),
  );
  home.addEventListener("keydown", (event) => {
    if (event.key === "Escape")
      menus
        .filter((m) => m.open)
        .forEach((m) => {
          m.open = false;
          m.querySelector("summary").focus();
        });
  });
  document.body.replaceChildren(home);
  document.title = "Passline | Fleet management";
  window.scrollTo(0, 0);
}
