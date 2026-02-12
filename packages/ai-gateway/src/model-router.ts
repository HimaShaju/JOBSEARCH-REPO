// Placeholder model router for AI gateway.
// Route prompts to different providers in later iterations.

export interface ModelRouteDecision {
  provider: string;
  model: string;
}

export function chooseModel(): ModelRouteDecision {
  return {
    provider: "placeholder",
    model: "placeholder"
  };
}

