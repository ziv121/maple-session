# Maple Session

Track EXP and mesos while you play. Keep a small, movable counter above your game and save your session when you're done.

**Public beta · No screen recording or OCR required · Buff automation is not included**

[**Website, demo and downloads →**](https://maple.veerygames.com/?from=github)

[Free Slain scroll-cost calculator](https://maple.veerygames.com/scrolls?from=github) — odds of reaching at least your target ATK, editable prices and early stopping. No install or account needed.

## Download

You do not need Python, Git or a developer account. Download the installer for your computer:

| Computer | Download | Install guide |
| --- | --- | --- |
| Windows 11, x64 app | [Windows installer](https://github.com/foo121/maple-session/releases/download/v0.5.1-beta.1/Maple-Session-Windows-x64-Setup.exe) | [Windows setup](docs/INSTALL.md#windows) |
| Apple Silicon Mac, macOS 14.4 or later | [Mac disk image](https://github.com/foo121/maple-session/releases/download/v0.5.1-beta.1/Maple-Session-macOS-Apple-Silicon.dmg) | [Mac setup](docs/INSTALL.md#macos) |
| Debian 12+ / Ubuntu 24.04+, Intel or AMD 64-bit | [Linux package](https://github.com/foo121/maple-session/releases/download/v0.5.1-beta.1/Maple-Session-Linux-amd64.deb) | [Linux setup](docs/INSTALL.md#linux) |

The Mac package is **Developer ID signed and notarized by Apple**. The Windows installer is still unsigned and may show an unknown-publisher warning. There is no Intel Mac package in this release.

[Release notes and checksums](https://github.com/foo121/maple-session/releases/tag/v0.5.1-beta.1) · [What was tested](docs/TESTING.md)

## See it before installing

[Watch the 30-second demo](https://maple.veerygames.com/#demo) or [browse the screenshots](https://maple.veerygames.com/#screenshots). These show the current beta with simulated example data. Click an image to open it full size.

| EXP and mesos (Free) | Your items (Pro) |
| --- | --- |
| [![Session totals and hourly rates](website/overview.png)](website/overview.png) | [![Items you collected](website/items.png)](website/items.png) |

| Nearby drops (Pro) | Profit estimate (Pro) |
| --- | --- |
| [![Nearby drops and recorded pickups](website/nearby.png)](website/nearby.png) | [![Personal earnings and session costs](website/profit.png)](website/profit.png) |

## Get started

1. Install Maple Session. The first-run guide explains capture setup for your operating system; choose **Test capture access** to check it with a temporary local test packet.
2. Open the game and enter a map, then choose **Start recording** in Maple Session.
3. Read the first-use capture notice. The floating counter appears during recording; drag it to a convenient position.
4. Choose **Stop & save** when finished. The counter disappears and the report stays available.

Start recording before earning rewards. If the game connection changes or data stops arriving, check the status message. Missing data is not a zero gain.

Use **Help → Set up capture** to reopen the guide, or **Help → Check for updates** to download a newer version. Updates are checked and installed only when you choose. If you have 0.5.0, download this release manually once to get the updater.

## Free and Pro

| Feature | Free | Pro |
| --- | --- | --- |
| Local EXP and mesos tracking | Included | Included |
| Live floating counter and saved local reports | Included | Included |
| Personal items and nearby-drop analysis | — | Included |
| Profit estimates, including confirmed potion costs | — | Included |
| Access to saved cloud session history | — | Included |
| Price | Free | $10/month or $100/year |

No account is needed for basic local tracking. Use **Account & Pro** in the app to sign in with Google, choose a plan or redeem a code. Checkout and sign-in use your browser, then return you to the app. Paid access updates after the server confirms the purchase; it may take a short time.

Signing in allows compact session summaries to be saved to your account. Raw recordings stay on your computer. Pro analysis sends selected game messages to the hosted analysis service. Item values and profit are estimates, not guaranteed selling prices. Nearby drops are not necessarily your party's drops.

Map/level decoding, party-kill attribution, solo estimates and training-spot rankings are not verified beta promises. The beta may display incomplete or unavailable data when capture messages or price data are missing.

## Privacy and permissions

Maple Session reads game network traffic; it does not record your screen. Capture setup may require an administrator once to install a driver or grant capture access. Run the app itself as your normal user. This beta does not ask for keyboard automation access.

Recordings can contain game chat and other traffic using the captured ports. Do not upload raw recordings to public GitHub issues. Anonymous diagnostics are optional and off by default. No app can promise zero risk or compatibility with every game update.

[Privacy](https://maple-session-billing.zivtools.workers.dev/privacy) · [Terms](https://maple-session-billing.zivtools.workers.dev/terms) · [Refunds](https://maple-session-billing.zivtools.workers.dev/refunds)

## Help

[Join the beta discussion](https://github.com/foo121/maple-session/discussions/1) for questions, setup feedback and a free-month tester code request.

Email **support@veerygames.com** or [report a bug](https://github.com/foo121/maple-session/issues/new/choose). Include your operating system, app version, what you expected and what happened. Crop or redact account details from screenshots.

[Troubleshooting and uninstalling](docs/INSTALL.md#troubleshooting) · [Third-party software](THIRD_PARTY.md)

This public repository contains downloads, installation instructions and release information. Application source and hosted services are maintained separately.

Maple Session is an independent project, not affiliated with or endorsed by Nexon.
