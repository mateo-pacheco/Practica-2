import "dotenv/config";
import { z } from "zod";

const schema = z.object({
  PORT: z.coerce.number().int().min(1).max(65535),
  DATABASE_URL: z.string().min(1),
  JWT_SECRET: z.string().min(32),
  CLIENT_ORIGIN: z.url({ protocol: /^https?$/ }),
});

export const env = schema.parse(process.env);

const clientUrl = new URL(env.CLIENT_ORIGIN);
export const clientOrigins = [clientUrl.origin];

if (clientUrl.hostname === "localhost" || clientUrl.hostname === "127.0.0.1") {
  clientUrl.hostname = clientUrl.hostname === "localhost" ? "127.0.0.1" : "localhost";
  clientOrigins.push(clientUrl.origin);
}
