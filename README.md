# Ratio — Figma plugin

Select any layer in Figma and a small panel shows its aspect ratio instantly.
It updates the moment you select something else. When the dimensions are a clean
ratio it shows the exact ratio (like `16 : 9`); when they aren't, it shows the
decimal ratio and recommends the closest common ratio and how far off it is.

No more copying width and height into an online ratio calculator.

---

## Set it up (you only do this once)

1. **Install Node.** It's a free tool that lets the plugin's code be prepared.
   Download the "LTS" version from <https://nodejs.org> and run the installer.
2. **Open a terminal in this folder.** (In Finder, right-click the
   `figma-ratio-plugin` folder → Services → "New Terminal at Folder", or use the
   terminal you already have open here.)
3. **Install the plugin's tools.** Type this and press return:
   ```
   npm install
   ```
4. **Prepare the code.** Type this and press return:
   ```
   npm run build
   ```
   This creates a `dist` folder with the file Figma actually runs.

## Load it into Figma

1. Open the **Figma desktop app** (this doesn't work in the browser version).
2. Go to **Plugins → Development → Import plugin from manifest…**
3. Choose the **`manifest.json`** file inside this folder.

That's it. The plugin now appears under **Plugins → Development → Ratio**. Run it,
then click on any rectangle, frame, or layer to see its ratio.

## If you ever want to change it

Edit the file you care about, then run `npm run build` again and reload the
plugin in Figma (Plugins → Development → Ratio). If you'd rather not run the
build command every time, leave this running in the terminal while you work and
it rebuilds automatically on every save:

```
npm run watch
```

---

## What's in here

| File | What it does |
| --- | --- |
| `manifest.json` | Tells Figma the plugin's name and which files to use. |
| `src/code.ts` | The brains: reads your selection and works out the ratio. |
| `ui.html` | The little panel you see. |
| `package.json` / `tsconfig.json` | Setup for the build step. |
| `dist/` | Created by `npm run build` — the file Figma runs. (Not edited by hand.) |
