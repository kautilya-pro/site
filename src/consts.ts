// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

export const SITE_URL = "https://kautilya.pro";
export const SITE_TITLE = "Kautilya Bhardwaj";
export const SITE_DESCRIPTION =
  "A polymath's canvas — systems architecture, curiosity, and the art of figuring things out.";
export const AUTHOR_NAME = "Kautilya Bhardwaj";
export const AUTHOR_GITHUB = "https://github.com/kautilya-pro";
export const AUTHOR_LINKEDIN = "https://linkedin.com/in/kautilya-pro";
export const AUTHOR_TWITTER = "https://x.com/kautilya_pro";
export const AUTHOR_TWITTER_HANDLE = "@kautilya_pro";
export const SITE_REPO_URL = "https://github.com/kautilya-pro/site";

// Support & Tipping
export const BUY_ME_A_COFFEE_URL = "https://buymeacoffee.com/kautilya.pro";
export const GUMROAD_URL = "https://kautilyapro.gumroad.com";

// Newsletter form Turnstile Site Key (Update in your Cloudflare dashboard)
// Use the dummy key for local testing (always passes)
export { PUBLIC_TURNSTILE_SITE_KEY } from "astro:env/client";

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  issued: string;
  issuedLabel: string;
  expires?: string;
  expiresLabel?: string;
  verifyUrl: string;
  badgeAlt: string;
}

export const CERTIFICATIONS: Certification[] = [
  {
    id: "ccar-f",
    title: "Claude Certified Architect – Foundations",
    issuer: "Anthropic",
    issued: "2026-12-12",
    issuedLabel: "Dec 2026",
    expires: "2027-12-12",
    expiresLabel: "Dec 2027",
    verifyUrl:
      "https://www.credly.com/badges/d46d9af6-aa46-4487-9732-01e87e2f6000/public_url",
    badgeAlt: "Claude Certified Architect – Foundations digital badge",
  },
];
