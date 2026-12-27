# NammaNest — Interactive 3D Luxury Indian Home Experience

> **Upgraded 12-room interactive scroll-controlled interior-design portfolio inside `nammanest-scroll-3d/`.**  
> All **10 original Task 3 SEO deliverables**, **`website/`**, **`nammanest-cinematic/`**, **`nammanest-haven/`**, original source videos, and existing `frames/` remain **100% preserved and untouched**.

---

## 1. Source Videos & Extracted Frames (900 Real Frames)

| Source Video | Status | Properties | Extracted Frames Folder | Size |
|---|---|---|---|---|
| `nammanest-walkthrough.mp4` | Present (preserved) | `1280×720`, `24 fps`, `10.03s` | `frames/` (`180` JPEGs) | `9.86 MB` |
| `nammanest-video-02.mp4` | Present (preserved) | `1920×1080`, `24 fps`, `10.01s` | `frames-v2/` (`180` JPEGs, `1280px` wide) | `14.81 MB` |
| `nammanest-video-03.mp4` | Present (preserved) | `1280×720`, `24 fps`, `10.03s` | `frames-v3/` (`180` JPEGs) | `12.90 MB` |
| `nammanest-video-04.mp4` | Present (dedicated Walk-in Wardrobe) | `1280×720`, `24 fps`, `10.03s` | `frames-wardrobe/` (`180` JPEGs) | `13.49 MB` |
| `nammanest-video-05.mp4` | Present (dedicated Bathroom) | `1280×720`, `24 fps`, `10.03s` | `frames-bathroom/` (`180` JPEGs) | `8.45 MB` |

---

## 2. Twelve-Room Navigation Mapping

| Room Button | URL Hash | Footage Source | Real Frames Used |
|---|---|---|---|
| **Home** | `#home` | All 5 videos combined | Every 6th frame (`150` total) |
| **Living Room** | `#living-room` | `nammanest-walkthrough.mp4` | `frames/0001–0056` (`56`) |
| **Kitchen** | `#kitchen` | `nammanest-walkthrough.mp4` | `frames/0080–0122` (`43`) |
| **Dining Room** | `#dining-room` | `nammanest-video-02.mp4` | `frames-v2/0001–0040` (`40`) |
| **Master Bedroom** | `#master-bedroom` | `nammanest-walkthrough.mp4` | `frames/0148–0180` (`33`) |
| **Guest Bedroom** | `#guest-bedroom` | `nammanest-video-02.mp4` | `frames-v2/0108–0121` (`14`) |
| **Kids Bedroom** | `#kids-bedroom` | `nammanest-video-02.mp4` | `frames-v2/0056–0076` (`21`) |
| **Pooja Room** | `#pooja-room` | `nammanest-video-03.mp4` | `frames-v3/0001–0038` (`38`) |
| **Walk-in Wardrobe** | `#walk-in-wardrobe` | `nammanest-video-04.mp4` (dedicated) | `frames-wardrobe/0001–0180` (`180`) |
| **Home Office** | `#home-office` | `nammanest-video-03.mp4` | `frames-v3/0084–0120` (`37`) |
| **Bathroom** | `#bathroom` | `nammanest-video-05.mp4` (dedicated) | `frames-bathroom/0001–0180` (`180`) |
| **Balcony** | `#balcony` | `nammanest-video-02.mp4` | `frames-v2/0130–0180` (`51`) |

---

## 3. How to Run Locally

Serve from `D:\FUTURE_PE_03\SEO-ContentPilot\` so both the walkthrough and relative link to `../nammanest-haven/guide.html` resolve cleanly:

```powershell
npx.cmd --yes serve "D:\FUTURE_PE_03\SEO-ContentPilot" -l 5176
```

Open **`http://localhost:5176/nammanest-scroll-3d/`** (or jump directly to any room, e.g., `#pooja-room`, `#kitchen`, `#master-bedroom`).

---

## 4. Files Inside `nammanest-scroll-3d\`

- `index.html` — Semantic HTML shell, floating 12-room navigation, fixed canvas stage, loading screen, portfolio sections, demo enquiry form, SEO meta & valid `FAQPage` JSON-LD.
- `styles.css` — Warm ivory, teak, walnut, antique brass & beige marble luxury editorial system (`Cormorant Garamond` + `Plus Jakarta Sans`), fully responsive.
- `app.js` — Room state, URL hash sync, smart per-room frame caching/preloading, DPR-aware `object-fit: cover` canvas scrubbing (forward & reverse), prev/next/Home Tour navigation, and honest missing-footage handling.
- `frames/`, `frames-v2/`, `frames-v3/` — `540` extracted JPEG frames.
- `nammanest-walkthrough.mp4`, `nammanest-video-02.mp4`, `nammanest-video-03.mp4` — Preserved source video copies.
- `robots.txt`, `sitemap.xml`, `README.md`.

---

## 5. Honest Limitations

- **All 12 Navigation Spaces Complete:** Home Tour, Living Room, Kitchen, Dining Room, Master Bedroom, Guest Bedroom, Kids Bedroom, Pooja Room, Walk-in Wardrobe, Home Office, Bathroom, and Balcony all use real extracted JPEG frames across 5 source videos (`900` frames total).
- **Demo Brand & Form:** *NammaNest* is a fictional demonstration brand; enquiry form submissions remain local in the browser only.
- **Placeholder Domain:** Canonical/OG/sitemap URLs use `https://example-nammanest.in/`.
