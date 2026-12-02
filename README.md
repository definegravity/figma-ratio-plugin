# Ratio — Figma plugin
   
<img width="1920" height="1080" alt="file cover - 8" src="https://github.com/user-attachments/assets/bd71d861-d0cd-4707-9384-97c7a05511e9" />
   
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

## Try it out (for testers)

You don't need to install anything or run any commands. The plugin is already
built and ready to import.

1. **Get the folder.** Download or clone this `figma-ratio-plugin` folder to your
   computer.
2. **Open the Figma desktop app.** (This doesn't work in the browser version.)
3. Go to **Plugins → Development → Import plugin from manifest…**
4. Choose the **`manifest.json`** file inside this folder.

That's it. The plugin now appears under **Plugins → Development → Ratio**. Run it,
then click on any rectangle, frame, or layer to see its ratio.

## Changing the plugin (for developers)

Only needed if you want to edit the code. The built file (`dist/code.js`) is
committed, so testers can skip all of this.

1. **Install Node.** It's a free tool that prepares the plugin's code. Download
   the "LTS" version from <https://nodejs.org> and run the installer.
2. **Open a terminal in this folder** and install the build tools:
   ```
   npm install
   ```
3. **Edit** `src/code.ts` or `ui.html`, then **rebuild**:
   ```
   npm run build
   ```
   Reload the plugin in Figma (Plugins → Development → Ratio) to see the change,
   and commit the updated `dist/code.js` so testers get it too.

If you'd rather not run the build command every time, leave this running while
you work and it rebuilds automatically on every save:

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
| `dist/code.js` | The file Figma actually runs. Built from `src/code.ts` by `npm run build`; committed so testers can import without building. Not edited by hand. |
| `icon-128.png` / `icon-256.png` | Plugin icon (128×128 for publishing, plus a 2× version). |
