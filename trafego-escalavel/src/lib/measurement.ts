import { siteConfig } from './site-config';
type EventName = 'page_view' | 'cta_click' | 'questionnaire_start' | 'question_answer' | 'questionnaire_complete' | 'whatsapp_click';
type Parameters = { question_number?: number; cta_location?: string; questionnaire_id?: string; page_location?: string; traffic_source?: string };
declare global { interface Window { dataLayer?: Record<string, unknown>[] } }
export const CONSENT_KEY = 'acquisition-analytics-consent';
export function getConsent(): 'accepted' | 'rejected' | null {
  try { const value = localStorage.getItem(CONSENT_KEY); return value === 'accepted' || value === 'rejected' ? value : null; } catch { return null; }
}
export function recordEvent(name: EventName, parameters: Parameters = {}) {
  if (!/^GTM-[A-Z0-9]+$/.test(siteConfig.GTM_CONTAINER_ID) || getConsent() !== 'accepted') return;
  window.dataLayer ??= [];
  window.dataLayer.push({ event: name, ...parameters });
}
export function enableMeasurement() {
  const id = siteConfig.GTM_CONTAINER_ID;
  if (!/^GTM-[A-Z0-9]+$/.test(id) || getConsent() !== 'accepted' || document.getElementById('consultancy-gtm')) return;
  window.dataLayer ??= [];
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  const script = document.createElement('script');
  script.id = 'consultancy-gtm'; script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(id)}`;
  document.head.append(script);
  recordEvent('page_view', { page_location: window.location.href });
}
