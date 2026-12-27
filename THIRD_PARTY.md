# Third-party software

Maple Session uses Python, Qt for Python (PySide6 and Shiboken), Qt, PyInstaller and other open-source libraries. Their copyrights and licenses remain with their authors. These notices apply to those components, not to the Maple Session application as a whole.

## Qt and Qt for Python

Qt/PySide6/Shiboken 6.12.0 are used under their available LGPL terms. The runtime uses shared libraries. The optional Qt Virtual Keyboard and PDF-rendering plugins are excluded.

License and third-party notice texts copied from the matching upstream releases are in [third-party](third-party/). Upstream archives may include notices for components not used in this application.

Unmodified corresponding source releases:

- [pyside6-6.12.0.tar.xz](https://download.qt.io/official_releases/QtForPython/pyside6/PySide6-6.12.0-src/pyside-setup-everywhere-src-6.12.0.tar.xz)
- [qtbase-6.12.0.tar.xz](https://download.qt.io/official_releases/qt/6.12/6.12.0/submodules/qtbase-everywhere-src-6.12.0.tar.xz)
- [qtimageformats-6.12.0.tar.xz](https://download.qt.io/official_releases/qt/6.12/6.12.0/submodules/qtimageformats-everywhere-src-6.12.0.tar.xz)
- [qtsvg-6.12.0.tar.xz](https://download.qt.io/official_releases/qt/6.12/6.12.0/submodules/qtsvg-everywhere-src-6.12.0.tar.xz)
- [qtdeclarative-6.12.0.tar.xz](https://download.qt.io/official_releases/qt/6.12/6.12.0/submodules/qtdeclarative-everywhere-src-6.12.0.tar.xz)

The app dynamically links Qt. You may replace LGPL-covered libraries with compatible modified versions and reverse-engineer the combined work to debug such modifications, as permitted by their licenses. Keep a backup and match the architecture and ABI.

Library locations:
- Windows/Linux: the installed app's `_internal/PySide6` and `_internal/shiboken6` directories.
- macOS: the bundle's `Contents/Frameworks` and linked resource directories.

Modifying a Mac bundle invalidates its existing signature; a locally modified copy may need local signing under macOS's normal rules. It is no longer identical to the published package.

## Python and dependencies

Per-platform package versions and available license files are under `third-party/python-*`. Build-environment inventories also list build tools that may not be in the runtime. Python uses the PSF license; PyInstaller's bootloader distribution exception applies to the packaged launcher.

- [certifi source and MPL-2.0 license](https://github.com/certifi/python-certifi/tree/2026.10.23): public TLS root certificates; notices in `third-party/certifi-2026.10.23`.
- [Python source and license](https://www.python.org/downloads/source/)
- [Qt licensing](https://doc.qt.io/qt-6/licensing.html)
- [Qt for Python licenses](https://doc.qt.io/qtforpython-6/licenses.html)
- [PyInstaller license](https://pyinstaller.org/en/stable/license.html)

Wireshark and Npcap are installed separately and are not bundled. Game assets, recordings, credentials and the hosted service are not included.

Contact **support@veerygames.com** for source-access or notice questions.
