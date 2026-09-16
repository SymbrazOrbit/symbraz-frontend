/**
 * Some endpoints are documented in Swagger as returning a raw payload
 * (array or object) but actually return it wrapped in the standard
 * { success, statusCode, data, meta } envelope at runtime, or vice versa.
 * This unwraps either shape safely instead of assuming one.
 */
export function unwrapResponse<T>(payload: unknown): T {
  if (
    payload &&
    typeof payload === "object" &&
    "data" in payload &&
    "success" in payload
  ) {
    return (payload as { data: T }).data;
  }
  return payload as T;
}
