import type { paths } from "./src/schema";
export type { paths, operations, components } from "./src/schema";
type Health =
  paths["/health"]["get"]["responses"][200]["content"]["application/json"];
type Spaces =
  paths["/spaces"]["get"]["responses"][200]["content"]["application/json"];
export function createApiClient(
  baseUrl: string,
  fetcher?: typeof fetch,
): {
  health(): Promise<Health>;
  spaces(): Promise<Spaces>;
};
