import { useState } from 'react';
import { ArrowRight, ArrowDown, Target, ChartNoAxesCombined, Users, Workflow, MousePointer2, ShieldCheck, Megaphone, Crosshair, ScanLine, Check, Plus, RefreshCw, Menu, X, MoveUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/lib/site-config';
import { AcquisitionVisual, HeroPillars } from './acquisition-visual';

type Start = (location: string) => void;
const navigation = [{ label: 'Metodologia', id: 'metodologia' }, { label: 'Como atuamos', id: 'como-atuamos' }, { label: 'Sobre', id: 'sobre' }, { label: 'FAQ', id: 'faq' }];
export function Brand() { return <span className="brand">{siteConfig.BRAND_NAME}</span>; }
export function Header({ onStart }: { onStart: Start }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return <><a className="skip-link" href="#conteudo">Ir para o conteúdo</a><header className="site-header"><div className="wrap header-inner">
    <a href="#inicio" aria-label="Voltar ao início"><Brand /></a>
    <nav className="desktop-nav" aria-label="Navegação principal">{navigation.map(n => <a key={n.id} href={`#${n.id}`}>{n.label}</a>)}</nav>
    <Button variant="cta" className="nav-cta header-cta" onClick={() => onStart('header')}>Solicitar avaliação <ArrowRight /></Button>
    <Button variant="ghost" size="icon" className="mobile-menu-trigger" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(v => !v)}>{menuOpen ? <X /> : <Menu />}</Button>
    {menuOpen && <nav className="mobile-nav" id="mobile-navigation" aria-label="Navegação no celular">{navigation.map(n => <a key={n.id} href={`#${n.id}`} onClick={() => setMenuOpen(false)}>{n.label}</a>)}<Button variant="cta" onClick={() => { setMenuOpen(false); onStart('mobile_menu'); }}>Solicitar avaliação <ArrowRight /></Button></nav>}
  </div></header></>;
}
export function Hero({ onStart }: { onStart: Start }) {
  return <section className="hero" id="inicio"><div className="wrap hero-inner"><div>
    <div className="eyebrow"><span className="eyebrow-dot" /> Consultoria em aquisição de clientes</div>
    <h1>Sua empresa não precisa apenas de mais tráfego. <strong>Precisa de um processo capaz de transformar oportunidades em clientes.</strong></h1>
    <p className="hero-copy">Estruturamos estratégias de aquisição de clientes combinando planejamento, tráfego pago e otimização de conversão para ajudar empresas a desenvolverem uma operação comercial mais eficiente no digital.</p>
    <div className="hero-actions"><Button variant="cta" onClick={() => onStart('hero')}>Quero avaliar a aquisição de clientes da minha empresa <ArrowRight /></Button><a className="secondary-link" href="#metodologia">Entender nossa metodologia <ArrowDown /></a></div>
    <div className="hero-note"><ShieldCheck /> Uma abordagem independente. Um plano para o seu negócio.</div>
  </div><AcquisitionVisual /></div><div className="wrap hero-strip"><p>Mais do que anúncios. Um processo conectado.</p><HeroPillars /></div></section>;
}
export function ProblemSection() {
  const problems = [
    { icon: ChartNoAxesCombined, title: 'Anúncios sem retorno claro', text: 'Você investe, mas não consegue entender o que realmente contribui para conquistar clientes.' },
    { icon: Users, title: 'Leads pouco qualificados', text: 'Os contatos chegam, mas nem sempre têm o perfil ou o interesse para avançar.' },
    { icon: Workflow, title: 'Falta de estratégia de aquisição', text: 'Ações isoladas não se conectam a um processo comercial consistente.' },
    { icon: MousePointer2, title: 'Contatos que não viram vendas', text: 'Entre a primeira conversa e a decisão de compra, oportunidades se perdem.' },
  ];
  return <section className="section section-muted"><div className="wrap"><div className="section-heading center-heading"><div className="eyebrow">O desafio não é só atrair</div><h2>Você está investindo no digital, mas sente que poderia conquistar mais clientes?</h2><p>Muitas empresas já possuem presença digital e até investem em anúncios. O problema é que nem sempre existe uma estratégia conectando atração, qualidade das oportunidades e conversão.</p></div><div className="problem-grid">{problems.map(({ icon: Icon, title, text }) => <article className="problem-item" key={title}><Icon className="problem-icon" /><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>;
}
export function AcquisitionDiagram() {
  const steps = [
    { icon: Target, title: 'ESTRATÉGIA', text: 'Público, oferta e objetivos bem definidos.' },
    { icon: Megaphone, title: 'AQUISIÇÃO', text: 'Os canais certos para atrair oportunidades.' },
    { icon: Crosshair, title: 'CONVERSÃO', text: 'Uma jornada que conecta interesse e decisão.' },
    { icon: ChartNoAxesCombined, title: 'OTIMIZAÇÃO', text: 'Dados para evoluir cada etapa do processo.' },
  ];
  return <section className="section"><div className="wrap perspective-layout"><div className="section-heading"><div className="eyebrow">Uma nova perspectiva</div><h2>O problema nem sempre está na quantidade de pessoas que chegam até sua empresa.</h2><p>Mais visitantes não significam necessariamente mais clientes. Uma aquisição eficiente depende da conexão entre estratégia, público, oferta, canais de captação e conversão.</p><p className="mt-5 font-medium text-foreground">Anúncios são uma parte do processo.<br />Não o processo inteiro.</p></div><div className="flow-system" aria-label="Etapas conectadas: estratégia, aquisição, conversão e otimização"><svg className="flow-rail" viewBox="0 0 100 400" preserveAspectRatio="none" aria-hidden="true"><path d="M50 0 V400" /></svg>{steps.map(({ icon: Icon, title, text }, i) => <div className="flow-node" key={title}><span className="flow-index">0{i + 1}</span><span className="flow-icon"><Icon /></span><div><h3>{title}</h3><p>{text}</p></div>{i < 3 && <span className="flow-next" aria-hidden="true">alimenta {steps[i + 1]?.title.toLowerCase()}</span>}</div>)}<div className="flow-loop" aria-hidden="true"><RefreshCw /> Os dados da otimização retornam à estratégia</div></div></div></section>;
}
export function Methodology() {
  const steps = [
    { title: 'Diagnóstico', text: 'Compreender o negócio, o cenário atual, os objetivos e os principais gargalos de aquisição.' },
    { title: 'Planejamento', text: 'Definir público, canais, oferta, estratégia e estrutura de captação.' },
    { title: 'Implementação', text: 'Estruturar campanhas, páginas, rastreamento e mecanismos de geração de oportunidades, conforme o escopo definido.' },
    { title: 'Análise e otimização', text: 'Acompanhar indicadores, interpretar o desempenho e identificar oportunidades de melhoria.' },
  ];
  return <section id="metodologia" className="section section-muted"><div className="wrap method-layout"><div className="section-heading method-side"><div className="eyebrow">Método antes da execução</div><h2>Uma metodologia para estruturar sua aquisição de clientes.</h2><p>Cada empresa possui um cenário diferente. Por isso, o trabalho começa pela compreensão do negócio e evolui de acordo com os objetivos, os gargalos e as oportunidades identificadas.</p><div className="method-callout"><ScanLine /><span>O ponto de partida é entender o seu cenário.<br />Não oferecer uma solução pronta.</span></div></div><div>{steps.map((s, i) => <article className="method-step" key={s.title}><span className="step-number">0{i + 1}</span><div><h3>{s.title}</h3><p>{s.text}</p></div></article>)}</div></div></section>;
}
export function Services() {
  const services = [
    { icon: Target, title: 'Estratégia de aquisição', text: 'Planejamento de canais, público, posicionamento e oportunidades. Uma direção clara para conectar investimento e objetivos comerciais.' },
    { icon: Megaphone, title: 'Tráfego pago', text: 'Estruturação, acompanhamento e otimização de campanhas alinhadas à estratégia e ao momento do negócio.' },
    { icon: Crosshair, title: 'Conversão', text: 'Análise da jornada, páginas de captação e pontos de fricção que podem impedir o avanço das oportunidades.' },
    { icon: ChartNoAxesCombined, title: 'Mensuração', text: 'Organização de dados, indicadores e análise de desempenho para fundamentar decisões e identificar melhorias.' },
  ];
  return <section id="como-atuamos" className="section"><div className="wrap"><div className="section-heading"><div className="eyebrow">Como atuamos</div><h2>Estratégia, tecnologia e execução trabalhando em conjunto.</h2></div><div className="services-grid">{services.map(({ icon: Icon, title, text }) => <article className="service-item" key={title}><Icon /><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><p className="scope-note">As frentes de atuação e os serviços incluídos são definidos a partir do diagnóstico e da proposta comercial.</p></div></section>;
}
export function Authority() {
  return <section id="sobre" className="section authority"><div className="wrap authority-layout"><div><div className="eyebrow">Experiência que fundamenta o método</div><h2>Experiência prática em gestão de campanhas e análise de desempenho.</h2><p>A experiência profissional em gestão de tráfego e otimização de campanhas foi desenvolvida no projeto Google Dandelion, pela Cognizant, em parceria com o Google.</p><p className="mt-4">Essa vivência envolveu acompanhamento de campanhas, análise de desempenho, otimizações e reuniões periódicas com clientes.</p></div><div className="experience-line"><div className="experience-entry"><div className="eyebrow">Vivência profissional</div><h3>Google Dandelion · Cognizant</h3><p>Gestão de campanhas, análise e relacionamento com clientes.</p></div><div className="experience-entry"><div className="eyebrow">Uma abordagem independente</div><h3>Da experiência à estratégia</h3><p>Hoje, essa experiência serve como base para uma abordagem independente, orientada à estruturação da aquisição de clientes.</p></div><div className="independence-note">A consultoria é independente e não representa parceria ou afiliação oficial com Google ou Cognizant.</div></div></div></section>;
}
export function Audience() {
  return <section className="section"><div className="wrap audience-layout"><div className="section-heading"><div className="eyebrow">Para diferentes momentos do negócio</div><h2>Sua empresa está preparada para estruturar a aquisição de clientes?</h2><p>Não existe um ponto de partida único. Cada empresa precisa de uma avaliação do próprio cenário para definir os próximos passos.</p></div><ul className="audience-list">{['Empresas começando a construir sua presença no digital.', 'Empresas que já anunciam, mas não identificam os gargalos.', 'Negócios que recebem contatos, mas precisam melhorar a qualidade das oportunidades.', 'Empresas que desejam construir um processo de crescimento mais estruturado.'].map(text => <li key={text}><Check /><span>{text}</span></li>)}</ul></div></section>;
}
const faqs = [
  ['Para quais segmentos a consultoria é indicada?', 'A abordagem pode atender empresas de diferentes segmentos que desejam estruturar a aquisição de clientes. A adequação ao seu negócio é avaliada a partir do mercado, dos objetivos e do cenário atual.'],
  ['Preciso já investir em tráfego pago?', 'Não. A avaliação considera tanto empresas que já anunciam quanto negócios que querem começar. O planejamento vem antes da escolha dos canais e do investimento.'],
  ['A consultoria inclui criação e gerenciamento de campanhas?', 'Criação, gerenciamento e otimização de campanhas podem fazer parte da atuação. Os serviços incluídos dependem do diagnóstico e do escopo acordado na proposta comercial.'],
  ['Como funciona a avaliação da minha empresa?', 'Você responde a cinco perguntas sobre objetivos, segmento, aquisição atual, experiência com anúncios e principal dificuldade. Essas informações contextualizam a conversa e a avaliação dos próximos passos.'],
  ['Existe um investimento mínimo?', 'O investimento é definido de acordo com o cenário e o escopo da proposta. Não há um valor único informado nesta página; a avaliação permite entender o que faz sentido para a sua empresa.'],
  ['Como funciona o acompanhamento?', 'O acompanhamento considera os indicadores e as oportunidades de melhoria identificadas. Formato, frequência e responsabilidades são definidos na proposta comercial.'],
];
export function FAQ() {
  return <section id="faq" className="section section-muted"><div className="wrap faq-layout"><div className="section-heading"><div className="eyebrow">Clareza para decidir</div><h2>Perguntas frequentes.</h2><p>Entenda melhor a abordagem e o que esperar da avaliação da sua empresa.</p></div><div>{faqs.map(([question, answer]) => <details className="faq-item" key={question}><summary>{question}<Plus aria-hidden="true" /></summary><p>{answer}</p></details>)}</div></div></section>;
}
export function FinalCTA({ onStart }: { onStart: Start }) {
  return <section className="final-cta"><div className="wrap final-inner"><div className="final-copy"><h2>Vamos entender o que está impedindo sua empresa de conquistar mais clientes?</h2><p>Responda algumas perguntas rápidas sobre sua empresa e seu cenário atual. Essas informações serão utilizadas para compreender suas necessidades e avaliar os próximos passos.</p></div><Button variant="cta" onClick={() => onStart('final')}>Solicitar avaliação da minha empresa <MoveUpRight /></Button></div></section>;
}
export function Footer({ onPrivacy, onCookies }: { onPrivacy: () => void; onCookies: () => void }) {
  return <footer className="footer"><div className="wrap"><div className="footer-top"><div><a href="#inicio"><Brand /></a><p className="footer-description">Consultoria independente em estratégia, tráfego pago e otimização de conversão para aquisição de clientes.</p></div><nav className="footer-links" aria-label="Navegação do rodapé">{navigation.map(n => <a href={`#${n.id}`} key={n.id}>{n.label}</a>)}{siteConfig.CONTACT_EMAIL && <a href={`mailto:${siteConfig.CONTACT_EMAIL}`}>Contato</a>}</nav></div><div className="footer-bottom"><span>© {new Date().getFullYear()} {siteConfig.BRAND_NAME}. Direitos reservados.</span><div className="footer-bottom-controls"><Button variant="link" className="footer-text-button" onClick={onPrivacy}>Política de Privacidade</Button><Button variant="link" className="footer-text-button" onClick={onCookies}>Preferências de cookies</Button></div></div></div></footer>;
}
