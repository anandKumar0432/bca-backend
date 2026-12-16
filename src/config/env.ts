const getRequiredEnv = (name: "MONGODB_URI" | "JWT_SECRET"): string => {
  const value = Bun.env[name]?.trim();

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
};

export const env = {
  PORT: Number(Bun.env.PORT) || 8000,
  NODE_ENV: Bun.env.NODE_ENV || "development",
  MONGODB_URI: getRequiredEnv("MONGODB_URI"),
  JWT_SECRET: getRequiredEnv("JWT_SECRET"),
  CLIENT_URL: Bun.env.CLIENT_URL?.trim() || "http://localhost:3000",
};
