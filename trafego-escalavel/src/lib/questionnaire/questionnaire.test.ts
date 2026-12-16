import { beforeEach, describe, expect, it } from 'vitest';
import { answersSchema, buildWhatsAppUrl, captureAttribution, questions, type Answers } from './schema';
import { classifyLead } from './qualification.server';
import { firstOrigin, loadDraft, storeDraft, submitDraft } from './draft';

const answers: Answers = {
  business_objective: 'Atrair mais clientes.', business_segment: 'Serviços profissionais.',
  acquisition_channel: 'Anúncios pagos.', paid_ads_experience: 'Sim, invisto atualmente.',
  main_challenge: 'Recebo contatos, mas poucos têm potencial de compra.',
};
beforeEach(() => { sessionStorage.clear(); });
describe('Questionnaire rules', () => {
  it('requires all five answers before completion', () => {
    expect(questions).toHaveLength(5);
    for (const q of questions) {
      const partial: Partial<Answers> = { ...answers };
      delete partial[q.key];
      expect(answersSchema.safeParse(partial).success).toBe(false);
    }
    expect(answersSchema.safeParse(answers).success).toBe(true);
  });
  it('rejects free text and multiple answers', () => {
    expect(answersSchema.safeParse({ ...answers, business_segment: '<script>bad</script>' }).success).toBe(false);
    expect(answersSchema.safeParse({ ...answers, acquisition_channel: ['Anúncios pagos.', 'Indicações e recomendações.'] }).success).toBe(false);
  });
  it('starts with no preselected answer', () => {
    expect(loadDraft().answers).toEqual({});
    expect(loadDraft().current_step).toBe(0);
  });
  it('retains answers and one session across refresh and back navigation', () => {
    const original = loadDraft();
    storeDraft({ ...original, answers, current_step: 4 });
    const restored = loadDraft();
    expect(restored.answers).toEqual(answers);
    expect(restored.session_id).toBe(original.session_id);
    storeDraft({ ...restored, current_step: 2 });
    expect(loadDraft().answers.main_challenge).toBe(answers.main_challenge);
    expect(loadDraft().current_step).toBe(2);
  });
  it('preserves the original traffic source instead of subsequent navigation', () => {
    const source = captureAttribution('https://example.org/?utm_source=google&utm_medium=cpc&utm_campaign=aquisicao', 'https://referrer.org/');
    sessionStorage.setItem('acquisition-first-origin-v1', JSON.stringify(source));
    expect(firstOrigin().utm_source).toBe('google');
    expect(firstOrigin().utm_campaign).toBe('aquisicao');
    expect(firstOrigin().referrer).toBe('https://referrer.org/');
  });
  it('does not invent a WhatsApp number', () => {
    expect(buildWhatsAppUrl('', answers)).toBeNull();
    expect(buildWhatsAppUrl('invalid', answers)).toBeNull();
  });
  it('encodes all five answers in the Click-to-Chat message', () => {
    const link = buildWhatsAppUrl('5511998765432', answers);
    expect(link).not.toBeNull();
    if (!link) throw new Error('Expected valid URL');
    const url = new URL(link);
    expect(url.hostname).toBe('wa.me');
    expect(url.pathname).toBe('/5511998765432');
    for (const answer of Object.values(answers)) expect(url.searchParams.get('text')).toContain(answer);
    expect(url.searchParams.get('text')).toContain('Gostaria de entender como posso estruturar melhor minha aquisição de clientes.');
  });
  it('does not simulate successful submission while disconnected', async () => {
    await expect(submitDraft({ ...loadDraft(), answers, current_step: 5 })).rejects.toThrow('temporariamente indisponível');
  });
});
describe('Internal qualification', () => {
  it('prioritizes active ads with a concrete acquisition challenge', () => { expect(classifyLead(answers)).toBe('high'); });
  it('never disqualifies businesses just because they have never advertised', () => {
    expect(classifyLead({ ...answers, paid_ads_experience: 'Nunca investi, mas quero começar.' })).toBe('high');
  });
  it('classifies referral-dependent growth without current ads as medium', () => {
    expect(classifyLead({ ...answers, acquisition_channel: 'Indicações e recomendações.', paid_ads_experience: 'Já investi e tive resultados satisfatórios.' })).toBe('medium');
  });
  it('marks evaluating ads and unclear strategy as initial', () => {
    expect(classifyLead({ ...answers, paid_ads_experience: 'Nunca investi e ainda estou avaliando.', main_challenge: 'Não sei qual estratégia utilizar.' })).toBe('initial');
  });
  it('does not let segment alone determine priority', () => {
    for (const segment of questions[1].options) expect(classifyLead({ ...answers, business_segment: segment })).toBe('high');
  });
});
