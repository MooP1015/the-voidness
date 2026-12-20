# THE VOIDNESS

A first-person horror game where you are blind. Halcyon Station sits 2,870 m down, flooded and dark. All you have is a prototype lidar rig, and every pulse you fire is a sound the thing in the dark can hear.

Single self-contained `index.html`. Three.js r160 is loaded through an importmap: `./lib/three.module.js` first (works offline), with the pinned unpkg CDN as a fallback. All geometry is procedural and all audio is synthesized. There are no asset files.

## Launch

```bash
python3 -m http.server 8000
# open http://localhost:8000/            (random seed)
# open http://localhost:8000/?seed=123   (fixed seed)
# open http://localhost:8000/?seed=123&diff=nightmare
```

Opening `index.html` straight from disk (`file://`) also works, but then it loads Three.js from the CDN.

## Play online (GitHub Pages)
https://moop1015.github.io/the-voidness/ — live once Pages is enabled:
1. Repo **Settings → General → Danger Zone → Change visibility → Public** (skip if your account is Pro/Team — Pages on private repos needs a paid plan).
2. **Settings → Pages → Build and deployment → Source: Deploy from a branch → `main` / `/ (root)` → Save.**
3. Wait ~1 min. Every push to `main` redeploys automatically.

Seeds/difficulty work via URL: `https://moop1015.github.io/the-voidness/?seed=123&diff=nightmare`

### Installing it on a laptop (works offline after that)
- **Chrome / Edge:** open the link → click **INSTALL APP** on the menu (or the install icon at the right end of the address bar). It gets its own window and dock/taskbar icon.
- **Safari (Mac):** File → **Add to Dock**.
- **Firefox:** no install, but it still plays offline in the tab after the first load.
- Updates arrive automatically the next time it's opened online. The **BUILD** number bottom-right of the menu tells you which version is running — include it in bug reports.

## Controls

| Input | Action |
|---|---|
| WASD / mouse | move / look (pointer lock) |
| Left click | focused lidar scan (12° raster burst, 0.6 s cooldown) |
| Right hold | wide 90° sweep (loud, drains the cell fast) |
| Shift | sprint (stamina) |
| Ctrl / C | toggle crouch (quiet, fits crawlspaces) |
| E | interact / pick up |
| R | recalibrate: load a spare cell (3 s, you can't scan while it runs) |
| Esc | pause |
| F3 / F4 | debug overlay / render the real level geometry (F4 only works while F3 is on) |

## Loop

Find 3 fuse cores, one in each wing, and seat them in the generator. Each one screams. Lifting the second core collapses a corridor behind you. Once power is back, call the lift in the central hub and survive 20 seconds until it arrives. Six audio logs tell the crew's story.

![lidar](docs/lidar-room.png)
![entity](docs/entity.png)
