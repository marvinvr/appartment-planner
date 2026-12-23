import type { Config } from "drizzle-kit";

export default {
  schema: "./src/db/schema.ts",
  out: "./drizzle/migrations",
  dialect: "sqlite",
  dbCredentials: {
    url: (process.env.DATABASE_URL || "file:./data/db/floorplanner.db").replace("file:", ""),
  },
} satisfies Config;
