export const PRODUCTION_SITE_URL = "https://hormazdaruwala.com";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || PRODUCTION_SITE_URL;

export const SITE_HOST = new URL(SITE_URL).host;
