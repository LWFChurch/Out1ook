# Pixel Arcade

A static browser-game directory inspired by the simple retro game-portal format of Nintendoboi22: pixel-font styling, a searchable game list, favorites, a visit timer, and a built-in game viewer.

This is a fresh implementation. It does not copy Nintendoboi22's source code, graphics, branding, or game files. The sample catalogue links to game pages hosted by their respective providers; the Cookie Clicker entry points to the official game site. Some providers may block iframe embedding, in which case use **OPEN TAB** or the fallback link.

## Run locally

Open `index.html` in a browser. For best results, use a simple local web server or the GitHub Pages preview after publishing.

## Publish on GitHub Pages

1. Create a new public repository on GitHub.
2. Upload `index.html`, `style.css`, `app.js`, and this `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select your `main` branch and the `/ (root)` folder, then save.
6. GitHub will show the published `https://YOUR-USERNAME.github.io/` address.

## Add or remove games

Edit the `games` array near the top of `app.js`. Every game entry uses this shape:

```js
{
  id: "my-game",
  name: "My Game",
  category: "arcade", // clicker, arcade, or puzzle
  icon: "🎮",
  host: "Game provider",
  url: "https://example.com/game/"
}
```

Use a unique `id` for each game. Only add games you are allowed to link to or embed. A game can refuse iframe embedding; the portal cannot override that site's security settings.

## Features

- Search and category filters
- Favorites saved in the current browser using local storage
- Visit timer (resets when the page is reloaded)
- Full-screen game viewer, back button, and open-in-new-tab fallback
- No server or build step required
