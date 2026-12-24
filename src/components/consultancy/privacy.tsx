import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/lib/site-config';
import { CONSENT_KEY, enableMeasurement, getConsent } from '@/lib/measurement';

export function Privacy({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  return <Dialog open={open} onOpenChange={onOpenChange}><DialogContent className="privacy-dialog"><DialogTitle className="question-title">Política de Privacidade</DialogTitle><DialogDescription>Informações sobre o tratamento de dados nesta versão.</DialogDescription><div className="privacy-content">
    <h3>Informações do questionário</h3><p>A avaliação solicita apenas objetivo do negócio, segmento, canal de aquisição, experiência com anúncios e principal dificuldade. Não são solicitados nome, telefone, documentos ou respostas em campos abertos.</p>
    <h3>Armazenamento nesta versão</h3><p>O questionário mantém um rascunho no armazenamento de sessão do navegador, para recuperar respostas em atualizações da página nesta mesma aba. A conexão de armazenamento ainda não está ativa: suas respostas não são entregues à consultoria e não há confirmação de registro. O rascunho é descartado quando a sessão da aba termina.</p>
    <h3>Finalidade e dados de origem</h3><p>Quando o registro estiver disponível, as respostas serão utilizadas para compreender o cenário da empresa e contextualizar uma conversa comercial. A origem de acesso, parâmetros de campanha, página de entrada e referência podem ser associados à avaliação para compreender como os visitantes chegam até a página. Não utilizamos fingerprinting.</p>
    <h3>WhatsApp</h3><p>Após responder ao questionário, você pode abrir uma mensagem preenchida com suas respostas para o WhatsApp da consultoria. As respostas não são registradas no site nesta versão. Abrir a conversa não envia a mensagem: você pode revisá-la e decidir se deseja enviá-la pelo WhatsApp, conforme a política da plataforma.</p>
    <h3>Cookies e mensuração</h3><p>Ferramentas de mensuração não estão ativas nesta versão. Quando configuradas, serão carregadas apenas após consentimento. Não serão enviadas respostas detalhadas ou informações pessoais aos eventos de mensuração. Você pode alterar sua escolha nas preferências de cookies do rodapé.</p>
    <h3>Acesso, exclusão e contato</h3><p>Você pode apagar o rascunho fechando esta aba ou limpando os dados deste site no navegador. Como o registro ainda não está ativo, as respostas do questionário não são armazenadas pela consultoria. Para falar sobre a consultoria, use o WhatsApp exibido ao concluir a avaliação.</p>
    {siteConfig.PRIVACY_EMAIL && <p><a className="text-primary" href={`mailto:${siteConfig.PRIVACY_EMAIL}`}>{siteConfig.PRIVACY_EMAIL}</a></p>}
    <h3>Informações pendentes para publicação</h3><p>Este aviso é preliminar e não representa validação jurídica. A identificação do controlador, o canal de privacidade, o prazo de retenção e a base legal de cada tratamento precisam ser definidos e validados antes da ativação das integrações e da publicação.</p>
  </div></DialogContent></Dialog>;
}
export function CookiePreferences({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [choice, setChoice] = useState<string | null>(null);
  function choose(value: 'accepted' | 'rejected') {
    try { localStorage.setItem(CONSENT_KEY, value); setChoice(value); } catch { setChoice('unavailable'); return; }
    if (value === 'accepted') enableMeasurement();
    if (value === 'rejected' && document.getElementById('consultancy-gtm')) {
      // Stop the already-loaded third-party runtime by reloading after saving rejection.
      for (const cookie of document.cookie.split(';')) {
        const name = cookie.trim().split('=')[0];
        if (name && /^_ga(?:_|$)/.test(name)) {
          document.cookie = `${name}=; Max-Age=0; path=/`;
          document.cookie = `${name}=; Max-Age=0; path=/; domain=${window.location.hostname}`;
        }
      }
      window.location.reload(); return;
    }
    onOpenChange(false);
  }
  return <Dialog open={open} onOpenChange={onOpenChange}><DialogContent className="privacy-dialog"><ShieldCheck className="text-primary mb-3" /><DialogTitle className="question-title">Sua privacidade, sua escolha.</DialogTitle><DialogDescription className="questionnaire-description">O rascunho da avaliação é usado apenas para preservar suas respostas nesta aba. Ferramentas opcionais de mensuração só são ativadas com sua autorização.</DialogDescription><p className="section-copy">Nenhuma ferramenta de mensuração está configurada no momento. Sua preferência será respeitada quando estiver disponível.</p><p className="mt-4 text-xs text-muted-foreground">Preferência atual: {(choice ?? getConsent()) === 'accepted' ? 'mensuração permitida' : (choice ?? getConsent()) === 'rejected' ? 'apenas o necessário' : 'não definida'}.</p>{choice === 'unavailable' && <p role="alert" className="contact-unavailable">Seu navegador não permitiu salvar a preferência. A mensuração permanecerá desativada.</p>}<div className="consent-actions"><Button variant="outline" onClick={() => choose('rejected')}>Apenas o necessário</Button><Button onClick={() => choose('accepted')}>Permitir mensuração</Button></div></DialogContent></Dialog>;
}
