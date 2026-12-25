# Opossum Ride Adventure - Design and Implementation Mandates

This file registers local and global operational boundaries to prevent programmatic erosion or code-generation omissions during future development cycles.

Refer to the main `/AGENTS.md` and `/PROTECTIONS_NOTICES.md` at the root of the project for full details.

---

## 🎨 1. Originality & Integrity Protection
- **No Unauthorized Modifications**: Keep all original components of the game strictly preserved, specifically the core characters (**Melissa**, **Ashley**, **Fairy-Rider**, and other custom or newly refined characters), visual landscapes, coordinate scaling, and physics systems.
- **No Unsolicited Additions**: Do not inject arbitrary features, side menus, external API layers, or tabs that were not explicitly requested by the user. Craftsmanship comes from visual fidelity and precise layout execution, not unsolicited product volume.

---

## 🎙️ 2. Accessibility & Screen Reader Controls
- **No Arbitrary Announcements**:
  - **Character Selection**: Selecting/choosing an opossum from the grid must **NOT** trigger screen-reader announcement speech (no calling `speakWords` on grid item click).
  - **Interstitial Ads**: The screen-reader must **NOT** announce the presence of advertisements or skip progress updates (do not use `speakWords` inside the Interstitial Ad component).
- **Speech Stopping Command**:
  - Pressing the **Control (Ctrl)** key globally at any stage must instantly stop/cancel all active speech-synthesis announcements (`window.speechSynthesis.cancel()`). This key must remain globally monitored for screen-reader convenience.

---

## 🧱 3. Minimalist Interstitial Ad Screen
- **Zero Tech-Larping / Ad-Page Clutter**: Remove progress meter bars, artificial stream timers (e.g. system countdown metrics), or mock telemetry displays.
- **Functional Components**: Only include a clean layout with:
  - The humble visual header "Preparing Opossum Ride Adventure"
  - The literal header "Advertisement"
  - The active Revive Adserver asynchronous tag container
  - Simple textual information indicating the active standby status
  - The skip button matching standard button sizes (min h-44px)

---

## 📦 4. Offline Compilation package / ZIP Registry
- **Real Compilation Output**: Provide a single, optimized button to download `Opossum_Ride_Adventure.zip`.
- **Zip Folder Structure**:
  ```
  Opossum_Ride_Adventure/
  ├── index.html                    <- Self-contained entry point with a #root div mounting tag
  └── Assets/
      ├── CSS/
      │   └── style.css             <- Production CSS bundle
      └── JS/
          └── index.js              <- Compiled, compiled-to-JS client-side game bundle
  ```
- **Live Copy Preservation**: Ensure the ZIP download relies on genuine compiled output mirroring the full dynamic preview experience, instead of simulated static minified copies. No unnecessary download panels or miscellaneous export elements are needed.

---

## 📐 5. Sound Surfaces & Building Designs
- **Building Surface Constants**: Always check building interior or exterior designations first; if unsure of required audio footstep surface profiling, ask the user beforehand. Do not assume sound properties which are intentional works of art.
