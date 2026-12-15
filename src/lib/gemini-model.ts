const DEFAULT_GEMINI_MODEL = "gemini-3.5-flash-lite";
const GEMINI_MODEL_NAME = /^[A-Za-z0-9][A-Za-z0-9._-]{0,80}$/;

export function geminiModelName(configured: string | undefined) {
  const model = configured?.trim() ?? "";
  return GEMINI_MODEL_NAME.test(model) ? model : DEFAULT_GEMINI_MODEL;
}
