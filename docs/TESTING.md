# Beta verification

**0.5.0 beta 1 · 27 December 2026**

These are functional checks, not a claim that the app is fully audited, universally compatible or risk-free.

| Platform | Environment | Checks |
| --- | --- | --- |
| macOS | Apple Silicon Mac | Packaged launch, account/plan controls, synthetic capture replay, disk-image installation and installed-app checks |
| Windows | Windows 11 ARM64 evaluation VM, x64 app under emulation | Packaged replay, normal-user install/uninstall, Credential Manager, actual Npcap capture of an owned simulator, overlay dragging/focus and stop/save |
| Linux | Debian 12 x86-64 container under Rosetta in an ARM Linux VM | Unit tests, packaged replay, package install/uninstall, desktop entry and GUI under X11/Xvfb |

The replay fixture produces **160 EXP and 48 mesos**. Windows also captured those totals through the actual capture tools. No game or anti-cheat was installed or run in a VM.

The Windows simulation found a capture-helper console that stole focus; it was fixed and retested. Final packaging removes unused Qt virtual-keyboard/PDF plugins and repeats packaged/installer checks. Linux desktop dependencies are declared in the package.

## Limits

- No public Windows signing or Apple Developer ID notarization.
- Physical Intel/AMD Windows with the real game remains unverified.
- Linux game discovery, Wine/Proton and compositor behavior remain unverified.
- The Mac package is Apple Silicon only, macOS 14.4+.
- Exclusive fullscreen overlays may not work.
- Live Google login, payments, email and every Pro feature were not end-to-end tested during packaging. Account/plan UI checks use fixtures.
- Party-kill attribution, solo estimates and production rankings are not beta promises.
- Buff automation is excluded.
- Packet loss or protocol changes can make capture incomplete. Check the app's status messages.

Installer hashes and compact build evidence are attached to the release.
