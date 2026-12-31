# Install Maple Session

Download a package from the [release page](https://github.com/foo121/maple-session/releases/tag/v0.5.1-beta.1). Do not use GitHub's automatically generated “Source code” ZIP: this repository contains download documentation, not the application.

## Windows

**Package:** Maple-Session-Windows-x64-Setup.exe. This beta was exercised on Windows 11 ARM using x64 emulation; real-game capture on physical Intel/AMD Windows remains unverified.

1. Download and run the Maple Session installer. It installs for your Windows user and adds a Start menu entry.
2. Install [Wireshark from its official site](https://www.wireshark.org/download.html), including its capture tools and **Npcap**. Choose the Wireshark build for your Windows architecture. The capture-driver installation may ask for administrator permission.
3. If you want capture as a normal user, do not select Npcap's optional “Restrict Npcap driver's access to Administrators only” setting. On managed computers, follow your administrator's policy.
4. Restart Windows if the capture installer asks. Open **Maple Session** from Start and choose **Test capture access** in the setup guide. Then enter a game map and choose **Start recording**.

The beta installer has no public code-signing certificate. SmartScreen may show “Windows protected your PC.” Only if the download came from this repository and you trust it, use **More info → Run anyway**, if Windows offers that option. Do not disable Defender or organization security policies. If Windows reports malware, stop and contact support.

You do not need to keep Wireshark open. Maple Session uses its capture tool in the background.

[Official Wireshark Windows installation guide](https://www.wireshark.org/docs/wsug_html_chunked/ChBuildInstallWinInstall.html)

## macOS

**Package:** Maple-Session-macOS-Apple-Silicon.dmg. Requires an Apple Silicon Mac and macOS 14.4 or later. Intel Macs are not covered by this package.

1. Open the disk image and drag **Maple Session Portable** to **Applications**.
2. Install [Wireshark](https://www.wireshark.org/download.html) in Applications. From its disk image, run **Install ChmodBPF.pkg** to grant your user packet-capture access. This is a one-time privileged setup; follow any restart or sign-out instructions.
3. Open **Maple Session Portable** from Applications.
4. The package is Developer ID signed by **Ziv Shay** and notarized by Apple. Accept the normal first-open confirmation, then choose **Test capture access** in the setup guide. If macOS reports damage or malware, stop and contact support; do not disable Gatekeeper.
5. Enter a map in the game and choose **Start recording**.

Screen Recording and Accessibility permission are not required by this portable beta. If capture access fails, check the Wireshark capture setup rather than running Maple Session with sudo.

[Apple's guidance on opening downloaded apps](https://support.apple.com/en-us/102445) · [Wireshark's macOS capture setup](https://www.wireshark.org/docs/wsug_html_chunked/ChBuildInstallOSXInstall.html)

## Linux

**Package:** Maple-Session-Linux-amd64.deb. For Intel/AMD 64-bit Debian 12 or newer and Ubuntu 24.04 or newer. Use a desktop session; this is not a headless service. This release does not include Linux ARM, RPM or AppImage packages.

From the folder where you downloaded the file:

```sh
sudo apt update
sudo apt install ./Maple-Session-Linux-amd64.deb wireshark-common
sudo dpkg-reconfigure wireshark-common
```

When asked whether non-superusers should capture packets, choose **Yes** if appropriate for your computer. Then add your user to the capture group:

```sh
sudo usermod -aG wireshark "$USER"
```

Sign out and back in so the group change takes effect. Open **Maple Session** from your application menu, or run:

```sh
"/opt/maple-session/Maple Session Portable"
```

A desktop secret service, such as GNOME Keyring, is needed to securely retain your account sign-in. If your minimal desktop does not include one, install and configure it through your distribution. Anonymous local tracking does not need a cloud account.

The Linux package was built in an emulated x86-64 Debian environment, then also tested with native amd64 execution on a Kali Linux VPS, including X11 GUI and localhost capture. Linux game discovery, Wine/Proton differences and compositor behavior remain unverified. Prefer X11 for beta overlay testing; Wayland can restrict always-on-top behavior.

[Wireshark's non-root capture instructions](https://gitlab.com/wireshark/wireshark/-/blob/master/packaging/debian/README.Debian)

## Capture setup guide

The guide opens on first launch and is available later from **Help → Set up capture**. It explains the required tools, checks whether they are installed, and offers **Test capture access**. The test sends a unique UDP packet over your computer’s loopback interface, captures only that local test port and deletes the temporary recording. It does not run the game or upload anything. A passing test confirms local capture access, not game compatibility.

## First recording

- Open the game and enter a map before starting recording.
- The first-use notice explains network capture and cloud processing. Read it before continuing.
- If item names are missing, choose **Game data folder** and select the Data folder from your own game installation.
- Start recording before earning rewards. Live rates need enough fresh data and may initially show a dash.
- **Stop & save** ends capture and hides the overlay.
- **Account & Pro** opens the in-app plan page. Google sign-in and checkout open a browser temporarily.

## Troubleshooting

**“Install capture tools” or “access denied”**

Complete the OS-specific capture setup above. Run the app as your normal user; do not give the entire app permanent administrator access.

**No game connection found**

Enter a map first. If several game clients are running, close the extra client. VPN, Wine/Proton or networking differences may prevent discovery. Send the exact error to support.

**Rates are blank or stop updating**

Check the recording status. Rates are hidden when traffic is stale or incomplete. A blank rate does not mean you gained nothing. Stop/save and start a new recording if needed.

**The overlay is behind the game**

Try windowed or borderless mode. Exclusive fullscreen and some desktop compositors can prevent third-party overlays from appearing above the game.

**Items display as numbers**

Choose the game's Data folder. The app uses your installation for item names and images; game assets are not included in the download.

**Paid but still showing Free**

Use the same Google account used for checkout, keep **Account & Pro** open briefly, and check your connection. Do not purchase a second subscription. Contact support with your account email and purchase reference privately—never post payment details in a public issue.

**App blocked as damaged or malicious**

Stop. Re-download from the release page and check the checksum. Contact support if the warning remains. Do not remove quarantine attributes or disable your antivirus to force it open.

## Verify a download

The release includes **SHA256SUMS.txt**. Match the hash for the exact filename you downloaded.

Windows PowerShell:
```powershell
Get-FileHash .\Maple-Session-Windows-x64-Setup.exe -Algorithm SHA256
```

macOS:
```sh
shasum -a 256 Maple-Session-macOS-Apple-Silicon.dmg
```

Linux:
```sh
sha256sum Maple-Session-Linux-amd64.deb
```

Checksums detect a changed or incomplete file. They do not replace publisher signing.

## Update or uninstall

Choose **Help → Check for updates**. The app contacts GitHub, selects the package for your OS, and verifies the downloaded file against the release checksum. You choose when to open the installer; nothing installs silently. On macOS, the updater also requires the Maple Session Developer ID and successful notarization verification. On Windows, download marking preserves SmartScreen checks.

Stop and save a recording before updating. Close the app, then install the newer package. Linux users install the downloaded `.deb` with their package manager. Your recordings and settings are kept. If you use 0.5.0, download 0.5.1 manually once to get the updater.

- **Windows:** Settings → Apps → Installed apps → Maple Session → Uninstall.
- **macOS:** move Maple Session Portable from Applications to Trash.
- **Linux:** `sudo apt remove maple-session`.

Uninstalling leaves your local recordings and settings. Back up anything you need before removing them yourself:

| OS | Local data folder |
| --- | --- |
| Windows | `%LOCALAPPDATA%\Maple Session` |
| macOS | `~/Library/Application Support/Maple Session` |
| Linux | `~/.local/share/maple-session` (or your XDG data directory) |

Uninstalling the app does **not** cancel a subscription or delete cloud data. Manage the account/subscription through **Account & Pro** before uninstalling, or contact **support@veerygames.com**.

Wireshark/Npcap are separate installations. Remove them through their own uninstallers only if no other software needs them.
