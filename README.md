# MikroTik Field Guide — RouterOS v7 & WinBox 4.1 Handbook

An interactive, offline-friendly field guide, `.rsc` script generator, deployment blueprint library, and CLI practice lab for **MikroTik RouterOS v7.25.2 (Stable)**, **RouterOS v7.24.8 (Long-Term)**, and **WinBox 4.1** — built for Network Engineers, SysAdmins, and IT Admins.

> **Multilingual & RTL Ready:** Switch seamlessly between **English (LTR)**, **Persian / فارسی (RTL)**, and **Arabic / العربية (RTL)** while keeping all RouterOS CLI commands in safe, standard English syntax.

---

## Why This Handbook?

Configuring modern MikroTik RouterOS v7 devices means navigating major changes from v6: **Device Mode** physical confirmation, native **WinBox 4.1** cross-platform UI, **Bridge VLAN Filtering**, **WireGuard**, **Back To Home**, **CAPsMAN v2 (`wifi-qcom`)**, and updated **v7 routing tables**.

**MikroTik Field Guide** brings verified official patterns, production-tested topologies, and interactive generators into one fast, local-first web application.

## What's Inside

- **12 In-Depth IT Admin Chapters** — toggle every step between **CLI Mode** and **WinBox 4 GUI Mode**, with Safe Mode reminders, verification commands, and security cautions:
  1. First Access & WinBox 4.1 Mastery (Native Windows/macOS/Linux, Dark Mode, Safe Mode)
  2. Initial Hardening & RouterOS Device Mode (Ed25519 SSH, legacy service lockdown, `flagged` audit)
  3. Bridge VLAN Filtering & Hardware Offload (Single-bridge design, PVID access/trunk ports, SVIs)
  4. Stateful Firewall, NAT & VPN-Safe FastTrack Rules
  5. WireGuard VPN & Back To Home (BTH behind CGNAT)
  6. Dual-WAN Recursive Failover & RouterOS v7 Routing Tables (`fib`)
  7. Bandwidth Control & Modern CAKE Queues (Bufferbloat mitigation)
  8. Upgrades, Dual Backups (`.backup` vs `.rsc`), Logs & Diagnostics (`Torch`)
  9. IPsec IKEv2 Site-to-Site Branch VPN (AES-256-GCM, NAT exemptions)
  10. CAPsMAN v2 & Enterprise WiFi (`wifi-qcom`, WPA3, 802.11r/k/v fast roaming)
  11. DHCP Snooping, SNMPv3 & Remote Syslog / SIEM Forwarding
  12. VRRP v3 High Availability, Netwatch & Netinstall Recovery
- **4 Real-World Deployment Blueprints** — visual datacenter & office scenarios with full IP/VLAN addressing tables, operational checklists, and downloadable `.rsc` scripts:
  - 50-User Corporate Office (Mgmt, Staff, VoIP, CCTV, Guest)
  - HQ ↔ Branch Dual-WAN Fiber + Site-to-Site Tunnel
  - Centralized Enterprise WiFi with CAPsMAN v2
  - Active/Standby VRRP Core + Disaster Recovery
- **Live `.rsc` Script Builders & CIDR/MTU Calculator**:
  - Office VLAN & Bridge Generator (with DHCP pools & inter-VLAN isolation)
  - Hardened Firewall & FastTrack Generator
  - WireGuard Server `.rsc` + Client `.conf` Generator
  - IPv4 Subnet / CIDR & Tunnel MTU/MSS Calculator (Ethernet, PPPoE, WireGuard, IPsec)
- **Interactive RouterOS CLI Lab** — 9 guided practice missions (including DHCP Snooping, VRRP, and an Outage Rescue Challenge) with Safe Mode simulation and unlockable terminal themes (Classic Slate, Amber CRT, Emerald Phosphor).
- **7-Stage Learning Journey & MTCNA-Style Quizzes** — progress, ranks, and earned coins stored locally in your browser.
- **WinBox 4.1 Shortcut Matrix & 24-Command Index** — cross-platform Windows/Linux vs macOS keys, searchable with `Ctrl+K`.
- **My Docs, Maintenance Script Builder & Printable Cheat Sheet** — personal local Markdown notes library, scheduled backup `.rsc` builder, and one-page PDF-ready cheat sheet.

---

## Quick Start

```bash
git clone https://github.com/mostafagholamii/MikroTik-Field-Guide.git
cd MikroTik-Field-Guide
npm install
npm run dev
```

Open `http://localhost:3000`.

### Production Build

```bash
npm run build
npm run preview
```

---

## GitHub SEO Setup (Recommended)

When publishing this repository on GitHub, add these details in **About → Settings** for maximum search discoverability:

- **Recommended Repo Name:** `MikroTik-Field-Guide` (or `RouterOS-v7-Handbook`)
- **Short Description:** `Interactive MikroTik RouterOS v7 & WinBox 4.1 handbook for IT Admins — 12 chapters, VLAN/Firewall/WireGuard .rsc builders, CIDR/MTU calc, blueprints, CLI lab & RTL support.`
- **Topics (Tags):**
  `mikrotik`, `routeros`, `routeros-v7`, `winbox`, `winbox4`, `network-engineering`, `sysadmin`, `wireguard`, `vlan`, `firewall`, `ipsec`, `capsman`, `vrrp`, `mtcna`, `handbook`, `cheat-sheet`, `rtl`, `persian`

---

## Contributing Translations

1. Open the app and click the **Language** button (globe icon).
2. Click **Export JSON** to download the current translation template.
3. Translate UI strings — **keep RouterOS CLI commands in standard English syntax** for safety on production routers.
4. Test with **Import JSON**, then open a Pull Request.

## Disclaimer

Commands and blueprints follow official MikroTik RouterOS v7 documentation (`help.mikrotik.com` and `mikrotik.com/download`). Always test inside **Safe Mode (`Ctrl+X`)** and maintain verified backups before modifying production networks.

## License

Released under the [MIT License](./LICENSE).
