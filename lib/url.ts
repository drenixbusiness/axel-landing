// The site's public address, for absolute links (sitemap, social previews, structured data).
// Set NEXT_PUBLIC_SITE_URL when a custom domain is connected; on Vercel the production address is used otherwise.
const fromEnv =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "") ||
  "http://localhost:3000";

export const siteUrl = fromEnv.replace(/\/+$/, "");
