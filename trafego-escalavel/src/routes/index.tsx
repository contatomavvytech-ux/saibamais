import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BarChart3, Check, Compass, Crosshair, MousePointer2, Target } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: `Escolha por onde começar | ${siteConfig.BRAND_NAME}` },
    { name: "description", content: "Conheça o Diagnóstico de Aquisição Digital e a Consultoria em Aquisição de Clientes." },
  ] }),
  component: EcosystemHome,
});

function DiagnosticDiagram() {
  return <div className="hub-art diagnostic-art" role="img" aria-label="Diagrama conceitual para análise de aquisição digital">
    <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
    <div className="diag-board">
      <div className="board-head"><span><i /><i /><i /></span><b>Mapa de aquisição</b><small>ANÁLISE</small></div>
      <div className="diag-flow"><div><Target /><span>Aquisição</span></div><i /><div><Crosshair /><span>Gargalos</span></div><i /><div><BarChart3 /><span>Oportunidades</span></div></div>
      <div className="diag-lines"><i /><i /><i /><i /></div>
      <div className="board-foot"><span /> Leitura estratégica da operação</div>
    </div>
    <span className="art-chip chip-a"><Compass /> Visão do todo</span><span className="art-chip chip-b"><Check /> Próximos passos</span>
  </div>;
}

function ConsultancyDiagram() {
  return <div className="hub-art consultancy-art" role="img" aria-label="Diagrama conceitual de uma operação estruturada de aquisição de clientes">
    <div className="consult-glow" />
    <div className="consult-board"><div className="consult-title"><span className="target-mark"><Target /></span><div><small>PROCESSO CONTÍNUO</small><b>Aquisição de clientes</b></div><ArrowRight /></div>
      <div className="consult-steps"><div><span>01</span><b>Estratégia</b><i /></div><div><span>02</span><b>Campanhas</b><i /></div><div><span>03</span><b>Conversão</b><i /></div></div>
      <div className="consult-bottom"><div><small>Otimização</small><div className="mini-bars">{[35, 54, 42, 70, 62, 88, 76].map((n, i) => <i key={i} style={{ height: `${n}%` }} />)}</div></div><span className="cycle"><Crosshair /> Análise contínua</span></div>
    </div>
    <span className="art-chip consult-chip"><MousePointer2 /> Oportunidades em ação</span>
  </div>;
}

function EcosystemHome() {
  return <div className="ecosystem-page">
    <header className="hub-header"><div className="hub-wrap hub-header-inner"><a className="hub-brand" href="#inicio">{siteConfig.BRAND_NAME}</a><span className="brand-reserved" aria-hidden="true" /></div></header>
    <main id="inicio" className="hub-main">
      <section className="hub-intro"><span className="hub-kicker"><i /> AQUISIÇÃO DE CLIENTES</span><h1>Escolha por onde <em>começar</em></h1><p>Duas formas de avançar. Encontre o caminho mais adequado para o momento da sua empresa.</p><div className="hub-dashes" aria-hidden="true"><i /><i /><i /></div></section>
      <section className="hub-cards" aria-label="Soluções de aquisição de clientes">
        <article className="hub-card hub-card-diagnostic"><div className="hub-copy"><span className="hub-index">01 <i /> DIAGNÓSTICO</span><h2>Diagnóstico de<br />Aquisição Digital</h2><p>Descubra o que está impedindo sua empresa de conquistar mais clientes. Identifique os principais gargalos da sua operação e encontre oportunidades de melhoria.</p><a className="hub-button" href="https://diagnostico-pink-three.vercel.app/">Começar diagnóstico <ArrowRight /></a></div><DiagnosticDiagram /></article>
        <article className="hub-card hub-card-consultancy"><div className="hub-copy"><span className="hub-index">02 <i /> ACOMPANHAMENTO</span><h2>Consultoria em<br />Aquisição de Clientes</h2><p>Estruture um processo de aquisição mais eficiente, identifique gargalos e transforme oportunidades digitais em novos clientes.</p><Link className="hub-button" to="/consultoria">Conhecer consultoria <ArrowRight /></Link></div><ConsultancyDiagram /></article>
      </section>
      <p className="hub-footnote">Clareza para decidir. Estratégia para evoluir.</p>
    </main>
    <footer className="hub-footer"><div className="hub-wrap"><span>{siteConfig.BRAND_NAME}</span><span>© {new Date().getFullYear()} · Todos os direitos reservados</span></div></footer>
  </div>;
}
