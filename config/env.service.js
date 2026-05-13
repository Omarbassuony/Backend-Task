import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

// __dirname is not available in ES modules — reconstruct it
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config({ path: join(__dirname, ".env") });

export const PORT = process.env.PORT || 3000;
export const MONGO_URI = process.env.MONGO_URI;
export const JWT_SECRET = process.env.JWT_SECRET;
