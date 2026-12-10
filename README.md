<div align="center">

<img src="icons/icon128.png" alt="IDC Restriction Logo" width="96" />

# 🔓 IDC Restriction — Copy Anything Sweetheart

**Websites locking down basic text selection? *IDC. Copy anything, sweetheart.***

[![Download ZIP](https://img.shields.io/badge/Download-Extension_ZIP-A3E635?style=for-the-badge&logo=googlechrome&logoColor=000000&labelColor=000000)](https://github.com/byfarukabdulla/IDC-Restriction-Copy-Anything-Sweetheart/releases/latest/download/IDC-Restriction-v1.0.0.zip)
[![Manifest V3](https://img.shields.io/badge/Manifest-V3-FFE600?style=for-the-badge&logo=googlechrome&logoColor=000000&labelColor=000000)](manifest.json)
[![100% Local](https://img.shields.io/badge/Privacy-100%25_Local-A3E635?style=for-the-badge&labelColor=000000)](#-privacy--zero-tracking)
[![Open Source](https://img.shields.io/badge/Open-Source-FF6B6B?style=for-the-badge&labelColor=000000)](https://github.com/byfarukabdulla/IDC-Restriction-Copy-Anything-Sweetheart)
[![License: MIT](https://img.shields.io/badge/License-MIT-38BDF8?style=for-the-badge&labelColor=000000)](LICENSE)
[![Ko-fi](https://img.shields.io/badge/Support-Donate-FFE600?style=for-the-badge&logo=ko-fi&logoColor=000000&labelColor=000000)](https://ko-fi.com/byfarukabdulla)

</div>

---

## 💬 Why I Built This

> **Honest story:** This started as just my own small personal annoyance—not some massive engineering problem—while I was collecting data across different websites. Some sites kept blocking right-click, text highlighting, and `Ctrl+C`, so I built a clean, no-nonsense extension and made it open source for anyone else dealing with the same thing.
>
> **And why "Sweetheart"?** Simply to mock every website that tries to stop you from copying text on your own screen. 💅

---

## ⚡ Features

| Feature | What It Does |
| :--- | :--- |
| 🖱️ **Force Text Selection** | Overrides `user-select: none` (even `#id`-scoped & inline `!important` rules) and Shadow DOM locks. |
| 📋 **Unlock Copy & Cut** | Stops page scripts from cancelling `copy`, `cut`, `selectstart`, `dragstart`, and `selectionchange`. |
| 🧭 **Restore Right-Click** | Re-enables the native browser context menu on locked pages. |
| ⌨️ **Force Shortcuts** | Keeps `Ctrl+C`, `Ctrl+X`, and `Ctrl+A` (`Cmd` on macOS) working even when intercepted. |
| 🎯 **SPA & Chat Bubble Ready** | Neutralizes `mousedown` / `pointerdown` `preventDefault()` traps in the page's `MAIN` world (e.g., newly streamed messages). |
| 🎛️ **Neo-Brutalist Control Panel** | Toggle per-website, global default, or shortcut unlocking live—no page reload needed. |

---

## 🔒 Privacy & Zero Tracking

- **100% Local Execution:** Uses `chrome.storage.local` (never `chrome.storage.sync`), so your site rules never leave your machine or touch Google servers.
- **Zero External Requests:** All scripts, styles, icons, and the interactive `TechText` header canvas are bundled locally—no analytics, no remote fonts, no telemetry.
- **Minimal Permissions:** Only requests `storage` and `activeTab`.

---

## 🛠️ How It Works

```text
content.css (document_start)
  └─ High-specificity :is(#_cf1#_cf2, html:not(.copyfree-disabled)) forces user-select: text !important

content.js (ISOLATED world)
  ├─ Capture-phase listeners stop copy / cut / selectstart / contextmenu / dragstart / selectionchange
  └─ Walks event.composedPath() on pointerdown/mousedown to unlock Shadow DOM & inline styles

content-main.js (MAIN world)
  └─ Wraps Event.prototype.preventDefault so sites can't cancel selection or copy events
```

---

## 🚀 Install (1-Click Download, No Git Needed)

1. **Download the extension ZIP** directly from the latest release:
   👉 **[Download IDC-Restriction-v1.0.0.zip](https://github.com/byfarukabdulla/IDC-Restriction-Copy-Anything-Sweetheart/releases/latest/download/IDC-Restriction-v1.0.0.zip)**
2. **Extract** the `.zip` folder anywhere on your computer.
3. Open Chrome and navigate to **`chrome://extensions`**.
4. Turn on **Developer mode** (top-right corner).
5. Click **Load unpacked** and select the extracted folder.

---

## 📁 Project Structure

```text
├── manifest.json       # Chrome Extension Manifest V3 config
├── content.css         # High-specificity user-select override
├── content.js          # Capture-phase event & Shadow DOM unlocker
├── content-main.js     # MAIN-world preventDefault neutralizer
├── popup.html          # Neo-Brutalist extension popup
├── popup.css           # Neo-Brutalist styling
├── popup.js            # Per-site & global toggle logic
├── techtext.js         # Vanilla JS Canvas 2D TechText header
└── icons/              # 16px, 48px, 128px extension icons
```

---

## 📄 License

This project is open source under the [MIT License](LICENSE). Anyone is free to use, modify, and distribute it.

---

<div align="center">

### ☕ Like It? Support the Project

[![Donate on Ko-fi](https://img.shields.io/badge/☕_DONATE_ON_KO--FI-A3E635?style=for-the-badge&labelColor=000000)](https://ko-fi.com/byfarukabdulla)

**Made by Faruk With Love ❤️**

*Last Updated: 10/12/2026*

</div>
