// Placeholder database client export.
// In later iterations this will wrap the Prisma client and connection pooling.

export interface DbClientPlaceholder {
  readonly kind: "placeholder";
}

export function createDbClient(): DbClientPlaceholder {
  return { kind: "placeholder" };
}

