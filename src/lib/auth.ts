import { convex } from "@convex-dev/better-auth/plugins";
import { checkout, polar, portal } from "@polar-sh/better-auth";
import { betterAuth } from "better-auth";
import authConfig from "../../convex/auth.config";
import { polarClient } from "./polar";

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL || "http://localhost:3000",
  secret: process.env.BETTER_AUTH_SECRET!,
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
  },
  socialProviders: {
    github: {
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    },
    // google: {
    //   clientId: process.env.GOOGLE_CLIENT_ID!,
    //   clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    // },
  },
  // plugins: [
  //   convex({
  //     authConfig,
  //   }),
  //   polar({
  //     client: polarClient,
  //     createCustomerOnSignUp: true,
  //     use: [
  //       checkout({
  //         products: [
  //           {
  //             productId: "05cef69b-8123-4f83-be21-528d6e60fa26",
  //             slug: "pro",
  //           },
  //         ],
  //         successUrl: process.env.POLAR_SUCCESS_URL,
  //         authenticatedUsersOnly: true,
  //       }),
  //       portal(),
  //     ],
  //   }),
  // ],
});
