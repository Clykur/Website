/** Max JSON body size for public API routes (bytes). */
export const API_MAX_BODY_BYTES = 256 * 1024;

export class PayloadTooLargeError extends Error {
  constructor(message = "Payload too large") {
    super(message);
    this.name = "PayloadTooLargeError";
  }
}

export function isOversizedApiBody(req: Request): boolean {
  const raw = req.headers.get("content-length");
  if (!raw) return false;
  const n = Number.parseInt(raw, 10);
  return Number.isFinite(n) && n > API_MAX_BODY_BYTES;
}

/**
 * Streams and parses a JSON request body while enforcing a hard byte limit.
 * Protects against chunked transfer-encoding payloads missing Content-Length.
 */
export async function readJsonWithLimit(
  req: Request,
  maxBytes = API_MAX_BODY_BYTES,
): Promise<unknown> {
  const rawContentLength = req.headers.get("content-length");
  if (rawContentLength) {
    const parsedLength = Number.parseInt(rawContentLength, 10);
    if (Number.isFinite(parsedLength) && parsedLength > maxBytes) {
      throw new PayloadTooLargeError();
    }
  }

  if (!req.body) {
    return null;
  }

  const reader = req.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value) {
        totalBytes += value.byteLength;
        if (totalBytes > maxBytes) {
          await reader.cancel();
          throw new PayloadTooLargeError();
        }
        chunks.push(value);
      }
    }
  } finally {
    reader.releaseLock();
  }

  const combined = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    combined.set(chunk, offset);
    offset += chunk.byteLength;
  }

  const text = new TextDecoder("utf-8").decode(combined);
  return JSON.parse(text);
}

export function getClientIpFromRequest(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() ?? "unknown";
  return req.headers.get("x-real-ip")?.trim() ?? "unknown";
}
