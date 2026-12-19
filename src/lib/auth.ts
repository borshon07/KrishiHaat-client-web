import { betterAuth } from "better-auth";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { jwt } from "better-auth/plugins";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) {
  throw new Error("MONGODB_URI is not defined in environment variables");
}

// Reuse one MongoClient across hot reloads and warm serverless invocations.
// Do NOT use attachDatabasePool here: it closes the pool when the function
// goes idle, and Better Auth would keep using the closed client.
const globalForMongo = globalThis as typeof globalThis & {
  __krishihaatMongoClient?: MongoClient;
};

const client =
  globalForMongo.__krishihaatMongoClient ??
  new MongoClient(uri, {
    serverSelectionTimeoutMS: 10000,
    connectTimeoutMS: 10000,
    maxPoolSize: 10,
  });

globalForMongo.__krishihaatMongoClient = client;

/**
 * Self-healing connection.
 *
 * If the very first connection attempt fails (cold start, short Atlas or
 * network hiccup), the MongoDB driver keeps a CLOSED topology on the client and
 * every later query fails with "MongoTopologyClosedError: Topology is closed"
 * until the serverless instance is recycled.
 *
 * client.connect() does nothing when the client is already connected, and builds
 * a fresh topology when it is not. Calling it before every auth request makes
 * the client recover on its own, so one bad connection can never lock users out.
 */
async function ensureConnected() {
  try {
    await client.connect();
  } catch {
    await new Promise((resolve) => setTimeout(resolve, 400));
    await client.connect();
  }
}

const baseURL = process.env.BETTER_AUTH_URL?.replace(/\/+$/, "");
const trustedOrigins = Array.from(
  new Set(
    [
      "https://krishi-haat-web.vercel.app",
      "http://localhost:3000",
      baseURL,
    ].filter(Boolean) as string[]
  )
);

export const auth = betterAuth({
  baseURL,
  secret: process.env.BETTER_AUTH_SECRET,
  trustedOrigins,
  database: mongodbAdapter(client.db(), { client }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },
  session: {
    cookieCache: {
      enabled: true,
      maxAge: 5 * 60,
    },
  },
  ...(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
    ? {
        socialProviders: {
          google: {
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
          },
        },
      }
    : {}),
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
      await ensureConnected();

      const fail = (message: string) => {
        throw new APIError("BAD_REQUEST", { message });
      };

      const body = ctx.body as Record<string, unknown> | undefined;

      if (ctx.path === "/update-user" && body?.role !== undefined) {
        fail("Role cannot be changed");
      }

      if (ctx.path === "/sign-up/email") {
        const password = typeof body?.password === "string" ? body.password : "";
        const role = typeof body?.role === "string" ? body.role : "user";
        const farmName = typeof body?.farmName === "string" ? body.farmName : "";

        if (!/[A-Z]/.test(password) || !/[a-z]/.test(password)) {
          fail("Password needs an uppercase and a lowercase letter");
        }
        if (role === "operator" && !farmName.trim()) {
          fail("Farm / Group name is required");
        }
      }
    }),
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => ({
          data: {
            ...user,
            role: user.role === "operator" ? "operator" : "user",
          },
        }),
      },
    },
  },
  plugins: [jwt({ disableSettingJwtHeader: true })],
});