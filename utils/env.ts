import * as fs from "fs";
import * as path from "path";
import dotenv from "dotenv";

/**
 * Loads environment variables.
 *
 * Usage:
 *  ENV=stage npm test
 *  ENV=prod  npm test
 */
export function loadEnv(): void {
  const target = (process.env.ENV || "stage").toLowerCase();
  const envFile = path.resolve(process.cwd(), `.env.${target}`);

  if (fs.existsSync(envFile)) {
    dotenv.config({ path: envFile });
  } else {
    dotenv.config();
  }

  if (!process.env.BASE_URL) {
    throw new Error(
      `BASE_URL is not set. Add it to .env.${target} (preferred) or .env.`
    );
  }
}
