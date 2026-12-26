export const LAUNCH_AT = "2026-12-27T18:39:00+03:00";
const LAUNCH_TIMESTAMP = Date.parse(LAUNCH_AT);

export function getLaunchRedirect(pathname: string, now = Date.now()): string | null {
  const publicPath = pathname.replace(/^\/(?:ar|en)(?=\/|$)/, "") || "/";
  const isComingSoon = publicPath.replace(/\/$/, "") === "/coming-soon";
  const hasLaunched = now >= LAUNCH_TIMESTAMP;

  if (!hasLaunched && !isComingSoon) return "/coming-soon";
  if (hasLaunched && isComingSoon) return "/";
  return null;
}
