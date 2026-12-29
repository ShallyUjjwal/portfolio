/**
 * The site's public address. Set SITE_URL when deploying to your own domain;
 * on Vercel the production address is picked up by itself. Empty until then.
 */
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = (process.env.SITE_URL ?? (vercel ? `https://${vercel}` : "")).replace(/\/$/, "");
