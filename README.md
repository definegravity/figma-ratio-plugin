# Ratio — Figma plugin

Select any layer in Figma and a small panel shows its aspect ratio instantly.
It updates the moment you select something else, and keeps up live as you resize
the layer you already have selected. When the dimensions are a clean ratio it
shows the exact ratio (like `16 : 9`); when they aren't, it shows the decimal
ratio and offers to snap to the closest common ratio (see below).

**Snap to pixel-perfect.** When a layer is *close* to a common ratio but not
quite on it, a button appears to make it exact in one click. It snaps to the
nearest whole-pixel size that lands exactly on the ratio, so the layer barely
moves (e.g. 1437×811 becomes 1440×810).

**Change ratio.** A dropdown lets you resize the selected layer to any recognised
ratio. It picks the nearest whole-pixel multiple so the result lands exactly on
the ratio.

**Lock ratio.** A button toggles Figma's "constrain proportions" for the selected
layer, so resizing keeps its aspect ratio. The button shows whether the ratio is
currently locked.

**Image warning.** If the layer has an image fill, the panel shows how that image
is scaled (Fill, Fit, Crop or Tile) and warns you when a non-proportional resize
would distort it (Crop mode).

The ratios it recognises, widest to tallest: 3:1, 21:9, 2:1, 16:9, 3:2, 4:3, 5:4,
1:1, 4:5, 3:4, 2:3, 9:16, 1:2, 1:3. Any other clean ratio with small whole-number
terms (like 7:4) is shown as-is.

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
| `icon-128.png` / `icon-256.png` | Plugin icon (128×128 for publishing, plus a 2× version). |
