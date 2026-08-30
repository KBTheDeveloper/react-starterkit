const REQUIRED = ["JWT_SECRET", "DB_DIALECT"] as const;

export const checkEnv = (): void => {
  const missing: string[] = [];

  for (const key of REQUIRED) {
    if (!process.env[key]) missing.push(key);
  }

  if (process.env.DB_DIALECT === "postgres" && !process.env.DATABASE_URL) {
    missing.push("DATABASE_URL");
  }

  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(", ")}`
    );
  }
};
