/**
 * Hash-based URLs (for example #/metrics) so console pages can be bookmarked,
 * shared and navigated with Back/Forward without any server rewrite rules.
 * Plain anchors such as #features still belong to the landing page.
 */
export const ROUTES = {
  Dashboard: "#/dashboard",
  "Policy Settings": "#/policy",
  "Traffic Simulator": "#/simulator",
  Metrics: "#/metrics",
  "Analysis Report": "#/report",
  "About / Help": "#/help",
} as const;

export type RoutedPage = keyof typeof ROUTES;

/** Returns the console page for a URL hash, or null when the hash is not a console route. */
export function pageFromHash(hash: string): RoutedPage | null {
  if (!hash.startsWith("#/")) return null;
  const match = (Object.keys(ROUTES) as RoutedPage[]).find((page) => ROUTES[page] === hash);
  return match ?? "Dashboard";
}
