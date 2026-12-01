// Single source of truth for page copy and demo data. All demo data is fictitious.

export const WHATSAPP = {
  label: '(24) 99291-1174',
  href: 'https://wa.me/5524992911174?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20LP%20Gest%C3%A3o.',
  projectHref: 'https://wa.me/5524992911174?text=Ol%C3%A1!%20Quero%20falar%20sobre%20um%20projeto%20personalizado.',
};
// Nav "Fale conosco" -> WHATSAPP.href. Hero primary and close primary -> #sistemas. "Sob medida" CTA -> WHATSAPP.projectHref.
// "Abrir demonstração" and "Testar o app" (only when system.app) -> system.href.

export const NAV = [
  { label: 'IA', href: '#ia' },
  { label: 'Sistemas', href: '#sistemas' },
  { label: 'Sob medida', href: '#sob-medida' },
  { label: 'Dúvidas', href: '#duvidas' },
];

export const HERO = {
  title: ['Pare de tocar', 'a empresa', 'no escuro'],
  lead: 'Sistemas de gestão para loja, transportadora, distribuidora e equipe de rua. O lucro do mês, a venda do dia, o custo de cada caminhão: o número na tela, na hora em que você pergunta. E sem digitação: você fotografa a nota e a IA lança.',
  primary: 'Ver o sistema funcionando',
  secondary: 'Falar no WhatsApp',
  note: 'Demonstração aberta: sem cadastro e sem vendedor te ligando.',
};

// Live toasts floating over the hero demo.
export const TOASTS = [
  { system: 'pin', title: 'XYZ9K87 saiu da cerca virtual', meta: 'PIN, agora' },
  { system: 'squadra', title: 'João P. bateu ponto', meta: 'Squadra, 08:41, rosto conferido' },
  { system: 'merks', title: 'Nota de compra lida', meta: 'Merks, 38 itens no estoque' },
];

// The six systems. `color` is each system's identity hue in the original design.
export const SYSTEMS = [
  {
    id: 'artha', name: 'Artha', area: 'Financeiro', color: '#5EE0A0',
    href: 'https://www.artha.tec.br/', dom: 'artha.tec.br', app: true,
    question: 'Deu lucro este mês ou só girou dinheiro?',
    pain: 'O extrato do banco diz uma coisa. A planilha diz outra.',
    stat: 'Lucro de março: R$ 18.420',
    features: [
      'Importe o extrato do banco e veja o DRE do mês pronto',
      'Saiba hoje se vai faltar caixa nos próximos 30 dias',
      'Empresa e contas pessoais no mesmo acesso, sem misturar',
    ],
  },
  {
    id: 'squadra', name: 'Squadra', area: 'Pessoas e ponto', color: '#FF8FB1',
    href: 'https://squadra.tec.br/', dom: 'squadra.tec.br', app: true,
    question: 'Quem ainda não assinou o contracheque?',
    pain: 'Contracheque impresso, admissão por WhatsApp, ponto no papel.',
    stat: '46 de 48 bateram ponto',
    features: [
      'Admissão por um link: o candidato manda tudo pelo celular',
      'Ponto pelo celular, com o rosto conferido e banco de horas',
      'Contracheque assinado no celular, e você vê quem falta assinar',
    ],
  },
  {
    id: 'merks', name: 'Merks', area: 'Loja', color: '#F5B93A',
    href: 'https://site-merks.web.app/', dom: 'merks.tec.br', app: true,
    question: 'Quanto a loja vendeu hoje, e com que margem?',
    pain: 'A nota de compra chega e alguém passa a tarde digitando.',
    stat: 'R$ 6.310 vendidos hoje',
    features: [
      'A nota de compra vira estoque e conta a pagar, sem digitar',
      'Vendas e margem do dia, hora a hora, no seu celular',
      'Câmeras da loja ao vivo, ao lado das vendas',
    ],
  },
  {
    id: 'odos', name: 'Odos', area: 'Frota', color: '#FF9A4D',
    href: 'https://site-odos.web.app/', dom: 'odos.tec.br', app: false,
    question: 'Qual caminhão está dando prejuízo?',
    pain: 'O caminhão rodou o mês inteiro. Deu lucro ou prejuízo?',
    stat: '1 caminhão no prejuízo',
    features: [
      'Lucro ou prejuízo de cada veículo, com custo por km',
      'Tudo o que vai vencer numa lista só: CNH, tacógrafo, óleo, pneus',
      'Mude um valor no simulador e veja o resultado do mês',
    ],
  },
  {
    id: 'pin', name: 'PIN', area: 'Rastreamento', color: '#6FB8FF',
    href: 'https://pin.tec.br/', dom: 'pin.tec.br', app: true,
    question: 'Onde está cada veículo agora?',
    pain: 'O veículo saiu e ninguém sabe onde ele está.',
    stat: '14 veículos no mapa',
    features: [
      'Veja no mapa onde está, a que velocidade e por onde passou',
      'Alerta no celular se correr demais ou sair da área que você marcou',
      'A partir de R$ 60 por mês por veículo, rastreador à parte',
    ],
  },
  {
    id: 'promotor', name: 'promotor.tec', area: 'Equipe de rua', color: '#B79CFF',
    href: 'https://promotor.tec.br/', dom: 'promotor.tec.br', app: true,
    question: 'O promotor passou mesmo na loja?',
    pain: 'O promotor diz que passou na loja. Dá para conferir?',
    stat: '23 de 41 lojas visitadas',
    features: [
      'Check-in com selfie e GPS: você sabe que ele esteve lá',
      'Foto da gôndola antes e depois, com horário',
      'Preço, validade e ruptura de cada loja, em PDF para a diretoria',
    ],
  },
];

// Demo screen data shown when a question is picked (fictitious company).
export const DEMOS = {
  artha: {
    dre: { title: 'DRE de março', basis: 'por competência', receita: 'R$ 96.300', despesas: 'R$ 77.880', lucro: 'R$ 18.420' },
    bars: [ { m: 'out', v: 0.62 }, { m: 'nov', v: 0.54 }, { m: 'dez', v: 0.78 }, { m: 'jan', v: 0.70 }, { m: 'fev', v: 0.86 }, { m: 'mar', v: 0.92 } ],
    extrato: { title: 'Extrato importado', count: '212 conciliados', rows: [
      { label: 'PIX recebido', tag: 'Vendas', value: '+ 2.350,00', in: true },
      { label: 'Conta de energia', tag: 'sugerido pela IA', ai: true, value: '− 1.284,10' },
      { label: 'Posto de combustível', tag: 'sugerido pela IA', ai: true, value: '− 420,00' },
      { label: 'Folha de pagamento', tag: 'Salários', value: '− 18.900,00' },
    ] },
  },
  squadra: {
    pend: { title: 'Pendências do RH', count: '48 colaboradores', items: [
      { label: 'Contracheque de março assinado', value: '36 de 48', ratio: 36 / 48, note: '12 colaboradores ainda não assinaram pelo celular' },
      { label: 'Admissão de Carla M.', value: '4 de 5', ratio: 4 / 5, note: 'Falta o comprovante de residência' },
      { label: 'Ponto batido hoje', value: '46 de 48', ratio: 46 / 48 },
    ] },
    ponto: { title: 'Ponto de hoje', tag: 'reconhecimento facial', rows: [
      { name: 'Rafael S.', status: 'Entrada, rosto conferido', time: '07:58' },
      { name: 'Bianca T.', status: 'Entrada, rosto conferido', time: '08:02' },
      { name: 'João P.', status: 'Fora da jornada, RH avisado', time: '08:41', warn: true },
      { name: 'Marina L.', status: 'Entrada, rosto conferido', time: '08:59' },
    ] },
  },
  merks: {
    vendas: { title: 'Vendas de hoje', until: 'até as 15h', total: 'R$ 6.310', margem: '31%', naLoja: '5 de 6' },
    hours: [ { h: '8h', v: 0.22 }, { h: '9h', v: 0.38 }, { h: '10h', v: 0.55 }, { h: '11h', v: 0.72 }, { h: '12h', v: 0.92 }, { h: '13h', v: 0.64 }, { h: '14h', v: 0.58 }, { h: '15h', v: 0.80 } ],
    feed: { title: 'Entrou sem digitar', rows: [
      { label: 'Nota de compra lida', meta: '38 itens no estoque', value: 'R$ 4.870,00' },
      { label: 'Boleto fotografado', meta: 'Vence na sexta', value: 'R$ 1.240,00' },
      { label: 'Extrato conciliado', meta: 'Sem pendências hoje', value: '' },
    ] },
    cams: { title: 'Câmeras da loja', meta: '3 ao vivo no app', status: 'online' },
  },
  odos: {
    table: { title: 'Resultado por veículo', period: 'março', cols: ['Veículo', 'Faturamento', 'Custo', 'Resultado', 'R$/km'], rows: [
      ['ABC1D23', '21.900', '17.520', '+ 4.380', '3,65'],
      ['DEF4G56', '18.400', '14.950', '+ 3.450', '3,40'],
      ['HIJ7K89', '16.750', '13.900', '+ 2.850', '3,52'],
      ['XYZ9K87', '12.300', '13.420', '− 1.120', '4,10'],
    ], lossRow: 3 },
    venc: { title: 'Vencimentos', rows: [
      { label: 'Tacógrafo', plate: 'ABC1D23', due: '9 dias', urgent: true },
      { label: 'CNH do motorista', plate: 'DEF4G56', due: '21 dias' },
      { label: 'Troca de óleo', plate: 'XYZ9K87', due: '600 km' },
      { label: 'Licenciamento', plate: 'HIJ7K89', due: '34 dias' },
    ] },
  },
  pin: {
    map: { title: 'Agora', meta: '14 veículos no mapa' },
    alerts: { title: 'Alertas de hoje', rows: [
      { plate: 'XYZ9K87', label: 'Saiu da cerca virtual', time: '14:12', level: 'alert' },
      { plate: 'DEF4G56', label: 'Acima de 110 km/h', time: '11:37', level: 'warn' },
      { plate: 'ABC1D23', label: 'Em movimento, 62 km/h', time: 'agora', level: 'ok' },
      { plate: 'HIJ7K89', label: 'Parado há 12 min', time: 'agora', level: 'idle' },
    ] },
  },
  promotor: {
    torre: { title: 'Torre de controle', meta: '6 promotores em rota', rows: [
      { name: 'Rafael, rota Centro', value: '4 de 7', ratio: 4 / 7, status: 'Em loja agora. Check-in com rosto e GPS conferidos' },
      { name: 'Bianca, rota Norte', value: '5 de 6', ratio: 5 / 6, status: 'Em deslocamento para a próxima loja' },
      { name: 'João, rota Sul', value: '3 de 7', ratio: 3 / 7, status: 'Alerta: check-in feito a 400 m da loja', warn: true },
    ] },
    pesquisa: { title: 'Última pesquisa', meta: 'rota Centro', rows: [
      { label: 'Validade', value: '3 produtos no vermelho', level: 'alerta' },
      { label: 'Ruptura', value: '2 itens em falta na gôndola', level: 'alerta' },
      { label: 'Preço de ponta', value: 'Menor, maior e média', level: 'ok' },
      { label: 'Fotos da gôndola', value: 'Antes e depois, com horário', level: '2' },
    ] },
  },
};

export const TIMELINE = {
  title: 'Um dia de operação',
  events: [
    { t: '07:58', s: 'squadra', text: 'Rafael bateu ponto, rosto conferido' },
    { t: '08:14', s: 'merks', text: 'Nota de compra lida: 38 itens no estoque' },
    { t: '08:41', s: 'artha', text: 'Extrato importado: 212 lançamentos conciliados' },
    { t: '09:05', s: 'promotor', text: 'Check-in na loja 1 de 7, GPS conferido' },
    { t: '10:22', s: 'odos', text: 'Abastecimento lançado no ABC1D23' },
    { t: '11:37', s: 'pin', text: 'DEF4G56 acima de 110 km/h' },
    { t: '12:10', s: 'merks', text: 'Boleto fotografado: vence na sexta' },
    { t: '13:02', s: 'promotor', text: 'Validade: 3 produtos no vermelho' },
    { t: '14:12', s: 'pin', text: 'XYZ9K87 saiu da cerca virtual' },
    { t: '15:00', s: 'merks', text: 'Vendas do dia: R$ 6.310' },
    { t: '16:20', s: 'squadra', text: 'Contracheque assinado: 36 de 48' },
    { t: '17:45', s: 'odos', text: 'Tacógrafo do ABC1D23 vence em 9 dias' },
  ],
};

export const IA = {
  title: ['Você fotografa.', 'A IA lança.'],
  lead: 'Uma nota de compra com 38 itens: quanto tempo alguém aí leva para digitar? Aqui é uma foto. A IA lê fornecedor, itens, valor e vencimento, e lança no estoque e nas contas a pagar. Você só confere.',
  footnote: { pre: 'Funciona igual com o ', parts: [
    { b: 'extrato do banco' }, { t: ' no Artha, com ' }, { b: 'notas, recibos e XML de frete' }, { t: ' no Odos e com os ' }, { b: 'documentos de admissão' }, { t: ' no Squadra. Documentos de exemplo, com dados fictícios.' },
  ] },
  docs: [
    {
      id: 'nota', tab: 'Nota de compra',
      paper: { kind: 'NOTA FISCAL DE COMPRA', number: 'Nº 000.482', issuerLabel: 'EMITENTE', issuer: 'Distribuidora Exemplo Ltda.',
        cols: ['QTD', 'DESCRIÇÃO', 'UNIT.', 'TOTAL'],
        lines: [ ['12', 'Arroz 5 kg, fardo', '150,00', '1.800,00'], ['14', 'Feijão 1 kg, fardo', '125,00', '1.750,00'], ['12', 'Óleo de soja, caixa', '110,00', '1.320,00'] ],
        due: '28/03', total: 'R$ 4.870,00' },
      result: { system: 'Merks', title: 'Lançado no Merks', badge: 'sem digitar', rows: [
        ['Arroz 5 kg, fardo', '+ 12 no estoque'], ['Feijão 1 kg, fardo', '+ 14 no estoque'], ['Óleo de soja, caixa', '+ 12 no estoque'],
        ['Conta a pagar', 'R$ 4.870,00'], ['Vencimento', '28/03'],
      ] },
    },
    {
      id: 'boleto', tab: 'Boleto',
      paper: { kind: 'BOLETO', bank: 'Banco Exemplo', fields: [ ['BENEFICIÁRIO', 'Energia Exemplo S.A.'], ['VENCIMENTO', '05/04'], ['VALOR', 'R$ 1.284,10'] ] },
      result: { system: 'Merks', title: 'Lançado no Merks', badge: 'sem digitar', rows: [
        ['Conta a pagar', 'Energia Exemplo S.A.'], ['Valor', 'R$ 1.284,10'], ['Vencimento', '05/04'],
      ] },
    },
    {
      id: 'cupom', tab: 'Cupom do posto',
      paper: { kind: 'POSTO EXEMPLO', sub: 'CUPOM FISCAL · 12/03 08:14', fields: [ ['PRODUTO', 'Diesel S10'], ['LITROS', '120,0 L'], ['PREÇO', 'R$ 6,05'], ['TOTAL', 'R$ 726,00'] ] },
      result: { system: 'PIN', title: 'Lançado no PIN', badge: 'sem digitar', rows: [
        ['Abastecimento', 'Diesel S10'], ['Litros', '120,0 L'], ['Valor', 'R$ 726,00'], ['Gasto médio do mês', 'atualizado'],
      ] },
    },
  ],
};

export const SISTEMAS_SECTION = {
  title: ['Comece pelo', 'que mais dói.'],
  lead: 'São seis sistemas, e você não precisa dos seis. Cada um funciona sozinho, com a própria demonstração. Resolveu um problema, parte para o próximo.',
  demoCta: 'Abrir demonstração',
  appCta: 'Testar o app',
  footnote: 'Indicadores de exemplo, com dados fictícios.',
};

export const STEPS = {
  title: ['Você não começa do zero.', 'Nem sozinho.'],
  items: [
    { title: 'Teste sem falar com ninguém', text: 'Abra a demonstração e mexa à vontade. Sem cadastro, sem ligação de vendedor.' },
    { title: 'Veja com os seus dados', text: 'Gostou? A gente mostra o sistema funcionando com os produtos da sua loja ou com a sua frota.' },
    { title: 'Traga o que você já tem', text: 'Planilhas, cadastros e documentos são importados. Você não redigita do zero.' },
    { title: 'Equipe treinada, sistema rodando', text: 'A gente treina quem vai usar no dia a dia.' },
  ],
};

export const SOB_MEDIDA = {
  title: ['E a pergunta que só', 'a sua empresa faz?'],
  lead: 'Toda empresa tem um jeito próprio de trabalhar. Quando o sistema pronto não dá conta, a gente adapta, integra ou constrói: o seu sistema, do seu jeito.',
  items: [
    { title: 'Customização', text: 'A gente ajusta os nossos sistemas à sua rotina, e não o contrário.' },
    { title: 'Integração', text: 'Ligamos com o sistema que você já usa. Ninguém precisa trocar tudo.' },
    { title: 'Do zero', text: 'Se ainda não existe, a gente desenvolve para a sua operação.' },
  ],
  cta: 'Falar do meu projeto',
  ctaNote: 'Abre o WhatsApp: (24) 99291-1174',
  diagram: { center: 'O seu sistema', nodes: ['Sistema que você já usa', 'Suas planilhas', 'Banco', 'WhatsApp'] },
};

export const FAQ = {
  title: ['O que todo dono pergunta', 'antes de contratar.'],
  items: [
    { q: 'Preciso contratar os seis?', a: 'Não. Cada sistema funciona sozinho. Comece pelo que mais dói e só contrate outro se fizer sentido para você.' },
    { q: 'Quanto custa?', a: 'O PIN parte de R$ 60 por mês por veículo, com o rastreador à parte. [PREÇO DOS OUTROS SISTEMAS: informar valor ou como é calculado]' },
    { q: 'Vai dar trabalho para implantar?', a: 'Menos do que você imagina. A gente importa as planilhas, os cadastros e os documentos que você já tem e treina a sua equipe. Você não começa do zero.' },
    { q: 'Minha equipe vai conseguir usar?', a: 'Vai. O dia a dia é no celular e do jeito que todo mundo já faz: bater o ponto com o rosto, fotografar a nota, fazer o check-in na loja. E o treinamento é com a gente.' },
    { q: 'Funciona no celular?', a: 'Sim, todos têm versão para celular. Artha, PIN e promotor.tec instalam direto pelo navegador, no Android e no iPhone, sem loja de aplicativos.' },
    { q: 'Já uso outro sistema. Tenho que trocar tudo?', a: 'Não. A gente integra com o sistema que você já usa e, se precisar, desenvolve a ligação sob medida.' },
    { q: 'Os dados da minha empresa ficam protegidos?', a: 'Cada empresa vê somente os próprios dados. Onde há foto ou biometria, como no ponto e no check-in, o uso é só para confirmar a presença, com termo de consentimento, conforme a LGPD.' },
  ],
};

export const CLOSE = {
  title: ['Faça a primeira', 'pergunta.'],
  lead: 'Abra uma demonstração agora e veja o sistema responder. Sem cadastro: ninguém pede o seu telefone. Prefere conversar antes? É só chamar.',
  primary: 'Abrir uma demonstração',
  secondary: 'WhatsApp (24) 99291-1174',
};

export const FOOTER = {
  brand: 'LP Gestão',
  legal: 'L.P. Gestão Comercial Ltda. CNPJ 46.281.146/0001-53',
  disclaimer: 'Artha, Squadra, Merks, Odos, PIN e promotor.tec são sistemas da LP Gestão. As telas desta página usam dados de uma empresa fictícia.',
};

// ---------------------------------------------------------------------------
// Facts from the live site (site-lpgestao.web.app/?v=3) and each system's own site.
// Real brand logos live in /public/logos/<id>.webp (lp-gestao, artha, squadra, merks, odos, pin, promotor).
export const LOGOS = {
  lp: '/logos/lp-gestao.webp',
  artha: '/logos/artha.webp', squadra: '/logos/squadra.webp', merks: '/logos/merks.webp',
  odos: '/logos/odos.webp', pin: '/logos/pin.webp', promotor: '/logos/promotor.webp',
};

export const BRAND = {
  name: 'LP Gestão',
  tagline: 'Tecnologia & Negócios',
  headline: 'Soluções que colocam a operação do seu negócio em ordem.',
  hub: { title: 'Seu negócio', sub: 'Tudo conectado e funcionando junto' },
  custom: {
    title: 'Projetos personalizados: o seu sistema, do seu jeito.',
    text: 'Customizamos as nossas soluções, integramos com qualquer sistema de mercado e desenvolvemos do zero o que a sua operação precisa.',
    cta: 'Quero um projeto',
  },
};

// One-line category descriptions from the live hub + extra facts from each system's site.
export const SYSTEM_FACTS = {
  artha: {
    summary: 'Gestão financeira: DRE, fluxo de caixa, conciliação bancária, centros de custo.',
    siteHeadline: 'Tenha todas as suas finanças na mão.',
    highlights: [
      ['Conciliação bancária', 'Extrato OFX ou CSV de qualquer banco, sem digitar nada.'],
      ['DRE automática', 'Lucro do mês pelo regime de competência, como o contador vê.'],
      ['Fluxo de caixa', 'Saldo mês a mês, com previsão do que ainda vai entrar e sair.'],
      ['Empresa e pessoal', 'As contas do negócio e as da casa separadas, num toque.'],
      ['Centro de custo', 'Veja o resultado de cada loja, setor, filial ou veículo.'],
    ],
  },
  squadra: {
    summary: 'Gestão de pessoas: ponto eletrônico, admissão online, documentos, folha e contracheque.',
    siteHeadline: 'Toda a gestão do RH, de forma digital. Sem papel.',
    highlights: [
      ['0 papel', 'contracheque, admissão e documentos digitais'],
      ['1 link', 'para o candidato enviar tudo'],
      ['IA nos documentos', 'recebe, reconhece e arquiva na ficha'],
      ['Ponto facial', 'marcação no celular com foto, banco de horas e espelho de ponto, conforme a Portaria 671 e a LGPD'],
      ['Avaliação de desempenho', 'por competências, com 9-box e plano de desenvolvimento'],
    ],
  },
  merks: {
    summary: 'Gestão comercial: frente de loja, estoque, contas a pagar e receber, CRM de clientes.',
    siteHeadline: 'Toda a gestão da sua loja na palma da mão.',
    highlights: [
      ['No balcão: vender', 'Caixa rápido, estoque com foto e nota fiscal.'],
      ['No escritório: controlar', 'Margens, contas, fechamento do mês e equipe.'],
      ['No bolso: acompanhar', 'Vendas, contas e câmeras ao vivo no celular.'],
    ],
  },
  odos: {
    summary: 'TMS: gestão de frota, manutenção, abastecimento, pneus, multas e custos por veículo.',
    siteHeadline: 'Cada caminhão é um negócio. Você sabe quanto cada um dá de lucro?',
    highlights: [
      ['Lido por IA', 'notas, recibos, orçamentos e XMLs viram lançamento'],
      ['Tudo vencido', 'documentos, óleo, tacógrafo, CNH e pneus em uma lista'],
      ['Por veículo', 'faturamento × custo, margem e custo por km'],
      ['Integra com o PIN', 'posição de cada caminhão em tempo real e km do rastreador alimentando as manutenções'],
    ],
    // Example from the Odos simulator (fictitious values)
    simulator: { resultado: 'R$ 4.942,50', margem: '11,8%', custoKm: 'R$ 4,12', receitaKm: 'R$ 4,67' },
  },
  pin: {
    summary: 'Rastreamento de veículos em tempo real, histórico de rotas e app para o cliente.',
    siteHeadline: 'Saiba onde seu veículo está. Agora.',
    highlights: [
      ['No mapa', 'Acompanhe cada deslocamento no mapa'],
      ['Alertas', 'Receba alertas no celular'],
      ['Bloqueio*', 'Bloqueie o veículo em caso de furto'],
      ['Planos', 'A partir de R$ 60/mês por veículo'],
    ],
  },
  promotor: {
    summary: 'Gestão de equipes de rua: promotores e vendedores, rotas, check-in, fotos e checklist.',
    siteHeadline: 'Seu promotor na loja certa. Com prova.',
    highlights: [
      ['Torre de controle', 'Equipe inteira acompanhada em tempo real'],
      ['Montagem de rotas', 'Rota do dia para cada promotor'],
      ['Visita com prova', 'Check-in com reconhecimento facial e GPS, fotos'],
      ['Preço, validade e ruptura', 'Pesquisa em cada loja'],
      ['Controle de jornada', 'Jornada e variável'],
      ['Variável e premiações', 'Do seu jeito, com as suas necessidades'],
    ],
  },
};
