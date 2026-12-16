import { answersSchema, type Answers } from './schema';

// Server-only. Never import this module from a page or return the priority to visitors.
// Segment is validated but never adds/removes priority points.
// High: concrete challenge + clear intent + current ads or an explicit intent to start.
// Medium: other concrete challenges or structured growth, including referral/social acquisition.
// Initial: still evaluating ads + undefined acquisition or unclear strategy.
export function classifyLead(input: Answers): 'high' | 'medium' | 'initial' {
  const a = answersSchema.parse(input);
  const concrete = a.main_challenge !== 'Não sei qual estratégia utilizar.';
  const evaluating = a.paid_ads_experience === 'Nunca investi e ainda estou avaliando.';
  const unclear = a.acquisition_channel === 'Não tenho um processo definido.' || !concrete;
  if (evaluating && unclear) return 'initial';
  const committed = a.paid_ads_experience === 'Sim, invisto atualmente.' || a.paid_ads_experience === 'Nunca investi, mas quero começar.';
  if (concrete && committed) return 'high';
  return 'medium';
}
