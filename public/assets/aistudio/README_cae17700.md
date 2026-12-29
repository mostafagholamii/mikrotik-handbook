# Debian_Guideline

An interactive, offline-friendly beginner guide for **Debian 12 (bookworm)** and **Debian 13 (trixie)** — packaged both as a web app and as a lightweight `.deb` installer for Debian/Ubuntu desktops and servers.

## What's Inside

- **System Maintenance Guide** — safe package updates, dependency cleanup, disk space checks, systemd logs (`journalctl`), backup & UFW firewall rules, and a Debian 12 → 13 release upgrade walkthrough (with Desktop / Server toggle).
- **SMB / Samba Unit Share Builder** — ready-to-copy user/group setup, SGID folders, `smb.conf`, and VLAN-scoped UFW firewall rules for office units like Commerce, IT, and HR.
- **Interactive Terminal Lab** — hands-on practice shell with guided missions and unlockable themes (Classic, Amber CRT, Emerald Phosphor).
- **Learning Journey & Coins** — 7-stage progression with ranks, knowledge checks, bonus guides, and an outage rescue challenge saved locally in your browser.
- **My Docs & Tools** — personal Markdown notes library, custom bash maintenance script builder, searchable 20-command index, and printable one-page cheat sheet.
- **14 Languages (including RTL)** — built-in switcher with Persian and Arabic right-to-left support plus custom JSON export/import.

---

## Install on Debian / Ubuntu (`.deb`)

The pre-built installer lives in this repository at:

```text
releases/debian-guideline_1.0.0_all.deb
```

### Requirements

- Debian 12/13, Ubuntu, Linux Mint, or another Debian-based distribution
- `python3` (pre-installed on Debian; installed automatically by `apt` if missing)
- A web browser (Firefox, Chromium, etc.)

### Option 1: Recommended (`apt`)

Download the `.deb` file (or clone this repo), then install it from the terminal:

```bash
sudo apt update
sudo apt install ./releases/debian-guideline_1.0.0_all.deb
```

### Option 2: Download Only the `.deb` with `curl`

Replace the URL if you forked the repository:

```bash
curl -LO https://raw.githubusercontent.com/parsaghlmi/Debian_Guideline/main/releases/debian-guideline_1.0.0_all.deb
sudo apt install ./debian-guideline_1.0.0_all.deb
```

### Option 3: Using `dpkg`

```bash
sudo dpkg -i ./releases/debian-guideline_1.0.0_all.deb
sudo apt -f install
```

### Verify File Integrity (Optional)

```bash
sha256sum -c releases/debian-guideline_1.0.0_all.deb.sha256
```

Expected SHA-256 checksum for `debian-guideline_1.0.0_all.deb`:

```text
1cb645e9aa20fdcab840d6cb9e1a5aff6fbba8023f4606b54ba21e39b23b5e62
```

---

## How to Launch

After installation, open **Debian_Guideline** from either:

- **Application Menu**: look under *Education / Documentation / System* → **Debian_Guideline**
- **Terminal**:

```bash
debian-guideline
```

This starts a lightweight local server bound strictly to `127.0.0.1` (offline, never exposed to your network) and opens **Debian_Guideline** in your default browser. Press `Ctrl+C` in the terminal to stop it if launched from CLI.

---

## Update or Uninstall

**Update** by installing a newer `.deb` over the existing version:

```bash
sudo apt install ./debian-guideline_<new-version>_all.deb
```

**Uninstall cleanly**:

```bash
sudo apt remove debian-guideline
```

---

## Rebuild the `.deb` from Source

On Debian/Ubuntu (with Node.js 20+ and `dpkg-deb` installed):

```bash
npm install
npm run build:deb
```

To build a specific version number:

```bash
bash packaging/build-deb.sh 1.1.0
```

Output is written to `releases/debian-guideline_<version>_all.deb` along with its `.sha256` checksum file.

---

## Run in Development Mode

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

---

## Contributing Translations

1. Open the app and click the **Language** button (globe icon).
2. Click **Export JSON** to download the current translation template.
3. Translate the values — **keep terminal commands in standard English syntax** for safety on real Debian systems.
4. Test your file with **Import JSON**, then submit a Pull Request adding your language pack.

## License

Released under the [MIT License](./LICENSE).
