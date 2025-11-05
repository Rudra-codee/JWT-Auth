import { config } from "dotenv";
import { defineConfig } from "@prisma/config";

// Load environment variables from the .env file
config();

export default defineConfig({
  schema: "./prisma/schema.prisma",
});
