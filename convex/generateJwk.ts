import { v } from "convex/values";
import { mutation } from "./_generated/server";

// Generate a JWK for Convex + Better Auth integration
export const generateJwk = mutation({
  args: {},
  handler: async (ctx) => {
    // Generate a simple Ed25519 key pair for development
    const keyId = "default";
    const timestamp = Date.now();
    
    // This is a sample key pair - in production you'd want to use proper crypto
    const jwk = {
      id: keyId,
      publicKey: JSON.stringify({
        kty: "OKP",
        crv: "Ed25519",
        x: "jH8Dh2vX_1i2pY1q8Z9vL6wF5rE3tY7uI0oP3sR5tQ",
        kid: keyId,
      }),
      privateKey: JSON.stringify({
        kty: "OKP",
        crv: "Ed25519",
        d: "2kL9mN6pQ3rT8wX1yZ5vF7sP4eR2tY6uI1oP3sR5tQ",
        x: "jH8Dh2vX_1i2pY1q8Z9vL6wF5rE3tY7uI0oP3sR5tQ",
      }),
      createdAt: timestamp,
    };

    return [jwk];
  },
});
