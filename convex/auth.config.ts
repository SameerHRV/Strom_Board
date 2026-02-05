import type { AuthConfig } from "convex/server";

// Get the site URL for JWT validation
// This must match the issuer in the JWT from better-auth
const siteUrl =
  process.env.CONVEX_SITE_URL ||
  process.env.NEXT_PUBLIC_BETTER_AUTH_URL ||
  "http://localhost:3000";

export default {
  providers: [
    {
      // Must match the JWT issuer from better-auth
      domain: siteUrl,
      applicationID: "convex",
    },
  ],
} satisfies AuthConfig;
