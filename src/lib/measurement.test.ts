import { beforeEach, expect, it } from 'vitest';
import { recordEvent, enableMeasurement } from './measurement';
beforeEach(() => { localStorage.clear(); delete window.dataLayer; });
it('never fires analytics at unconfigured destinations even with consent', () => {
  localStorage.setItem('acquisition-analytics-consent', 'accepted');
  enableMeasurement(); recordEvent('question_answer', { question_number: 1 });
  expect(window.dataLayer).toBeUndefined();
  expect(document.querySelector('script[src*="googletagmanager"]')).toBeNull();
});
