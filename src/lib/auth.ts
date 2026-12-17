import { betterAuth } from "better-auth";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { jwt } from "better-auth/plugins";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGODB_URI!);

export const auth = betterAuth({
  database: mongodbAdapter(client.db(), { client }),
  emailAndPassword: { enabled: true, minPasswordLength: 6 },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    },
  },
  user: {
    additionalFields: {
      role: { type: "string", defaultValue: "user" },
      phone: { type: "string", required: false },
      district: { type: "string", required: false },
      address: { type: "string", required: false },
      farmName: { type: "string", required: false },
      isVerified: { type: "boolean", defaultValue: false, input: false },
    },
  },
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      const fail = (message: string) => {
        throw new APIError("BAD_REQUEST", { message });
      };
      if (ctx.path === "/update-user" && ctx.body?.role !== undefined) {
        fail("Role cannot be changed");
      }
      if (ctx.path === "/sign-up/email") {
        const { password = "", role, farmName } = ctx.body;
        if (!/[A-Z]/.test(password) || !/[a-z]/.test(password)) {
          fail("Password needs an uppercase and a lowercase letter");
        }
        if (role === "operator" && !farmName?.trim()) {
          fail("Farm / Group name is required");
        }
      }
    }),
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => ({
          data: { ...user, role: user.role === "operator" ? "operator" : "user" },
        }),
      },
    },
  },
  plugins: [jwt()],
});