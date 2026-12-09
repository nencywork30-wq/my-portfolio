export function getSiteUrl() {
  const productionDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const value = process.env.SITE_URL?.trim() || (productionDomain ? `https://${productionDomain}` : undefined);
  if (!value) return undefined;
  const url = new URL(value);
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new Error("SITE_URL must be an HTTP or HTTPS URL.");
  }
  return new URL(url.origin);
}
