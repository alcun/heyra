// The files on every release. Their names never change, so these are always the newest.
const LATEST = "https://github.com/alcun/heyra-desktop/releases/latest/download";
export const downloads = [
  { os: "mac", name: "Mac", href: `${LATEST}/Heyra.dmg`, needs: "Apple Silicon, macOS 13 or later" },
  { os: "windows", name: "Windows", href: `${LATEST}/HeyraSetup.exe`, needs: "Windows 10 or 11, 64-bit" },
  { os: "linux", name: "Linux", href: `${LATEST}/Heyra.AppImage`, needs: "64-bit. Ubuntu 22.04, Debian 12, Fedora 36 or later" },
];

// Heyra Bench. Empty this list and the bench page leaves the section out.
const BENCH = "https://github.com/alcun/heyra-bench/releases/latest/download";
export const benchApp = [
  { os: "mac", name: "Mac", href: `${BENCH}/HeyraBench.dmg` },
  { os: "windows", name: "Windows", href: `${BENCH}/HeyraBench.zip` },
  { os: "linux", name: "Linux", href: `${BENCH}/HeyraBench.AppImage` },
];
