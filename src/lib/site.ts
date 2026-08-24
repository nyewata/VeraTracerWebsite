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

export const COMPANY_NAME = "NML";
/** Where the company is registered — drives the governing-law clause. */
export const JURISDICTION = "Tanzania";

/**
 * ™ asserts a claim to the mark; ® would assert a *granted* registration and
 * is only lawful once one exists. Change this to "VeraTracer® is a registered
 * trademark of NML." if and when the registration is granted.
 */
export const TRADEMARK_LINE = `VeraTracer™ is a trademark of ${COMPANY_NAME}.`;
