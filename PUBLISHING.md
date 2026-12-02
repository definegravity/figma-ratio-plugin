# Publishing Ratio to the organisation

Everything the Figma **Publish to Organization** modal asks for, ready to paste.
Publishing happens in the Figma desktop app: open a file that belongs to the
organisation, go to **Plugins → Manage plugins**, choose **Publish** from Ratio's
menu, set visibility to **Organization**, and publish. Private org plugins skip
Figma's review, so it's available to the org straight away.

## Assets

| Field | File | Notes |
| --- | --- | --- |
| Icon | `icon-128.png` | 128×128, 1:1. `icon-256.png` is the 2× version. |
| Cover art | `cover-1920x960.png` | 1920×960. Confirm the size against the modal; swap if it asks for different dimensions. |

## Name

Ratio

## Tagline

The aspect ratio of any layer, and a one-click way to clean it up.

## Description

Ratio shows the aspect ratio of whatever you have selected, and keeps up as you
resize it. Select a layer and the panel reads its ratio straight away: a clean
name like `16 : 9` when it lands on one, or the decimal ratio when it doesn't.

When a layer sits close to a common ratio but not quite on it, Ratio offers to
snap it to the nearest whole-pixel size that lands exactly on the ratio, so the
layer barely moves (1437×811 becomes 1440×810). A dropdown resizes the selection
to any ratio you choose, and a lock button toggles Figma's constrain-proportions,
so resizing holds the shape.

If the layer carries an image fill, the panel names how that image is scaled
(Fill, Fit, Crop or Tile) and warns you when a non-proportional resize would
distort it.

The ratios it recognises, widest to tallest: 3:1, 21:9, 2:1, 16:9, 3:2, 4:3, 5:4,
1:1, 4:5, 3:4, 2:3, 9:16, 1:2, 1:3. Any other clean ratio with small whole-number
terms (like 7:4) is shown as it is.

No more copying width and height into an online ratio calculator.

## Tags

aspect ratio, resize, proportions, dimensions, layout, crop, image, productivity

## Support contact

Your Automattic email, or a Studio 51 P2 or Slack channel if you'd rather route
feedback there. (Left out here on purpose: this repo is public, so type the
address straight into the Figma modal rather than committing it.)
