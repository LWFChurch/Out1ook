/*
  Add or edit games in this array.
  Each game needs: id, name, category, icon, host, and url.
  The sample game URLs point to publicly playable pages on their current hosts;
  this project does not copy or redistribute those game files.
*/
const games = [
  {
    id: "cookie-clicker",
    name: "Cookie Clicker",
    category: "clicker",
    icon: "🍪",
    host: "Orteil",
    url: "https://orteil.dashnet.org/cookieclicker/"
  },
  {
    id: "idle-breakout",
    name: "Idle Breakout",
    category: "clicker",
    icon: "🧱",
    host: "Nintendoboi22 game page",
    url: "https://nintendoboi22.github.io/games/idle-breakout"
  },
  {
    id: "monkey-mart",
    name: "Monkey Mart",
    category: "arcade",
    icon: "🐒",
    host: "Nintendoboi22 game page",
    url: "https://nintendoboi22.github.io/games/monkey-mart"
  },
  {
    id: "slope",
    name: "Slope",
    category: "arcade",
    icon: "🟢",
    host: "Nintendoboi22 game page",
    url: "https://nintendoboi22.github.io/games/slope"
  },
  {
    id: "google-snake",
    name: "Google Snake",
    category: "arcade",
    icon: "🐍",
    host: "Nintendoboi22 game page",
    url: "https://nintendoboi22.github.io/games/Google-snake"
  },
  {
    id: "hextris",
    name: "Hextris",
    category: "puzzle",
    icon: "⬡",
    host: "Nintendoboi22 game page",
    url: "https://nintendoboi22.github.io/games/hextris"
  },
  {
    id: "2048",
    name: "2048",
    category: "puzzle",
    icon: "🔢",
    host: "Nintendoboi22 game page",
    url: "https://nintendoboi22.github.io/games/2048"
  },
  {
    id: "retro-bowl",
    name: "Retro Bowl",
    category: "arcade",
    icon: "🏈",
    host: "Nintendoboi22 game page",
    url: "https://nintendoboi22.github.io/games/retro-bowl"
  }
];

const FAVORITES_KEY = "pixel-arcade-favorites-v1";
const listElement = document.getElementById("game-list");
const favoriteListElement = document.getElementById("favorite-list");
const searchInput = document.getElementById("search-input");
const emptyState = document.getElementById("empty-state");
const playerScreen = document.getElementById("player");
const gameFrame = document.getElementById("game-frame");
const playerTitle = document.getElementById("player-title");
const newTabLink = document.getElementById("new-tab-link");
const fallbackLink = document.getElementById("fallback-link");

let currentFilter = "all";
let favorites = loadFavorites();

function loadFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
    return new Set(Array.isArray(saved) ? saved.filter(id => typeof id === "string") : []);
  } catch (error) {
    console.warn("Could not read saved favorites:", error);
    return new Set();
  }
}

function saveFavorites() {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify([...favorites]));
  } catch (error) {
    console.warn("Could not save favorites:", error);
  }
}

function getGame(id) {
  return games.find(game => game.id === id);
}

function createGameRow(game, index) {
  const row = document.createElement("article");
  row.className = "game-row";

  const icon = document.createElement("span");
  icon.className = "game-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = game.icon;

  const info = document.createElement("div");
  info.className = "game-info";
  const name = document.createElement("span");
  name.className = "game-name";
  name.textContent = game.name;
  const meta = document.createElement("span");
  meta.className = "game-meta";
  meta.textContent = `${game.category.toUpperCase()} · ${game.host}`;
  info.append(name, meta);

  const number = document.createElement("span");
  number.className = "game-index";
  number.textContent = `#${String(index + 1).padStart(2, "0")}`;

  const play = document.createElement("button");
  play.className = "play-button";
  play.type = "button";
  play.textContent = "PLAY ▶";
  play.addEventListener("click", () => openGame(game.id));

  const favorite = document.createElement("button");
  favorite.className = `favorite-button${favorites.has(game.id) ? " is-favorite" : ""}`;
  favorite.type = "button";
  favorite.setAttribute("aria-label", `${favorites.has(game.id) ? "Remove" : "Add"} ${game.name} ${favorites.has(game.id) ? "from" : "to"} favorites`);
  favorite.setAttribute("aria-pressed", String(favorites.has(game.id)));
  favorite.textContent = favorites.has(game.id) ? "★" : "☆";
  favorite.addEventListener("click", () => toggleFavorite(game.id));

  row.append(icon, info, number, play, favorite);
  return row;
}

function renderGames() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = games.filter(game => {
    const matchesText = `${game.name} ${game.category} ${game.host}`.toLowerCase().includes(query);
    const matchesCategory = currentFilter === "all" || game.category === currentFilter;
    return matchesText && matchesCategory;
  });

  listElement.replaceChildren(...filtered.map(game => createGameRow(game, games.indexOf(game))));
  emptyState.hidden = filtered.length > 0;
  document.getElementById("game-count").textContent = String(games.length);
  document.getElementById("favorite-count").textContent = String(favorites.size);
  renderFavorites();
}

function renderFavorites() {
  const savedGames = [...favorites].map(getGame).filter(Boolean);
  if (!savedGames.length) {
    const note = document.createElement("p");
    note.className = "muted-note";
    note.textContent = "Nothing here yet. Tap the ☆ beside a game to save it.";
    favoriteListElement.replaceChildren(note);
    return;
  }

  const items = savedGames.map(game => {
    const row = document.createElement("div");
    row.className = "favorite-item";
    const play = document.createElement("button");
    play.type = "button";
    play.textContent = `${game.icon}  ${game.name}`;
    play.addEventListener("click", () => openGame(game.id));
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove-favorite";
    remove.textContent = "×";
    remove.setAttribute("aria-label", `Remove ${game.name} from favorites`);
    remove.addEventListener("click", () => toggleFavorite(game.id));
    row.append(play, remove);
    return row;
  });
  favoriteListElement.replaceChildren(...items);
}

function toggleFavorite(id) {
  if (favorites.has(id)) favorites.delete(id);
  else favorites.add(id);
  saveFavorites();
  renderGames();
}

function openGame(id) {
  const game = getGame(id);
  if (!game) return;
  playerTitle.textContent = game.name;
  newTabLink.href = game.url;
  fallbackLink.href = game.url;
  gameFrame.src = game.url;
  playerScreen.hidden = false;
  document.body.style.overflow = "hidden";
  document.title = `${game.name} | Pixel Arcade`;
  document.getElementById("back-button").focus();
}

function closeGame() {
  playerScreen.hidden = true;
  gameFrame.src = "about:blank";
  document.body.style.overflow = "";
  document.title = "Pixel Arcade";
}

document.getElementById("back-button").addEventListener("click", closeGame);
document.getElementById("fullscreen-button").addEventListener("click", async () => {
  try {
    if (!document.fullscreenElement) await playerScreen.requestFullscreen();
    else await document.exitFullscreen();
  } catch (error) {
    console.warn("Fullscreen is not available:", error);
  }
});

searchInput.addEventListener("input", renderGames);
document.getElementById("filter-row").addEventListener("click", event => {
  const button = event.target.closest("button[data-filter]");
  if (!button) return;
  currentFilter = button.dataset.filter;
  document.querySelectorAll(".filter-chip").forEach(chip => chip.classList.toggle("active", chip === button));
  renderGames();
});

document.addEventListener("keydown", event => {
  const activeTag = document.activeElement?.tagName;
  const typing = activeTag === "INPUT" || activeTag === "TEXTAREA";
  if (event.key === "/" && !typing && playerScreen.hidden) {
    event.preventDefault();
    searchInput.focus();
  }
  if (event.key === "Escape" && !playerScreen.hidden) closeGame();
});

function updateTimeCounter() {
  const elapsed = Math.floor((Date.now() - visitStartedAt) / 1000);
  const minutes = Math.floor(elapsed / 60).toString().padStart(2, "0");
  const seconds = (elapsed % 60).toString().padStart(2, "0");
  document.getElementById("time-counter").textContent = `${minutes}:${seconds}`;
}

const visitStartedAt = Date.now();
renderGames();
updateTimeCounter();
window.setInterval(updateTimeCounter, 1000);
