<p align="center">
  <img src="https://centralcorp.github.io/img/panel.png" alt="CentralCorp Panel Installer logo" width="680">
</p>

# CentralCorp Installer

**CentralCorp Installer** is the guided deployment helper for **[CentralCorp Panel v2](https://github.com/CentralCorp/centralpanel-v2)**. Built with **Vue.js 3** and **PHP**, it checks your hosting environment, downloads the latest compatible panel release, and launches the setup wizard in **5 languages** (`EN`, `FR`, `ES`, `DE`, `RU`).

<p align="center">
  <a href="https://github.com/CentralCorp/Installer/releases/latest"><img src="https://img.shields.io/github/v/release/CentralCorp/Installer?include_prereleases&label=release" alt="Latest release"></a>
  <a href="https://centralcorp.github.io/en/install/step3"><img src="https://img.shields.io/badge/docs-Installation%20Guide-0ea5e9.svg" alt="Documentation"></a>
  <a href="https://discord.gg/VCmNXHvf77"><img src="https://img.shields.io/badge/Discord-Join%20Server-5865F2.svg?logo=discord&logoColor=white" alt="Discord"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-PolyForm%20Noncommercial%201.0.0-3451b2.svg" alt="License"></a>
</p>

**[Installation Guide](https://centralcorp.github.io/en/install/step3)** · **[Panel v2](https://github.com/CentralCorp/centralpanel-v2)** · **[Launcher](https://github.com/CentralCorp/CentralCorp-Launcher)** · **[Discord Support](https://discord.gg/VCmNXHvf77)**

![CentralCorp Installer screen](https://centralcorp.github.io/img/v2/en/installer.webp)

## Features

- Checks **PHP 8.2+**, required extensions, writable directories, and URL rewriting.
- Downloads and extracts the latest compatible `panel-*.zip` release automatically.
- Multilingual interface (**English** default, French, Spanish, German, Russian).
- Hands off smoothly to the CentralCorp Panel v2 setup wizard (**SQLite** ready out of the box, or **MySQL / MariaDB** recommended for long-term deployments).

## Installation

1. Download `installer.zip` from the **[latest release](https://github.com/CentralCorp/Installer/releases/latest)**.
2. Upload and extract it into your web root.
3. Open your site URL in a browser and follow the steps.

For the full beginner tutorial, see the **[CentralCorp Panel Installation Guide](https://centralcorp.github.io/en/install/step3)**.

## Development

```bash
npm install
npm run dev
npm run type-check
npm run build
npm run package
```

## License

CentralCorp Installer modifications and additions are licensed under the **[PolyForm Noncommercial License 1.0.0](LICENSE)** with a separate **[Game Server Additional Permission](ADDITIONAL-PERMISSIONS.md)** granted by CentralCorp (original upstream installer code remains licensed under the MIT License — see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)):

- ✅ Allowed: operating a free-to-access Minecraft / game server, even with a store, paid ranks, cosmetics, or donations.
- ✅ Allowed: distributing the compiled launcher free of charge to players of that server.
- ❌ Forbidden: selling, reselling, renting, directly monetizing, or offering as a paid SaaS the software or any fork/derivative version.
