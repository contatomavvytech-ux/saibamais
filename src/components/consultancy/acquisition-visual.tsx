import { Target, Megaphone, Users, TrendingUp, ChartNoAxesCombined, Crosshair, Lightbulb, RefreshCw, Sparkles } from 'lucide-react';

const stages = [
  { icon: Target, label: 'Estratégia' },
  { icon: Megaphone, label: 'Campanhas' },
  { icon: Users, label: 'Oportunidades' },
  { icon: TrendingUp, label: 'Conversão' },
];

export function AcquisitionVisual() {
  return <div className="eco" role="img" aria-label="Representação conceitual de um ecossistema de aquisição: estratégia, campanhas em Google Ads e Meta Ads, análise de dados e otimização conectadas. Não representa resultados comerciais.">
    <div className="eco-glow eco-glow-a" /><div className="eco-glow eco-glow-b" />
    <div className="eco-grid" />
    <svg className="eco-lines" viewBox="0 0 560 540" preserveAspectRatio="none" aria-hidden="true">
      <path d="M95 92 C150 120 170 150 210 182" /><path d="M470 120 C470 170 450 180 420 196" />
      <path d="M92 440 C140 420 170 400 200 372" /><path d="M478 430 C450 410 430 390 400 372" />
    </svg>
    <div className="eco-dashboard">
      <div className="eco-dash-top"><span className="eco-dots"><i /><i /><i /></span><span>Processo de aquisição</span><span className="eco-live"><i /> ativo</span></div>
      <div className="eco-stages">{stages.map(({ icon: Icon, label }, i) => <div className="eco-stage" key={label} style={{ ['--i' as string]: i }}><span><Icon /></span><small>{label}</small></div>)}</div>
      <div className="eco-panels">
        <div className="eco-panel"><small>Campanhas</small><div className="eco-bars">{[40, 62, 50, 78, 66, 88, 74].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div></div>
        <div className="eco-panel"><small>Conversões</small><svg viewBox="0 0 120 50" className="eco-spark" aria-hidden="true"><path className="eco-area" d="M0 44 L18 38 L36 40 L54 28 L72 30 L90 18 L120 10 L120 50 L0 50Z" /><path d="M0 44 L18 38 L36 40 L54 28 L72 30 L90 18 L120 10" /></svg></div>
      </div>
      <div className="eco-channels"><span><i className="ch-google" />Google Ads</span><span><i className="ch-analytics" />Analytics</span><span><i className="ch-meta" />Meta Ads</span></div>
    </div>
    <div className="eco-card eco-c1"><span className="eco-ic"><Lightbulb /></span><div><small>Ponto de partida</small><strong>Estratégia</strong></div></div>
    <div className="eco-card eco-c2"><span className="eco-ic"><Crosshair /></span><div><small>Além dos cliques</small><strong>Oportunidades</strong></div></div>
    <div className="eco-card eco-c3"><span className="eco-ic"><ChartNoAxesCombined /></span><div><small>Análise contínua</small><strong>Dados que orientam</strong></div></div>
    <div className="eco-card eco-c4"><span className="eco-ic eco-ic-green"><RefreshCw /></span><div><small>Evolução</small><strong>Otimização</strong></div></div>
    <span className="eco-caption"><Sparkles /> Representação conceitual do processo de aquisição</span>
  </div>;
}
export function HeroPillars() {
  return <div className="hero-pillars"><span><Target /> Estratégia</span><span><Megaphone /> Tráfego pago</span><span><Crosshair /> Conversão</span><span><ChartNoAxesCombined /> Análise de dados</span></div>;
}
