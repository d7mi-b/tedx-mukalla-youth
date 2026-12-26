export const LAUNCH_AT = "2026-12-27T18:39:00+03:00";
const LAUNCH_TIMESTAMP = Date.parse(LAUNCH_AT);

export function getLaunchRedirect(pathname: string, now = Date.now()): string | null {
  const publicPath = pathname.replace(/^\/(?:ar|en)(?=\/|$)/, "") || "/";
  const normalizedPath = publicPath.replace(/\/$/, "") || "/";
  const isHome = normalizedPath === "/";
  const isComingSoon = normalizedPath === "/coming-soon";
  const hasLaunched = now >= LAUNCH_TIMESTAMP;

  if (!hasLaunched && isHome) return "/coming-soon";
  if (hasLaunched && isComingSoon) return "/";
  return null;
}
