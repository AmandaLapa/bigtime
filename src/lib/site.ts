export const site = {
  name: "Big Time",
  title: "Big Time | Relógios digitais Happy Meal — 1996",
  description: "Volte aos anos 90 com o Big Time, coleção nostálgica inspirada no Happy Meal do McDonald's: visor LCD e quatro edições, Ronald, Grimace, Birdie e Papa-Burger.",
  locale: "pt_BR",
} as const;

export function getSiteUrl(): URL | undefined {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return undefined;
  try {
    const url = new URL(raw);
    if (!['https:', 'http:'].includes(url.protocol)) return undefined;
    if (url.username || url.password) return undefined;
    return new URL(url.origin);
  } catch { return undefined; }
}
