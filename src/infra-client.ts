export type Envelope<T> = { ok: boolean; data?: T; error?: { code: string; message?: string }; metadata?: unknown };

export class InfraiError extends Error {
  public readonly code: string;
  public readonly details: unknown;
  public readonly status: number;

  constructor(code: string, details: unknown, status: number) {
    super(code);
    this.code = code;
    this.details = details;
    this.status = status;
  }
}

export async function removeBackground(image: string, format: string): Promise<{ id: string }> {
  const capability = "image.background_remove";
  const key = process.env.INFRAI_API_KEY;
  if (!key) throw new Error("INFRAI_API_KEY is required");
  let response: Response;
  for (let attempt = 0; ; attempt += 1) {
    response = await fetch("https://api.infrai.cc/v1/image/background_remove", {
      method: "POST",
      headers: { "Authorization": `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ image: image.startsWith("http://") || image.startsWith("https://") ? { url: image } : { base64: image }, format })
    });
    if (response.status !== 429 || attempt >= 3) break;
    const retryAfter = Number(response.headers.get("retry-after"));
    const delay = Number.isFinite(retryAfter) ? retryAfter * 1000 : 250 * 2 ** attempt;
    await new Promise((resolve) => setTimeout(resolve, delay));
  }
  const envelope = await response.json() as Envelope<{ id: string }>;
  if (!envelope.ok) throw new InfraiError(envelope.error?.code ?? "REQUEST_REJECTED", envelope.error, response.status);
  if (!envelope.data) throw new Error("Infrai response did not include data");
  return envelope.data;
}
