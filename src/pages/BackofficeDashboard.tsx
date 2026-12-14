import { useMemo, useState } from 'react';
import {
  ArrowDownRight, ArrowUpRight, BarChart3, CalendarDays, ChevronDown, ChevronRight,
  CircleDollarSign, Download, Ellipsis, FileText, Layers3,
  ReceiptText, Search, TrendingUp, WalletCards, X
} from 'lucide-react';

type RevenueKind = 'Assinaturas mensais' | 'Assinaturas trimestrais' | 'Assinaturas anuais' | 'Vendas avulsas' | 'Add-ons';
type Expense = { name: string; value: number; change: number; color: string; entries: number };

const revenue: Array<{ name: RevenueKind; value: number; share: number; change: number; receivable: number; converted: number }> = [
  { name: 'Assinaturas mensais', value: 72400, share: 46, change: 8.4, receivable: 11600, converted: 94.2 },
  { name: 'Assinaturas trimestrais', value: 38200, share: 24, change: 3.1, receivable: 8400, converted: 92.6 },
  { name: 'Assinaturas anuais', value: 26340, share: 17, change: 12.8, receivable: 5200, converted: 96.1 },
  { name: 'Vendas avulsas', value: 13900, share: 9, change: -2.5, receivable: 3130, converted: 78.4 },
  { name: 'Add-ons', value: 7400, share: 4, change: 5.2, receivable: 1950, converted: 81.7 }
];

const expenses: Expense[] = [
  { name: 'Consultoria de TI', value: 6800, change: 4.2, color: '#8f754f', entries: 2 },
  { name: 'Comissões comerciais', value: 5400, change: -2.1, color: '#d28b61', entries: 14 },
  { name: 'Desenvolvimento e manutenção', value: 5400, change: 10, color: '#5f907f', entries: 4 },
  { name: 'Software e licenças', value: 4200, change: 0, color: '#4c7b9e', entries: 8 },
  { name: 'Parceiros e afiliados', value: 3800, change: 6.7, color: '#8b7f9d', entries: 6 },
  { name: 'Infraestrutura cloud', value: 2600, change: -3.4, color: '#78937c', entries: 3 }
];

const timeline = [
  { label: '06 set', income: 23200, expense: 4200 },
  { label: '13 set', income: 28600, expense: 5100 },
  { label: '20 set', income: 31400, expense: 4600 },
  { label: '27 set', income: 41800, expense: 5500 },
  { label: 'Hoje', income: 33240, expense: 3700 }
];

const money = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

function Delta({ value }: { value: number }) {
  const positive = value >= 0;
  return <span className={positive ? 'ops-delta positive' : 'ops-delta negative'}>{positive ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}{Math.abs(value).toFixed(1).replace('.', ',')}% <small>vs. período anterior</small></span>;
}

export function BackofficeDashboard() {
  const [period, setPeriod] = useState('Este mês');
  const [granularity, setGranularity] = useState('Semanal');
  const [activeView, setActiveView] = useState<'visao' | 'receita' | 'despesas'>('visao');
  const [drawer, setDrawer] = useState<string | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [exported, setExported] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const totalRevenue = revenue.reduce((sum, item) => sum + item.value, 0);
  const totalExpense = expenses.reduce((sum, item) => sum + item.value, 0);
  const result = totalRevenue - totalExpense;
  const maxExpense = Math.max(...expenses.map(item => item.value));
  const maxTimeline = Math.max(...timeline.map(item => Math.max(item.income, item.expense)));
  const selectedRevenue = useMemo(() => revenue.find(item => item.name === drawer), [drawer]);
  const selectedExpense = useMemo(() => expenses.find(item => item.name === drawer), [drawer]);

  const exportReport = () => {
    setExported(true);
    window.setTimeout(() => setExported(false), 2500);
  };

  return <div className="ops-shell">
    <aside className="ops-sidebar">
      <div className="ops-brand"><span className="ops-brand-mark">p</span><strong>puríssima</strong><em>operação</em></div>
      <div className="ops-workspace"><span>AMBIENTE</span><strong>Produção</strong><i></i></div>
      <nav className="ops-nav" aria-label="Navegação operacional">
        <button className="active"><Layers3 size={18} />Visão financeira</button>
        <button><ReceiptText size={18} />Cobranças <b>8</b></button>
        <button><WalletCards size={18} />Assinaturas</button>
        <button><CircleDollarSign size={18} />Despesas</button>
        <button><TrendingUp size={18} />Relatórios</button>
      </nav>
      <div className="ops-sidebar-footer"><span>OPERAÇÕES</span><button><FileText size={17} />Central de ajuda</button><div className="ops-user"><span>GM</span><div><strong>Giovana Martins</strong><small>Administradora</small></div><ChevronDown size={15} /></div></div>
    </aside>

    <main className="ops-main">
      <header className="ops-topbar">
        <div className="ops-breadcrumb"><span>Financeiro</span><ChevronRight size={14} /><strong>Visão geral</strong></div>
        <div className="ops-top-actions">
          <button className="ops-icon-btn" onClick={() => setSearchOpen(!searchOpen)} aria-label="Pesquisar"><Search size={18} /></button>
          <button className="ops-avatar">GM</button>
        </div>
        {searchOpen && <div className="ops-search-panel"><Search size={16}/><input autoFocus placeholder="Buscar cobrança, assinatura ou lançamento" /><kbd>Esc</kbd></div>}
      </header>

      <div className="ops-content">
        <section className="ops-page-head">
          <div><p className="ops-eyebrow">FINANCEIRO</p><h1>Visão financeira</h1><p>Acompanhe resultado, composição de receita e despesas em um só lugar.</p></div>
          <div className="ops-actions">
            <label className="ops-select"><CalendarDays size={16}/><select value={period} onChange={event => setPeriod(event.target.value)}><option>Este mês</option><option>Últimos 30 dias</option><option>Trimestre atual</option><option>Este ano</option></select><ChevronDown size={15}/></label>
            <button className="ops-export" onClick={exportReport}><Download size={16}/>Exportar</button>
          </div>
        </section>

        <section className="ops-kpis" aria-label="Resumo financeiro">
          <article className="ops-kpi"><div className="ops-kpi-icon income"><TrendingUp size={18}/></div><span>Faturamento realizado</span><strong>{money(totalRevenue)}</strong><Delta value={8.4}/><small>{period}</small></article>
          <article className="ops-kpi"><div className="ops-kpi-icon expense"><ReceiptText size={18}/></div><span>Despesas realizadas</span><strong>{money(totalExpense)}</strong><Delta value={-1.6}/><small>18 lançamentos no período</small></article>
          <article className="ops-kpi emphasis"><div className="ops-kpi-icon result"><CircleDollarSign size={18}/></div><span>Resultado líquido</span><strong>{money(result)}</strong><Delta value={11.2}/><small>Margem líquida de 56,8%</small></article>
          <article className="ops-kpi"><div className="ops-kpi-icon projection"><BarChart3 size={18}/></div><span>Projeção de fechamento</span><strong>{money(245900)}</strong><Delta value={6.8}/><small>64% da meta de R$ 384 mil</small><div className="ops-progress"><i style={{ width: '64%' }}></i></div></article>
        </section>

        <section className="ops-tabs" aria-label="Visões financeiras">
          <button className={activeView === 'visao' ? 'active' : ''} onClick={() => setActiveView('visao')}>Visão geral</button>
          <button className={activeView === 'receita' ? 'active' : ''} onClick={() => setActiveView('receita')}>Receita</button>
          <button className={activeView === 'despesas' ? 'active' : ''} onClick={() => setActiveView('despesas')}>Despesas</button>
          <span></span>
          <label>Visualização<select value={granularity} onChange={event => setGranularity(event.target.value)}><option>Semanal</option><option>Diária</option><option>Mensal</option></select></label>
        </section>

        {activeView !== 'despesas' && <section className="ops-chart-card">
          <div className="ops-card-heading"><div><h2>Evolução financeira</h2><p>Receita, despesa e resultado por período.</p></div><button className="ops-more" aria-label="Mais opções"><Ellipsis size={20}/></button></div>
          <div className="ops-chart-legend"><span><i className="income"></i>Receita</span><span><i className="expense"></i>Despesas</span><span><i className="result"></i>Resultado</span><small>{granularity}</small></div>
          <div className="ops-timeline-chart">
            <div className="ops-y-axis"><span>R$ 45 mil</span><span>R$ 30 mil</span><span>R$ 15 mil</span><span>R$ 0</span></div>
            <div className="ops-chart-grid">{timeline.map(point => <button className="ops-chart-point" key={point.label} onClick={() => setDrawer('Resumo de ' + point.label)}><div className="ops-bars"><i className="income" style={{height: ((point.income / maxTimeline) * 158) + 'px'}}></i><i className="expense" style={{height: ((point.expense / maxTimeline) * 158) + 'px'}}></i></div><b style={{ bottom: ((point.income - point.expense) / maxTimeline) * 158 + 30 + 'px' }}></b><span>{point.label}</span></button>)}</div>
          </div>
        </section>}

        {activeView !== 'despesas' && <section className="ops-split-grid">
          <article className="ops-card ops-revenue-card"><div className="ops-card-heading"><div><h2>Composição da receita</h2><p>De onde vem o faturamento realizado.</p></div><button onClick={() => setDrawer('Receita por tipo')}>Ver detalhes <ChevronRight size={15}/></button></div>
            <div className="ops-revenue-visual"><div className="ops-donut" style={{ background: 'conic-gradient(#173d35 0 46%, #4d8070 46% 70%, #d28b61 70% 87%, #d9b76d 87% 96%, #9c9aa6 96% 100%)' }}><div><strong>R$ 158 mil</strong><span>faturado</span></div></div><div className="ops-revenue-list">{revenue.map(item => <button key={item.name} onClick={() => setDrawer(item.name)}><i></i><span>{item.name}</span><strong>{item.share}%</strong><ChevronRight size={14}/></button>)}</div></div>
          </article>
          <article className="ops-card ops-receivable-card"><div className="ops-card-heading"><div><h2>Recebimentos</h2><p>O que já entrou e o que ainda está em aberto.</p></div><button className="ops-more"><Ellipsis size={20}/></button></div><div className="ops-receivable-total"><span>Recebido no período</span><strong>R$ 140.823</strong><small>89,0% do faturamento</small></div><div className="ops-receivable-metrics"><div><span>A receber</span><strong>R$ 30.280</strong><small>19 cobranças</small></div><div><span>Não convertido</span><strong>R$ 5.640</strong><small>8 cobranças</small></div></div><button className="ops-link-button" onClick={() => setDrawer('Cobranças pendentes')}>Acompanhar cobranças <ChevronRight size={15}/></button></article>
        </section>}

        {activeView !== 'receita' && <section className="ops-card ops-expenses-card"><div className="ops-card-heading"><div><h2>Maiores despesas</h2><p>Ranking das categorias com maior impacto no período.</p></div><button onClick={() => setDetailsOpen(!detailsOpen)}>{detailsOpen ? 'Ocultar detalhes' : 'Detalhar categorias'} <ChevronDown size={15} className={detailsOpen ? 'upside' : ''}/></button></div><div className="ops-expenses-list">{expenses.slice(0, detailsOpen ? expenses.length : 5).map((item, index) => <button className="ops-expense-row" onClick={() => setDrawer(item.name)} key={item.name}><span className="ops-rank">0{index + 1}</span><div className="ops-expense-name"><strong>{item.name}</strong><small>{item.entries} lançamentos</small></div><div className="ops-bar-track"><i style={{width: (item.value / maxExpense) * 100 + '%', background: item.color}}></i></div><strong className="ops-expense-value">{money(item.value)}</strong><Delta value={item.change}/><ChevronRight size={16}/></button>)}</div>{!detailsOpen && <button className="ops-show-all" onClick={() => setDetailsOpen(true)}>Ver todas as {expenses.length} categorias <ChevronRight size={16}/></button>}</section>}

        <p className="ops-disclaimer">Dados demonstrativos para validação da experiência. Nenhuma informação financeira real é exibida neste protótipo.</p>
      </div>
    </main>

    {drawer && <div className="ops-drawer-backdrop" onMouseDown={() => setDrawer(null)}><aside className="ops-drawer" onMouseDown={event => event.stopPropagation()}><div className="ops-drawer-head"><div><p className="ops-eyebrow">DETALHAMENTO</p><h2>{drawer}</h2></div><button onClick={() => setDrawer(null)} aria-label="Fechar detalhes"><X size={19}/></button></div>
      {selectedRevenue ? <><div className="ops-drawer-total"><span>Faturado no período</span><strong>{money(selectedRevenue.value)}</strong><Delta value={selectedRevenue.change}/></div><div className="ops-drawer-grid"><div><span>Participação na receita</span><strong>{selectedRevenue.share}%</strong></div><div><span>Recebível</span><strong>{money(selectedRevenue.receivable)}</strong></div><div><span>Conversão</span><strong>{selectedRevenue.converted.toFixed(1).replace('.', ',')}%</strong></div><div><span>Cobranças ativas</span><strong>124</strong></div></div><h3>Leitura rápida</h3><p className="ops-drawer-copy">Esta modalidade representa {selectedRevenue.share}% do faturamento e está {selectedRevenue.change >= 0 ? 'acima' : 'abaixo'} do período anterior. Abra a lista de cobranças para investigar cada ocorrência.</p><button className="ops-drawer-action">Ver cobranças desta modalidade <ChevronRight size={16}/></button></> : selectedExpense ? <><div className="ops-drawer-total"><span>Despesa no período</span><strong>{money(selectedExpense.value)}</strong><Delta value={selectedExpense.change}/></div><div className="ops-drawer-grid"><div><span>Participação nas despesas</span><strong>{((selectedExpense.value / totalExpense) * 100).toFixed(1).replace('.', ',')}%</strong></div><div><span>Lançamentos</span><strong>{selectedExpense.entries}</strong></div><div><span>Centro de custo</span><strong>Operação</strong></div><div><span>Status</span><strong>Conciliado</strong></div></div><h3>Próximo passo</h3><p className="ops-drawer-copy">Compare os lançamentos desta categoria e acompanhe a variação antes de aprovar o próximo ciclo.</p><button className="ops-drawer-action">Ver lançamentos <ChevronRight size={16}/></button></> : <><div className="ops-drawer-total"><span>Resultado do recorte</span><strong>{money(result)}</strong><Delta value={11.2}/></div><p className="ops-drawer-copy">Este painel demonstra o detalhamento contextual que pode ser aberto sem abandonar a visão geral.</p><button className="ops-drawer-action">Abrir relatório completo <ChevronRight size={16}/></button></>}
    </aside></div>}
    {exported && <div className="ops-toast"><Download size={17}/><div><strong>Exportação preparada</strong><span>O relatório financeiro foi gerado para download.</span></div></div>}
  </div>;
}
