/**
 * Site-wide constants. Addresses and the domain live here so they can be
 * corrected in one place rather than hunted through page copy.
 */
export const SITE_DOMAIN = "veratracer.com";

export const CONTACT_EMAIL = {
  general: `hello@${SITE_DOMAIN}`,
  support: `support@${SITE_DOMAIN}`,
  security: `security@${SITE_DOMAIN}`,
} as const;

export const CURRENT_VERSION = "0.2.0";
