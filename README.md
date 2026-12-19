# Game Site

A simple, static browser-game directory. It has a search box, a category selector, a large game list, and an in-page iframe player with an open-in-new-tab fallback.

The catalogue links to game pages already published by their respective hosts. This project does not include or redistribute the game files. The Cookie Clicker entry links to the official Cookie Clicker website. Other entries use pages listed in the public Nintendoboi22 game directory. Some hosts may block iframe embedding; use **Open in new tab** when that happens.
This is all ElGPT, sorry I cant code but I wanna play games so if you dont like it dont use the website :p
## Publish on GitHub Pages

1. Extract the ZIP.
2. Upload `index.html`, `style.css`, `app.js`, and `README.md` to the root of a GitHub repository.
3. Go to **Settings → Pages**.
4. Choose **Deploy from a branch**, select `main` and `/(root)`, then save.

## Add more games

In `app.js`, add another row to the `games` array using this format:

```js
["Game Name", "arcade", "game-folder-name"]
```

Use a category already included in the category selector, and make sure the game page URL is one you are allowed to link to. Cookie Clicker is entered as a full official URL instead of a folder name.
