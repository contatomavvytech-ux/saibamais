import { z } from 'zod';

export const questions = [
  { key: 'business_objective', title: 'Qual é o principal objetivo da sua empresa neste momento?', options: ['Atrair mais clientes.', 'Gerar mais oportunidades comerciais.', 'Melhorar a conversão em vendas.', 'Estruturar meu processo de aquisição.', 'Expandir para novos mercados.'] },
  { key: 'business_segment', title: 'Em qual segmento sua empresa atua?', options: ['Serviços profissionais.', 'Saúde e estética.', 'Comércio e varejo.', 'E-commerce.', 'Construção e mercado imobiliário.', 'Educação e cursos.', 'Indústria e distribuição.', 'Outro segmento.'] },
  { key: 'acquisition_channel', title: 'Como sua empresa conquista clientes atualmente?', options: ['Indicações e recomendações.', 'Instagram e redes sociais.', 'Google e buscas na internet.', 'Anúncios pagos.', 'Prospecção ativa.', 'Não tenho um processo definido.'] },
  { key: 'paid_ads_experience', title: 'Sua empresa já investiu em anúncios pagos?', options: ['Sim, invisto atualmente.', 'Já investi e tive resultados satisfatórios.', 'Já investi, mas não tive resultados satisfatórios.', 'Nunca investi, mas quero começar.', 'Nunca investi e ainda estou avaliando.'] },
  { key: 'main_challenge', title: 'Qual é a maior dificuldade da sua empresa para conquistar clientes?', options: ['Não consigo atrair pessoas interessadas.', 'Recebo contatos, mas poucos têm potencial de compra.', 'Recebo oportunidades, mas não consigo convertê-las em vendas.', 'Invisto em anúncios, mas não consigo avaliar o retorno.', 'Não sei qual estratégia utilizar.', 'Tenho clientes, mas quero crescer de forma mais estruturada.'] },
] as const;
export const answersSchema = z.object({
  business_objective: z.enum(questions[0].options),
  business_segment: z.enum(questions[1].options),
  acquisition_channel: z.enum(questions[2].options),
  paid_ads_experience: z.enum(questions[3].options),
  main_challenge: z.enum(questions[4].options),
});
export type Answers = z.infer<typeof answersSchema>;
export type AnswerKey = keyof Answers;
export const attributionSchema = z.object({
  utm_source: z.string().max(200).default(''), utm_medium: z.string().max(200).default(''),
  utm_campaign: z.string().max(200).default(''), utm_content: z.string().max(200).default(''),
  utm_term: z.string().max(200).default(''), landing_page_url: z.string().max(2000), referrer: z.string().max(2000),
});
export type Attribution = z.infer<typeof attributionSchema>;
export const draftSchema = z.object({ session_id: z.uuid(), answers: answersSchema.partial(), current_step: z.number().int().min(0).max(5), attribution: attributionSchema });
export type Draft = z.infer<typeof draftSchema>;

export function captureAttribution(url: string, referrer: string): Attribution {
  const parsed = new URL(url);
  return attributionSchema.parse({
    utm_source: (parsed.searchParams.get('utm_source') ?? '').slice(0, 200),
    utm_medium: (parsed.searchParams.get('utm_medium') ?? '').slice(0, 200),
    utm_campaign: (parsed.searchParams.get('utm_campaign') ?? '').slice(0, 200),
    utm_content: (parsed.searchParams.get('utm_content') ?? '').slice(0, 200),
    utm_term: (parsed.searchParams.get('utm_term') ?? '').slice(0, 200),
    landing_page_url: url.slice(0, 2000), referrer: referrer.slice(0, 2000),
  });
}
export function buildWhatsAppUrl(number: string, data: Answers): string | null {
  if (!/^\d{10,15}$/.test(number)) return null;
  const a = answersSchema.parse(data);
  const message = `Olá! Acabei de responder ao questionário de avaliação da minha empresa.\n\nMeu cenário atual:\n\nObjetivo: ${a.business_objective}\n\nSegmento: ${a.business_segment}\n\nAquisição atual: ${a.acquisition_channel}\n\nExperiência com anúncios: ${a.paid_ads_experience}\n\nPrincipal dificuldade: ${a.main_challenge}\n\nGostaria de entender como posso estruturar melhor minha aquisição de clientes.`;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
