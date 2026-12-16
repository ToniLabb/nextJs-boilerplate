function normalizeSiteUrl(value?: string | null) {
  if (!value?.trim()) return null;
  const url = /^https?:\/\//i.test(value.trim()) ? value.trim() : `https://${value.trim()}`;
  return url.replace(/\/$/, "");
}

export const siteUrl =
  normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL) ||
  normalizeSiteUrl(process.env.VERCEL_PROJECT_PRODUCTION_URL) ||
  normalizeSiteUrl(process.env.VERCEL_URL) ||
  "http://localhost:3000";

export const siteName = "NextStarter";
