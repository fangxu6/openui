export function requiredEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required env var: ${name}`);
  return value;
}

export const DEFAULT_MODEL = process.env.OPENUI_MODEL?.trim() || "deepseek-flash";
