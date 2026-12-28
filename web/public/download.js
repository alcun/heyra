// Which system this is, for the download button. In the head, so the button never swaps in view.
const system = `${navigator.userAgentData?.platform ?? ""} ${navigator.userAgent}`;
if (!/Android|iPhone|iPad/.test(system)) {
  if (/Windows/.test(system)) document.documentElement.dataset.os = "windows";
  else if (/Linux/.test(system)) document.documentElement.dataset.os = "linux";
}
