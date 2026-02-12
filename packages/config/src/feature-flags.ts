// Feature flag helpers.

export function isFeatureEnabled(flag: string): boolean {
  const value = process.env["FEATURE_" + flag.toUpperCase()];
  return value === "1" || value === "true";
}

