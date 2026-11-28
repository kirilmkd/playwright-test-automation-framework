// src/regionConfig.ts
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

export interface Credentials {
  username: string;
  password: string;
}

export interface RegionConfig {
  name: string;
  apiBaseUrl: string;
  webBaseUrl: string;
  currency: string;
  locale: string;
  credentials: Credentials;
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const region = process.env.REGION ?? "us";
if (!/^[a-z0-9_-]+$/i.test(region)) {
  throw new Error(`Invalid region name: ${region}`);
}

const configPath = path.join(__dirname, `../config/regions/${region}.json`);

if (!fs.existsSync(configPath)) {
  throw new Error(`Region config not found: ${configPath}`);
}

function asObject(value: unknown, name: string): Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw new Error(`Invalid region config: ${name} must be an object`);
  }
  return value as Record<string, unknown>;
}

function requiredString(value: unknown, name: string): string {
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`Invalid region config: ${name} must be a non-empty string`);
  }
  return value;
}

function validBaseUrl(value: string, name: string): string {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error(`Invalid region config: ${name} must be a valid URL`);
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error(`Invalid region config: ${name} must use HTTP or HTTPS`);
  }
  return url.toString().replace(/\/+$/, "");
}

const rawConfig = asObject(JSON.parse(fs.readFileSync(configPath, "utf-8")), "root");
const rawCredentials = asObject(rawConfig.credentials, "credentials");

const config: RegionConfig = {
  name: requiredString(rawConfig.name, "name"),
  apiBaseUrl: validBaseUrl(
    process.env.API_BASE_URL ?? requiredString(rawConfig.apiBaseUrl, "apiBaseUrl"),
    "apiBaseUrl",
  ),
  webBaseUrl: validBaseUrl(
    process.env.WEB_BASE_URL ?? requiredString(rawConfig.webBaseUrl, "webBaseUrl"),
    "webBaseUrl",
  ),
  currency: requiredString(rawConfig.currency, "currency"),
  locale: requiredString(rawConfig.locale, "locale"),
  credentials: {
    username: process.env.TEST_USERNAME ?? requiredString(rawCredentials.username, "credentials.username"),
    password: process.env.TEST_PASSWORD ?? requiredString(rawCredentials.password, "credentials.password"),
  },
};

export default config;
