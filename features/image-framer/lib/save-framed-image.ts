export function isAppleMobile(navigator: Pick<Navigator, "userAgent" | "platform" | "maxTouchPoints">) {
  return /iPhone|iPad|iPod/i.test(navigator.userAgent)
    || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.style.display = "none";
  document.body.appendChild(link);
  try {
    link.click();
  } finally {
    link.remove();
    // Safari needs time to read the object URL after the click.
    window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
  }
}

export async function saveFramedImage(blob: Blob, filename: string) {
  if (isAppleMobile(navigator) && typeof navigator.share === "function" && typeof navigator.canShare === "function") {
    const file = new File([blob], filename, { type: "image/png" });
    try {
      if (navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file] });
        return;
      }
    } catch (error) {
      // Dismissing the native sheet is not a failed download.
      if (error instanceof Error && error.name === "AbortError") return;
    }
  }
  downloadBlob(blob, filename);
}
