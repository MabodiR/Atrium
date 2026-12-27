/** Typed via OpenAPI-generated response definitions in client.d.ts. */
exports.createApiClient = function createApiClient(baseUrl, fetcher = fetch) {
  const base = new URL(baseUrl);
  if (!["http:", "https:"].includes(base.protocol))
    throw new Error("API URL must use HTTP(S)");
  const request = async (path) => {
    const response = await fetcher(`${base.href.replace(/\/$/, "")}/${path}`, {
      method: "GET",
      headers: { Accept: "application/json" },
      cache: "no-store",
    });
    if (!response.ok) {
      const error = new Error(`API request failed (${response.status})`);
      error.status = response.status;
      throw error;
    }
    return response.json();
  };
  return { health: () => request("health"), spaces: () => request("spaces") };
};
