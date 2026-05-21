declare module "react-d3-graph" {
  import type { ComponentType } from "react";

  export const Graph: ComponentType<{
    id: string;
    data: unknown;
    config: unknown;
  }>;
}
