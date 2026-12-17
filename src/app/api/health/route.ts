import { MongoClient } from "mongodb";

export const dynamic = "force-dynamic";

export async function GET() {
  const result: Record<string, unknown> = {
    hasMongoUri: Boolean(process.env.MONGODB_URI),
    hasSecret: Boolean(process.env.BETTER_AUTH_SECRET),
    authUrl: process.env.BETTER_AUTH_URL ?? null,
  };
  try {
    const client = new MongoClient(process.env.MONGODB_URI!, { serverSelectionTimeoutMS: 5000 });
    await client.db().command({ ping: 1 });
    result.database = client.db().databaseName;
    await client.close();

    const { auth } = await import("@/lib/auth");
    await auth.$context;
    result.ok = true;
  } catch (error) {
    result.ok = false;
    result.error = String(error).replace(/mongodb(\+srv)?:\/\/\S+/g, "[hidden]");
  }
  return Response.json(result);
}