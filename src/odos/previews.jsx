// Product previews for each module page: fictitious data, taken from the demo screens on odos.tec.br.
import { useState } from 'react';

const Win = ({ title, meta, children }) => (
  <figure className="od-win" style={{ margin: 0 }} aria-label={`${title}: tela de exemplo com dados fictícios`}>
    <div className="od-win-bar"><b>{title}</b><span>{meta}</span></div>
    <div className="od-win-body">{children}</div>
  </figure>
);

function Financeiro() {
  const bars = [['Jun', 62, 48], ['Jul', 58, 52], ['Ago', 70, 55], ['Set', 66, 50], ['Out', 74, 58], ['Nov', 86, 64]];
  const split = [['Fornecedores', 38], ['Pessoal', 27], ['Impostos', 14], ['Aluguel e contas', 12], ['Outros', 9]];
  return (
    <Win title="Painel · Novembro" meta="empresa fictícia">
      <div className="od-kpis">
        <div className="od-kpi"><small>Lucro do mês</small><b>R$ 24.400</b><em>▲ 22% vs. outubro</em></div>
        <div className="od-kpi"><small>Entrou</small><b>R$ 92.150</b></div>
        <div className="od-kpi"><small>Saiu</small><b>R$ 67.750</b></div>
      </div>
      <div className="od-split">
        <div className="od-panel">
          <div className="od-panel-h">Receitas × despesas <span>6 meses</span></div>
          <div className="od-bars">
            {bars.map(([m, a, b]) => <div key={m}><i style={{ '--a': `${a}%`, '--b': `${b}%` }} />{m}</div>)}
          </div>
        </div>
        <div className="od-panel">
          <div className="od-panel-h">Para onde foi <span>R$ 67 mil</span></div>
          <ul className="od-list">
            {split.map(([k, v]) => <li key={k}><span>{k}</span><b>{v}%</b></li>)}
          </ul>
        </div>
      </div>
      <p className="od-hint"><b>IA</b>Fornecedores subiram 6%. Renegociar o frete? · Extrato conciliado: 100%</p>
    </Win>
  );
}

function Pessoas() {
  const rows = [['Ana Beatriz Souza', 'Exame periódico', 'Vence em 12 dias'], ['Carlos Eduardo Lima', 'Documentos da admissão', 'Enviou 4 de 5'], ['Marina Duarte', 'Férias', 'Programada'], ['Rafael Mendes', 'Contracheque', 'Assinado']];
  return (
    <Win title="Painel do RH" meta="dados fictícios">
      <div className="od-kpis">
        <div className="od-kpi"><small>Colaboradores</small><b>48</b></div>
        <div className="od-kpi"><small>A assinar</small><b>12</b></div>
        <div className="od-kpi"><small>Em admissão</small><b>3</b></div>
      </div>
      <div className="od-panel">
        <table className="od-table">
          <thead><tr><th>Colaborador</th><th>Pendência</th><th>Situação</th></tr></thead>
          <tbody>{rows.map((r) => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody>
        </table>
      </div>
      <div className="od-panel">
        <div className="od-panel-h">Contracheque de outubro <span>36 de 48 assinaram</span></div>
        <div className="od-meter"><i style={{ '--v': '75%' }} /></div>
      </div>
    </Win>
  );
}

function Varejo() {
  const hours = [['8h', 22, 0], ['9h', 38, 0], ['10h', 55, 0], ['11h', 72, 0], ['12h', 92, 0], ['13h', 64, 0], ['14h', 58, 0], ['15h', 80, 0]];
  return (
    <Win title="Hoje na loja" meta="até as 15h · exemplo">
      <div className="od-kpis">
        <div className="od-kpi"><small>Vendas</small><b>R$ 6.310</b></div>
        <div className="od-kpi"><small>Margem do dia</small><b>31%</b></div>
        <div className="od-kpi"><small>Equipe na loja</small><b>5 de 6</b></div>
      </div>
      <div className="od-panel">
        <div className="od-panel-h">Vendas por hora <span>hoje</span></div>
        <div className="od-bars">{hours.map(([h, a]) => <div key={h}><i style={{ '--a': `${a}%`, '--b': '0%' }} />{h}</div>)}</div>
      </div>
      <div className="od-panel">
        <div className="od-panel-h">Diagnóstico do dia <span>Odos IA</span></div>
        <ul className="od-list">
          <li><span>Arroz 5 kg acaba em 2 dias</span><b className="is-warn">repor</b></li>
          <li><span>Nota de compra lida: 38 itens</span><b className="is-ok">no estoque</b></li>
          <li><span>Boleto fotografado, vence sexta</span><b>R$ 1.240,00</b></li>
        </ul>
      </div>
    </Win>
  );
}

function Merchandising() {
  const ps = [['Rafael · rota Centro', '4 de 7', 57, 'Em loja agora. Check-in com rosto e GPS conferidos.'], ['Bianca · rota Norte', '5 de 6', 83, 'Em deslocamento para a próxima loja.'], ['João · rota Sul', '3 de 7', 43, 'Alerta: check-in feito a 400 m da loja.', true]];
  return (
    <Win title="Torre de controle" meta="ao vivo · exemplo">
      <div className="od-promoters">
        {ps.map(([n, v, p, s, w]) => (
          <div key={n} className={`od-promoter${w ? ' is-warn' : ''}`}>
            <div className="od-panel-h" style={{ fontSize: 13 }}><b>{n}</b></div>
            <div className="od-panel-h"><span>Lojas</span><b className="od-num">{v}</b></div>
            <div className="od-meter"><i style={{ '--v': `${p}%` }} /></div>
            <p>{s}</p>
          </div>
        ))}
      </div>
      <div className="od-panel">
        <div className="od-panel-h">Módulo Argos · gôndola de café <span>leitura da foto</span></div>
        <ul className="od-list">
          <li><span>Frentes na gôndola</span><b>37</b></li>
          <li><span>Share da Marca Modelo</span><b>43,2%</b></li>
          <li><span>Tradicional 500 g fora da faixa de preço</span><b className="is-warn">R$ 21,90</b></li>
        </ul>
      </div>
    </Win>
  );
}

function Rastreamento() {
  return (
    <Win title="Mapa ao vivo" meta="demonstração">
      <div className="od-map">
        <svg viewBox="0 0 600 210" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g stroke="#232328" strokeWidth="14" fill="none" strokeLinecap="round">
            <path d="M-10 150 C120 140 180 60 300 70 S480 150 620 120" />
            <path d="M150 -10 L190 230" /><path d="M420 -10 L380 230" /><path d="M-10 40 L620 30" />
          </g>
          <path d="M60 148 C140 140 190 70 300 72 S420 120 470 132" stroke="#FFC400" strokeWidth="3" fill="none" strokeDasharray="2 7" strokeLinecap="round" />
          <circle cx="470" cy="132" r="18" fill="#FFC400" opacity=".18" /><circle cx="470" cy="132" r="7" fill="#FFC400" />
          <circle cx="210" cy="40" r="5" fill="#8C8A83" /><circle cx="400" cy="200" r="5" fill="#8C8A83" />
        </svg>
        <div className="od-map-card"><b>47 km/h</b><span>Av. Brasil · em movimento, posição atualizada agora</span></div>
      </div>
      <div className="od-panel">
        <div className="od-panel-h">Alertas de hoje <span>frota de exemplo</span></div>
        <ul className="od-list">
          <li><span>XYZ9K87 saiu da cerca virtual</span><b className="is-bad">14:12</b></li>
          <li><span>DEF4G56 acima de 110 km/h</span><b className="is-warn">11:37</b></li>
          <li><span>ABC1D23 em movimento, 62 km/h</span><b className="is-ok">agora</b></li>
        </ul>
      </div>
    </Win>
  );
}

function Tms() {
  return (
    <Win title="Documento lido pela IA" meta="recibo fictício">
      <div className="od-split" style={{ alignItems: 'center' }}>
        <div className="od-doc" aria-hidden="true">
          <b>AUTO CENTER SILVA LTDA</b>CNPJ 11.222.333/0001-44<hr />RECIBO Nº 4455 · 20/11<br />Veículo: <mark>ABC-1D23</mark><br />Kit embreagem + mão de obra<hr /><b>TOTAL <mark>R$ 850,50</mark></b>Venc. 05/12 · Pix 5% à vista
        </div>
        <div className="od-panel">
          <ul className="od-list">
            <li><span>Veículo</span><b>ABC1D23 · Nº 01</b></li>
            <li><span>Fornecedor</span><b>Auto Center Silva</b></li>
            <li><span>Serviço</span><b>Embreagem</b></li>
            <li><span>Valor</span><b>R$ 850,50</b></li>
            <li><span>Destino</span><b className="is-warn">à vista, a pagar</b></li>
          </ul>
        </div>
      </div>
      <p className="od-hint"><b>IA</b>Placa reconhecida e lançada no veículo certo. Só conferir e salvar.</p>
    </Win>
  );
}

export const PREVIEWS = {
  'gerenciador-financeiro': Financeiro, 'gestao-pessoas': Pessoas, 'gestao-varejo': Varejo,
  merchandising: Merchandising, 'rastreamento-veicular': Rastreamento, tms: Tms,
};

// TMS: result of one truck in the month, same math as the official simulator.
const FIELDS = [
  ['fat', 'Faturamento (fretes) R$', 42000], ['km', 'Km rodados no mês', 9000], ['cons', 'Consumo (km/l)', 3.2], ['diesel', 'Diesel R$/litro', 6.2],
  ['manut', 'Manutenção R$/mês', 3500], ['pneus', 'Pneus R$/mês', 1200], ['mot', 'Motorista + encargos R$', 6100], ['fixos', 'Seguro, IPVA, parcela R$', 4800],
  ['outras', 'Pedágio e outras R$', 1500], ['imp', 'Impostos sobre frete %', 6],
];
const brl = (v, d = 2) => v.toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });

export function TruckSimulator() {
  const [v, setV] = useState(Object.fromEntries(FIELDS.map(([k, , d]) => [k, d])));
  const n = (k) => (Number.isFinite(+v[k]) ? +v[k] : 0);
  const comb = n('cons') > 0 ? (n('km') / n('cons')) * n('diesel') : 0;
  const imp = n('fat') * n('imp') / 100;
  const costs = [['Combustível', comb], ['Manutenção', n('manut')], ['Pneus', n('pneus')], ['Motorista', n('mot')], ['Fixos', n('fixos')], ['Impostos', imp], ['Outras', n('outras')]];
  const custo = costs.reduce((s, [, c]) => s + c, 0);
  const res = n('fat') - custo;
  const base = Math.max(n('fat'), custo, 1);
  const pct = (x) => `${Math.min(100, Math.abs(x) / base * 100)}%`;
  return (
    <div className="od-sim">
      <form className="od-sim-form" onSubmit={(e) => e.preventDefault()} aria-label="Valores do caminhão">
        {FIELDS.map(([k, label]) => (
          <label key={k} className="od-field">
            <span>{label}</span>
            <input type="number" inputMode="decimal" step="any" min="0" value={v[k]} onChange={(e) => setV({ ...v, [k]: e.target.value })} />
          </label>
        ))}
      </form>
      <div className="od-sim-out" aria-live="polite">
        <div className="od-kpis">
          <div className="od-kpi"><small>Resultado no mês</small><b className={res < 0 ? 'is-bad' : 'is-ok'}>R$ {brl(res)}</b></div>
          <div className="od-kpi"><small>Margem</small><b>{n('fat') ? brl(res / n('fat') * 100, 1) : '0,0'}%</b></div>
          <div className="od-kpi"><small>Custo por km</small><b>R$ {n('km') ? brl(custo / n('km')) : '0,00'}</b></div>
          <div className="od-kpi"><small>Receita por km</small><b>R$ {n('km') ? brl(n('fat') / n('km')) : '0,00'}</b></div>
        </div>
        <div className="od-panel">
          <div className="od-panel-h">DRE do caminhão <span>valores de exemplo</span></div>
          <div className="od-dre">
            <div className="is-fat"><span>Faturamento</span><div className="od-meter"><i style={{ width: pct(n('fat')) }} /></div><b>{brl(n('fat'), 0)}</b></div>
            {costs.map(([k, c]) => <div key={k}><span>{k}</span><div className="od-meter"><i style={{ width: pct(c) }} /></div><b>{brl(c, 0)}</b></div>)}
            <div className={res < 0 ? 'is-neg' : 'is-res'}><span>Resultado</span><div className="od-meter"><i style={{ width: pct(res) }} /></div><b>{brl(res, 0)}</b></div>
          </div>
        </div>
      </div>
    </div>
  );
}
