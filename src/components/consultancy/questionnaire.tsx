import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ScanLine, LoaderCircle, FileCheck2, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { questions, answersSchema, buildWhatsAppUrl, type Draft } from '@/lib/questionnaire/schema';
import { loadDraft, storeDraft, submitDraft } from '@/lib/questionnaire/draft';
import { recordEvent } from '@/lib/measurement';
import { siteConfig } from '@/lib/site-config';

type Props = { open: boolean; onOpenChange: (open: boolean) => void };
export function QuestionnaireProgress({ step }: { step: number }) {
  return <><div className="questionnaire-progress"><span>Pergunta {Math.min(step + 1, 5)} de 5</span><span>{Math.min(step, 5) * 20}%</span></div><div className="progress-track" role="progressbar" aria-label="Progresso do questionário" aria-valuemin={0} aria-valuemax={5} aria-valuenow={step}><div className={`progress-fill progress-${step}`} /></div></>;
}
export function Questionnaire({ open, onOpenChange }: Props) {
  const [draft, setDraft] = useState<Draft | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [stored, setStored] = useState(true);
  const locked = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    setDraft(loadDraft());
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, []);
  async function attemptSubmission(data: Draft) {
    setBusy(true); setError('');
    try { answersSchema.parse(data.answers); await submitDraft(data); }
    catch (err) { setError(err instanceof Error ? err.message : 'Não foi possível enviar suas respostas. Tente novamente.'); }
    finally { setBusy(false); }
  }
  function select(option: string) {
    if (!draft || locked.current) return;
    const question = questions[draft.current_step];
    if (!question || !question.options.some(o => o === option)) return;
    locked.current = true;
    const answers = answersSchema.partial().parse({ ...draft.answers, [question.key]: option });
    const selected: Draft = { ...draft, answers };
    setDraft(selected); setStored(storeDraft(selected));
    recordEvent('question_answer', { question_number: draft.current_step + 1 });
    timer.current = setTimeout(() => {
      const next = { ...selected, current_step: Math.min(selected.current_step + 1, 5) };
      setDraft(next); setStored(storeDraft(next)); locked.current = false;
      if (next.current_step === 5) void attemptSubmission(next);
    }, 180);
  }
  function back() {
    if (!draft || locked.current || busy) return;
    const next = { ...draft, current_step: Math.max(0, draft.current_step - 1) };
    setDraft(next); setStored(storeDraft(next)); setError('');
  }
  const question = draft ? questions[draft.current_step] : undefined;
  let contactUrl: string | null = null;
  if (draft?.current_step === 5) {
    try { contactUrl = buildWhatsAppUrl(siteConfig.WHATSAPP_NUMBER, answersSchema.parse(draft.answers)); }
    catch { contactUrl = null; }
  }
  const formattedNumber = siteConfig.WHATSAPP_NUMBER.replace(/^(55)(\d{2})(\d{5})(\d{4})$/, '+$1 ($2) $3-$4');
  return <Dialog open={open} onOpenChange={onOpenChange}><DialogContent className="questionnaire-dialog" aria-describedby="questionnaire-description">
    <div className="questionnaire-top"><ScanLine /> Avaliação da sua empresa</div>
    {draft && question ? <>
      <QuestionnaireProgress step={draft.current_step} />
      <DialogTitle className="question-title">{question.title}</DialogTitle>
      <DialogDescription id="questionnaire-description" className="sr-only">Selecione uma opção. Suas respostas ficam em um rascunho nesta aba até que o envio seja confirmado.</DialogDescription>
      <div className="answer-options" role="radiogroup" aria-label={question.title} key={draft.current_step}>{question.options.map(option => <Button key={option} variant="answer" role="radio" aria-checked={draft.answers[question.key] === option} onClick={() => select(option)}>{option}{draft.answers[question.key] === option ? <Check /> : <ArrowRight />}</Button>)}</div>
      <div className="questionnaire-footer"><Button variant="ghost" size="sm" disabled={draft.current_step === 0} onClick={back}><ArrowLeft /> Voltar</Button><span className="draft-status">{stored ? 'Rascunho nesta aba. Ainda não enviado.' : 'Não foi possível salvar o rascunho. Mantenha esta aba aberta.'}</span></div>
    </> : draft ? <QuestionnaireCompletion busy={busy} error={error} stored={stored} contactUrl={contactUrl} formattedNumber={formattedNumber} onRetry={() => void attemptSubmission(draft)} onBack={back} /> : <><DialogTitle>Preparando sua avaliação</DialogTitle><DialogDescription id="questionnaire-description">Aguarde um instante.</DialogDescription></>}
  </DialogContent></Dialog>;
}
function QuestionnaireCompletion({ busy, error, stored, contactUrl, formattedNumber, onRetry, onBack }: { busy: boolean; error: string; stored: boolean; contactUrl: string | null; formattedNumber: string; onRetry: () => void; onBack: () => void }) {
  return <><div className="completion-symbol"><FileCheck2 /></div><DialogTitle className="question-title">{busy ? 'Enviando suas respostas…' : 'Suas respostas estão prontas.'}</DialogTitle><DialogDescription id="questionnaire-description" className="questionnaire-description">{busy ? 'Aguarde a confirmação do registro da sua avaliação.' : 'O envio da avaliação ainda não foi confirmado. Você pode revisar suas respostas ou tentar enviar novamente.'}</DialogDescription>
    {error && <div role="alert" className="submission-warning">{error} {stored ? 'O rascunho foi preservado nesta aba.' : 'Mantenha esta aba aberta para preservar suas respostas.'}</div>}
    {contactUrl ? <>
      <p className="contact-unavailable">Suas respostas ainda não foram registradas no site. Você pode abrir o WhatsApp para revisar a mensagem preenchida e enviá-la diretamente para {formattedNumber}.</p>
      <Button asChild variant="cta" disabled={busy}><a href={contactUrl} target="_blank" rel="noreferrer" onClick={() => recordEvent('whatsapp_click')}><MessageCircle /> Falar pelo WhatsApp</a></Button>
    </> : <p className="contact-unavailable">O contato pelo WhatsApp está temporariamente indisponível.</p>}
    <Button variant="outline" disabled={busy} onClick={onRetry}>{busy ? <LoaderCircle className="animate-spin" /> : <ArrowRight />}{busy ? 'Enviando' : 'Tentar enviar novamente'}</Button>
    <div className="questionnaire-footer"><Button variant="ghost" size="sm" disabled={busy} onClick={onBack}><ArrowLeft /> Voltar às respostas</Button><span className="draft-status">5 perguntas respondidas</span></div>
  </>;
}
