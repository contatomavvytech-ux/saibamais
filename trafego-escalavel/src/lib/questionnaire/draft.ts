import { captureAttribution, draftSchema, type Draft } from './schema';
const KEY = 'acquisition-questionnaire-draft-v1';
const ORIGIN_KEY = 'acquisition-first-origin-v1';

// Browser-only calls. Session storage is only a recoverable draft, never a lead submission.
export function firstOrigin() {
  try {
    const existing = sessionStorage.getItem(ORIGIN_KEY);
    if (existing) return draftSchema.shape.attribution.parse(JSON.parse(existing));
  } catch { /* Storage can be unavailable or malformed. */ }
  const origin = captureAttribution(window.location.href, document.referrer);
  try { sessionStorage.setItem(ORIGIN_KEY, JSON.stringify(origin)); } catch { /* No storage. */ }
  return origin;
}
export function loadDraft(): Draft {
  try {
    const saved = sessionStorage.getItem(KEY);
    if (saved) return draftSchema.parse(JSON.parse(saved));
  } catch { /* Discard invalid data, not validated answers. */ }
  return { session_id: crypto.randomUUID(), answers: {}, current_step: 0, attribution: firstOrigin() };
}
export function storeDraft(draft: Draft): boolean {
  const data = draftSchema.parse(draft);
  try { sessionStorage.setItem(KEY, JSON.stringify(data)); return true; } catch { return false; }
}
// The existing external project is not connected. Intentionally fail closed.
// Replace with a validated TanStack server function after the owner connects it.
// Do not show success, create an ID, emit completion or allow WhatsApp on this path.
export async function submitDraft(draft: Draft): Promise<never> {
  draftSchema.parse(draft);
  throw new Error('O registro de avaliações está temporariamente indisponível. Suas respostas ainda não foram enviadas.');
}
