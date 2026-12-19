// These entries link to publicly listed game pages. The game files are not
// copied into this project. Some hosts may prevent their pages being embedded.
const games = [
  ["2048", "puzzle", "2048"],
  ["2 Minute Football", "sports", "2MinuteFootball"],
  ["Basket Random", "sports", "basket-random"],
  ["Basketball Stars", "sports", "basketball-stars"],
  ["Bloxorz", "puzzle", "bloxors"],
  ["Block Blast", "puzzle", "block-blast"],
  ["Challenge The Runners", "arcade", "challenge-the-runners"],
  ["Chrome Dino", "arcade", "chrome-dino"],
  ["Cookie Clicker", "clicker", "https://orteil.dashnet.org/cookieclicker/"],
  ["Crossy Road", "arcade", "crossy-road"],
  ["Drift Boss", "racing", "drift-boss"],
  ["Drift Hunters", "racing", "drift-hunters"],
  ["Duck Life", "arcade", "duck-life-1"],
  ["Duck Life 2", "arcade", "duck-life-2"],
  ["Duck Life 3", "arcade", "duck-life-3"],
  ["Duck Life 4", "arcade", "duck-life-4"],
  ["Eggy Car", "racing", "eggy-car"],
  ["Flappy Bird", "arcade", "flappy-birb"],
  ["Geometry Dash", "platformer", "geometrydash"],
  ["Google Snake", "arcade", "Google-snake"],
  ["Grind Craft", "simulation", "grind-craft"],
  ["Helicopter", "arcade", "helicopter"],
  ["Hextris", "puzzle", "hextris"],
  ["Idle Breakout", "clicker", "idle-breakout"],
  ["Idle Web Tycoon", "clicker", "idle-web-tycoon"],
  ["Impossible Quiz", "puzzle", "impossiblequiz"],
  ["Impossible Quiz 2", "puzzle", "impossiblequiz-2"],
  ["Learn To Fly", "arcade", "learn-to-fly"],
  ["Learn To Fly 2", "arcade", "learn-to-fly-2"],
  ["Learn To Fly 3", "arcade", "learn-to-fly-3"],
  ["Learn To Fly Idle", "clicker", "learn-to-fly-idle"],
  ["Madalin Stunt Cars 2", "racing", "madalin-stunt-cars-2"],
  ["Monkey Mart", "simulation", "monkey-mart"],
  ["Moto X3M", "racing", "moto-x3m"],
  ["My Rusty Submarine", "simulation", "rusty-submarine"],
  ["Oh, Flip", "arcade", "oh-flip"],
  ["Other Tag", "arcade", "other-tag"],
  ["OVO", "platformer", "OVO"],
  ["Papa Louie", "cooking", "papa-louie"],
  ["Papa's Bakeria", "cooking", "papas-bakeria"],
  ["Papa's Burgeria", "cooking", "papas-burgeria"],
  ["Papa's Cheeseria", "cooking", "papas-cheeseria"],
  ["Papa's Cupcakeria", "cooking", "papas-cupcakeria"],
  ["Papa's Donuteria", "cooking", "papas-donuteria"],
  ["Papa's Freezeria", "cooking", "papas-freezeria"],
  ["Papa's Hotdoggeria", "cooking", "papas-hotdoggeria"],
  ["Papa's Pancakeria", "cooking", "papas-pancakeria"],
  ["Papa's Pastaria", "cooking", "papas-pastaria"],
  ["Papa's Pizzeria", "cooking", "papas-pizzeria"],
  ["Papa's Scooperia", "cooking", "papas-scooperia"],
  ["Papa's Sushiria", "cooking", "papas-sushiria"],
  ["Papa's Taco Mia", "cooking", "papas-taco-mia"],
  ["Papa's Wingeria", "cooking", "papas-wingeria"],
  ["Papery Planes", "arcade", "papery-planes"],
  ["Poly Track", "racing", "poly-track"],
  ["PC Breakdown", "simulation", "pc-breakdown"],
  ["Retro Bowl", "sports", "retro-bowl"],
  ["Riddle School 1", "puzzle", "Riddle-school-1"],
  ["Riddle School 2", "puzzle", "riddle-school-2"],
  ["Riddle School 3", "puzzle", "Riddle-School-3"],
  ["Riddle School 4", "puzzle", "Riddle-School-4"],
  ["Riddle School 5", "puzzle", "Riddle-School-5"],
  ["Run 2", "platformer", "run-2"],
  ["Slope", "arcade", "slope"],
  ["Snow Rider", "arcade", "snow-rider"],
  ["Snake.io", "arcade", "snake-io"],
  ["Soccer Random", "sports", "soccer-random"],
  ["Sonic CD", "platformer", "sonic-cd"],
  ["Sort the Court", "simulation", "sort-the-court"],
  ["Space Company", "clicker", "space-company"],
  ["Stickman Hook", "arcade", "stickman-hook"],
  ["Super Mario 63", "platformer", "SM63"],
  ["Super Mario 64", "platformer", "SM64"],
  ["Subway Surfers Beijing", "arcade", "subway-surfers-beijing"],
  ["Subway Surfers San Francisco", "arcade", "subwaysurfers-sf"],
  ["TAG", "arcade", "tag"],
  ["Tanuki Sunset", "racing", "tanuki-sunset-halloween"],
  ["Tetris", "puzzle", "tetris"],
  ["There Is No Game", "puzzle", "there-is-no-game"],
  ["Tiny Fishing", "arcade", "tiny-fishing"],
  ["Tomb of the Mask", "puzzle", "tomb-of-the-mask"],
  ["Tunnel Rush", "arcade", "tunnel-rush-1"],
  ["Tunnel Rush 2", "arcade", "tunnel-rush-2"],
  ["Unicycle Hero", "sports", "unicycle-hero"],
  ["Volley Random", "sports", "volley-random"],
  ["Wheely 1", "puzzle", "wheely-1"]
].map(([name, category, path], index) => ({
  id: `game-${index + 1}`,
  name,
  category,
  url: path.startsWith("https://")
    ? path
    : `https://nintendoboi22.github.io/games/${path}`
}));

const list = document.getElementById("game-list");
const search = document.getElementById("search-input");
const category = document.getElementById("category-filter");
const count = document.getElementById("results-count");
const empty = document.getElementById("empty-state");
const player = document.getElementById("player");
const frame = document.getElementById("game-frame");
const title = document.getElementById("player-title");
const newTab = document.getElementById("new-tab-link");

function openGame(game) {
  title.textContent = game.name;
  frame.src = game.url;
  newTab.href = game.url;
  player.hidden = false;
  document.body.style.overflow = "hidden";
  document.title = `${game.name} - Game Site`;
  document.getElementById("back-button").focus();
}

function closeGame() {
  player.hidden = true;
  frame.src = "about:blank";
  document.body.style.overflow = "";
  document.title = "Game Site";
}

function renderGames() {
  const query = search.value.trim().toLowerCase();
  const selectedCategory = category.value;
  const filtered = games.filter(game => {
    const matchesName = game.name.toLowerCase().includes(query);
    const matchesCategory = selectedCategory === "all" || game.category === selectedCategory;
    return matchesName && matchesCategory;
  });

  list.replaceChildren();
  for (const game of filtered) {
    const link = document.createElement("a");
    link.className = "game-link";
    link.href = game.url;
    link.textContent = game.name;
    link.addEventListener("click", event => {
      event.preventDefault();
      openGame(game);
    });
    list.append(link);
  }

  count.textContent = `${filtered.length} of ${games.length} games`;
  empty.hidden = filtered.length !== 0;
}

document.getElementById("back-button").addEventListener("click", closeGame);
document.getElementById("fullscreen-button").addEventListener("click", async () => {
  try {
    if (!document.fullscreenElement) await player.requestFullscreen();
    else await document.exitFullscreen();
  } catch (error) {
    console.warn("Fullscreen is unavailable in this browser.", error);
  }
});

search.addEventListener("input", renderGames);
category.addEventListener("change", renderGames);
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !player.hidden) closeGame();
});

renderGames();
