# Ducky Client

This repository is a private, independent implementation of the "Ducky Client" launcher/overlay for Linux Mint (Cinnamon/X11). It is inspired by the feature set and look & feel of NoRisk but is an original implementation, differently structured and without copying proprietary code or assets.

This initial commit contains a minimal Electron scaffold, a basic renderer UI (Home/Mods/Profiles/Cosmetics/Settings placeholders), a stub for global hotkey handling (Right‑Shift toggle via a placeholder accelerator), a CSS/Canvas placeholder for the floating duck, and instructions to run and build locally.

Important notes
- Replace `assets/ducky-logo.png` with your actual logo image (512x512 recommended). Currently this repo contains a placeholder text file describing the image.
- Discord Rich Presence: a stub is present; add your Discord Application Client ID and follow README instructions to enable.
- Overlay / Global hotkey: On Cinnamon (X11) this scaffold uses Electron's globalShortcut as a proof-of-concept. For robust Right‑Shift detection you may later add `iohook` or a native key-capture binding.

License: MIT
