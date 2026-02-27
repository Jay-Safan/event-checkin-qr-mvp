export function parseQrPayload(rawValue) {
  let parsed;

  try {
    parsed = JSON.parse(rawValue);
  } catch (error) {
    throw new Error("invalid_qr");
  }

  if (!parsed || parsed.v !== 1 || typeof parsed.token !== "string" || !parsed.token.trim()) {
    throw new Error("invalid_qr");
  }

  return parsed.token.trim();
}
