// app.js - how ChiGuide works.
// This starter works. Your job is to change it so it solves YOUR problem.

let activeCategory = "All";
let favorites = JSON.parse(localStorage.getItem("favorites") || "[]");

// Build one filter button per category, plus "All".
function buildFilters() {
  const categories = ["All", ...new Set(places.map(p => p.category))];
  const box = document.getElementById("filters");
  box.innerHTML = "";
  categories.forEach(cat => {
    const btn = document.createElement("button");
    btn.textContent = cat;
    btn.className = "filter" + (cat === activeCategory ? " active" : "");
    btn.addEventListener("click", () => { activeCategory = cat; buildFilters(); render(); });
    box.appendChild(btn);
  });
}

// Make one card for one place.
function makeCard(place) {
  const card = document.createElement("div");
  card.className = "card";
  const isFav = favorites.includes(place.name);
  card.innerHTML = `
    <div class="card-top">
      <h3>${place.name}</h3>
      <button class="fav">${isFav ? "★" : "☆"}</button>
    </div>
    <p class="meta">${place.category} · ${place.neighborhood} · ${place.cost === 0 ? "Free" : "$" + place.cost}</p>
    <p>${place.note}</p>`;
  card.querySelector(".fav").addEventListener("click", () => toggleFavorite(place.name));
  return card;
}

function toggleFavorite(name) {
  if (favorites.includes(name)) favorites = favorites.filter(n => n !== name);
  else favorites.push(name);
  localStorage.setItem("favorites", JSON.stringify(favorites));
  render();
}

// Show the places that match the search box, the filter and the favorites switch.
function render() {
  const text = document.getElementById("search").value.toLowerCase();
  const onlyFavs = document.getElementById("only-favs").checked;
  const list = document.getElementById("list");
  list.innerHTML = "";
  places
    .filter(p => activeCategory === "All" || p.category === activeCategory)
    .filter(p => p.name.toLowerCase().includes(text) || p.note.toLowerCase().includes(text))
    .filter(p => !onlyFavs || favorites.includes(p.name))
    .forEach(p => list.appendChild(makeCard(p)));
  if (!list.children.length) list.innerHTML = '<p class="empty">No places match. Try another filter.</p>';
}

// TODO idea: add a "Free only" switch.
// TODO idea: let people sort by neighborhood, or pick their own neighborhood first.
// TODO idea: add a form so people can suggest a new place.
// TODO idea: something only YOUR person needs. What would make them come back?

document.getElementById("search").addEventListener("input", render);
document.getElementById("only-favs").addEventListener("change", render);
buildFilters();
render();
