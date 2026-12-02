# Publishing Ratio

**Status:** Published 2 December 2026, private to Automattic (organisation-only,
shown as "Private for Automattic" on the listing, not public on the Community).
Plugin ID `1709990291011096161`.

Everything the Figma **Publish** modal asks for, kept here so an update is easy to
paste. Publishing happens in the Figma desktop app: open an Automattic file, go to
**Plugins → Manage plugins**, choose **Publish** from Ratio's menu, set visibility
to **Organization**, and publish. Organisation-only plugins stay inside Automattic
and are available to install from the org library straight away. Publishing to the
public Figma Community instead goes through Figma's review, and you can edit the
name, description, tags and artwork at any time afterwards.

## Assets

| Field | File | Notes |
| --- | --- | --- |
| Icon | `icon-128.png` | 128×128, 1:1. `icon-256.png` is the 2× version. |
| Cover art | `cover-1920x1080.png` | 1920×1080 (16:9). Exported from the Scratchpad Figma file: the plugin panel beside a bento of ratio tiles. |

## Name

Ratio

## Tagline

Reads the aspect ratio of any layer, and snaps a near-miss onto it in one click.

## Description

Ratio reads the aspect ratio of whatever you have selected and keeps up as you
resize, so you never stop to work it out. When the dimensions land on a common
ratio it shows the clean name, like `16 : 9`; when they don't, it shows the
decimal, so you always know exactly where a layer sits.

A layer often sits close to a ratio without quite hitting it. When that happens,
Ratio offers to snap it to the nearest whole-pixel size that lands exactly on the
ratio, so the layer barely moves: 1437 × 811 becomes 1440 × 810. A dropdown
resizes the selection to any ratio you choose, and a lock button holds Figma's
constrain-proportions on, so the shape stays put while you drag.

If the layer carries an image fill, the panel names how the image is scaled, Fill,
Fit, Crop or Tile, and warns you before a non-proportional resize distorts it.

It recognises these ratios, widest to tallest: 3:1, 21:9, 2:1, 16:9, 3:2, 4:3,
5:4, 1:1, 4:5, 3:4, 2:3, 9:16, 1:2, 1:3. Any other clean ratio with small
whole-number terms, like 7:4, shows as it is.

I built Ratio to stop copying width and height into a calculator in another tab.
Now the number is just there, in the file, while you work.

## Tags

aspect ratio, resize, proportions, dimensions, layout, crop, image, productivity

## Support contact

Your Automattic email, or a Studio 51 P2 or Slack channel if you'd rather route
feedback there. (Left out here on purpose: this repo is public, so type the
address straight into the Figma modal rather than committing it.)
