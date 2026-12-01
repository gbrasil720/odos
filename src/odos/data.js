// ODOS — Sistemas de Gestão. Copy and links from odos.tec.br (crawled 2026-11-30).
// All screen data shown on the pages is fictitious, as on the official site.

export const WHATSAPP_NUMBER = '(24) 99291-1174';
export const wa = (text) => `https://wa.me/5524992911174?text=${encodeURIComponent(text)}`;

export const BRAND = {
  name: 'Odos',
  descriptor: 'Sistemas de Gestão',
  headline: 'Soluções que colocam a operação do seu negócio em ordem.',
  hub: { title: 'Seu negócio', sub: 'Tudo conectado e funcionando junto' },
  custom: {
    title: 'Projetos personalizados:',
    titleRest: 'o seu sistema, do seu jeito.',
    text: 'Customizamos as nossas soluções, integramos com qualquer sistema de mercado e desenvolvemos do zero o que a sua operação precisa.',
    cta: 'Quero um projeto',
    href: wa('Olá! Quero falar sobre um projeto personalizado.'),
  },
  contactHref: wa('Olá! Vim pelo site da Odos Gestão Integrada.'),
  legal: '© 2026 ODOS Sistemas de Gestão · uma marca da L.P. Gestão Comercial Ltda · CNPJ 46.281.146/0001-53',
};

// Symbol art per module (generated, approved style). `mark` is a square transparent image.
const mark = (f) => `/brand-odos/marks/${f}.webp`;

export const MODULES = [
  {
    slug: 'gerenciador-financeiro', layout: 'split', name: 'Gerenciador Financeiro', short: 'Financeiro', mark: mark('financeiro'),
    summary: 'DRE, fluxo de caixa, conciliação bancária e centros de custo.',
    domain: 'financeiro.odos.tec.br', by: 'pelo financeiro.',
    links: {
      primary: { label: 'Ver demonstração', href: 'https://financeiro.odos.tec.br/app/?demo=1' },
      secondary: { label: 'Testar o aplicativo', href: 'https://financeiro.odos.tec.br/m/?demo=1' },
      login: 'https://financeiro.odos.tec.br/app/',
      whatsapp: wa('Olá! Quero conhecer o Gerenciador Financeiro Odos'),
    },
    hero: {
      title: 'Tenha todas as suas finanças na mão.',
      lead: 'Seja dos seus negócios ou as suas pessoais, cada uma no seu lugar, sem misturar. Importe o extrato do banco, diga o que é cada despesa e o Odos monta sozinho a DRE, o fluxo de caixa e a evolução mês a mês de cada receita e despesa, por categoria e por centro de custo.',
      note: 'A demonstração abre o portal e o app com dados fictícios de uma empresa e de uma família, sem cadastro.',
    },
    highlights: [
      ['Conciliação bancária', 'Extrato OFX ou CSV de qualquer banco, sem digitar nada.'],
      ['DRE automática', 'Lucro do mês pelo regime de competência, como o contador vê.'],
      ['Fluxo de caixa', 'Saldo mês a mês, com previsão do que ainda vai entrar e sair.'],
      ['Empresa e pessoal', 'As contas do negócio e as da casa separadas, num toque.'],
      ['Centro de custo', 'Veja o resultado de cada loja, setor, filial ou veículo.'],
    ],
    detail: {
      title: 'Conciliação bancária em segundos.',
      lead: 'Importe o extrato e classifique cada movimento.',
      items: [
        'Importa OFX e CSV de qualquer banco, inclusive vários arquivos de uma vez',
        'Ignora sozinho o que já foi importado: pode reimportar sem medo de duplicar',
        'Aprende com você: sugere categoria e centro de custo pelos lançamentos anteriores',
        'Seleção em lote para classificar muitos movimentos de uma vez',
        'Joga a competência para o mês anterior com um toque (impostos, salários)',
      ],
    },
    steps: {
      title: 'Do extrato ao resultado em 4 passos.',
      items: [
        ['Cadastre categorias e centros de custo', 'Comece com o plano pronto e ajuste. Cada categoria tem a explicação do que é, para todos lançarem igual.'],
        ['Importe o extrato', 'Baixe o OFX no site do banco e arraste para o Odos. Movimentos repetidos são ignorados sozinhos.'],
        ['Diga o que é cada despesa', 'Categoria, centro de custo e mês de competência. Com inteligência artificial, o Odos reconhece as despesas recorrentes e já sugere tudo nos próximos extratos.'],
        ['Acompanhe o resultado', 'Painel, DRE e fluxo de caixa se atualizam na hora, com filtro por centro de custo e por conta.'],
      ],
    },
    faq: [
      ['Posso controlar também as minhas finanças pessoais?', 'Sim. No mesmo login você tem a Empresa e o Pessoal, separados por um botão no topo. Cada um tem suas contas, categorias e resultados, sem misturar.'],
      ['Tem aplicativo para celular?', 'Tem. O app mostra quanto entrou, saiu e sobrou, as contas a pagar e as vencidas, e deixa lançar um gasto em segundos. Ele é instalado direto pelo navegador, no Android e no iPhone.'],
      ['Funciona com qualquer banco?', 'Sim. Todos os bancos exportam o extrato em OFX. Também aceitamos CSV, a planilha do extrato.'],
      ['Preciso ser contador para usar?', 'Não. Você só diz o que é cada movimento (aluguel, venda, imposto…). O Odos coloca cada categoria na linha certa da DRE e faz as contas.'],
      ['Como sei que os números estão certos?', 'Ao importar o OFX, o Odos compara o saldo informado pelo banco com o saldo calculado. Se não bater, ele avisa. Movimentos ainda não conciliados ficam destacados e não entram no resultado.'],
      ['Dá para exportar?', 'Sim: DRE, fluxo de caixa e lançamentos em planilha (CSV) ou PDF, além da cópia de segurança completa dos dados.'],
    ],
  },
  {
    slug: 'gestao-fiscal', name: 'Gestão Fiscal', short: 'Fiscal', mark: mark('fiscal'), soon: true,
    summary: 'Emita e controle documentos fiscais e receba notas, integrado ou à parte.',
    domain: 'fiscal.odos.tec.br', by: 'pelo fiscal.',
  },
  {
    slug: 'gestao-pessoas', layout: 'device', name: 'Gestão Pessoas', short: 'Pessoas', mark: mark('pessoas'),
    summary: 'Ponto eletrônico, admissão online, documentos, folha e contracheque.',
    domain: 'pessoas.odos.tec.br', by: 'pelas pessoas.',
    links: {
      primary: { label: 'Abrir o sistema completo', href: 'https://squadra.tec.br/demo' },
      secondary: { label: 'Testar o app de ponto', href: 'https://squadra.tec.br/ponto-demo.html' },
      login: 'https://portal-rh-d977e.web.app/portal/',
      whatsapp: wa('Olá! Quero conhecer a Gestão Pessoas Odos'),
    },
    hero: {
      title: 'Toda a gestão do RH, de forma digital. Sem papel.',
      lead: 'Contracheque digital assinado, documentos reconhecidos por inteligência artificial, ponto facial e controle de toda a equipe. Sem papel, impressão ou arquivo físico, e já com os seus dados importados.',
      note: 'Dados nas telas são fictícios, para demonstração.',
    },
    highlights: [
      ['0 papel', 'Contracheque, admissão e documentos digitais.'],
      ['1 link', 'Para o candidato enviar tudo pelo celular.'],
      ['IA nos documentos', 'Recebe, reconhece e arquiva na ficha.'],
      ['Ponto facial', 'Marcação no celular com foto, banco de horas e espelho de ponto, conforme a Portaria 671 e a LGPD.'],
      ['Avaliação de desempenho', 'Por competências, com matriz 9-box e plano de desenvolvimento.'],
    ],
    detail: {
      title: 'O candidato envia tudo pelo celular. O RH só confere.',
      lead: 'Acabou correr atrás de foto de documento no WhatsApp. Cada pessoa recebe um link, preenche seus dados e anexa cada documento no campo certo.',
      items: [
        'O RH muda o candidato para “Em admissão” e o sistema gera o link exclusivo na hora',
        'O candidato abre o link no celular: formulário simples, com aceite da LGPD, sem cadastro nem senha',
        'Anexa um documento por campo: carteira de trabalho digital, foto, comprovante de residência, CNH',
        'O RH confere e marca “conferido”; o que falta fica visível como pendência',
        'Clicou em “Contratar”: a ficha está pronta, sem redigitar nada',
      ],
    },
    steps: {
      title: 'Tudo o que o RH precisa, sem planilha.',
      items: [
        ['Cadastro de colaboradores', 'Ficha completa, fotos, documentos e histórico, com busca e filtros por empresa e situação.'],
        ['Documentos e assinatura digital', 'Anexe qualquer documento e acompanhe as assinaturas do colaborador e da empresa.'],
        ['Folha de pagamento', 'Salário, vales, descontos e benefícios por competência, com tudo que já foi pago marcado.'],
        ['Contracheque com a sua logo', 'Via única, layout limpo e espaço para a assinatura digital do colaborador.'],
        ['Recrutamento e banco de currículos', 'Candidatos se cadastram por um link e já entram classificados por função.'],
        ['Avaliação de desempenho', 'Conceito por competências, próxima avaliação agendada e matriz 9-box.'],
      ],
    },
    faq: [
      ['O ponto bloqueia fora do horário?', 'Não. A jornada é definida por colaborador, sem bloqueio: o ponto é sempre registrado e o RH é avisado quando a marcação é fora da jornada, conforme a Portaria 671.'],
      ['Funciona com várias empresas?', 'Sim. Filtre por empresa e setor, com folha, pendências e totais separados para cada CNPJ.'],
      ['E a LGPD?', 'Consentimento registrado, acesso por perfil e dados biométricos tratados só para o ponto.'],
      ['Preciso cadastrar tudo do zero?', 'Não. Você manda planilhas e documentos que já tem. A gente importa os colaboradores e anexa tudo nas fichas, e você começa a usar no mesmo dia.'],
    ],
  },
  {
    slug: 'gestao-varejo', layout: 'device', name: 'Gestão Varejo', short: 'Varejo', mark: mark('varejo'),
    summary: 'Frente de loja, estoque, contas a pagar e receber, CRM de clientes.',
    domain: 'varejo.odos.tec.br', by: 'pela loja.',
    links: {
      primary: { label: 'Testar o portal', href: 'https://merx.tec.br/portal/' },
      secondary: { label: 'Testar o app', href: 'https://merx.tec.br/app/' },
      login: 'https://merx.tec.br/entrar',
      whatsapp: wa('Olá! Quero conhecer a Gestão Varejo Odos'),
    },
    hero: {
      title: 'Toda a gestão da sua loja na palma da mão.',
      lead: 'Do caixa ao financeiro, da equipe às câmeras. Tudo num só sistema, no balcão e no seu celular, com inteligência artificial.',
      note: 'Demonstração com dados de exemplo. Não precisa cadastro.',
    },
    highlights: [
      ['No balcão: vender', 'Caixa rápido, estoque com foto e nota fiscal.'],
      ['No escritório: controlar', 'Margens, contas, fechamento do mês e equipe.'],
      ['No bolso: acompanhar', 'Vendas, contas e câmeras ao vivo no celular.'],
      ['WhatsApp e Instagram', 'As conversas da loja numa caixa só, com a ficha do cliente ao lado.'],
      ['Câmeras', 'As câmeras da loja no app, ao lado das vendas, sem abrir porta no roteador.'],
    ],
    detail: {
      title: 'O sistema que avisa antes de virar problema.',
      lead: 'A Odos IA lê o histórico da sua loja e, todo dia, mostra o que precisa de atenção, com o caminho para resolver.',
      items: [
        'Diagnóstico do dia ao abrir o sistema: previsão de vendas, o que pode faltar e as contas do dia',
        'No caixa: sugere o que oferecer junto e avisa quando o estoque vai acabar',
        'Produto parado, margem caindo e cliente que sumiu',
        'Lê nota de compra, extrato e boleto, e lança sozinha',
        'Aprende com a sua loja: você avalia cada alerta e as rotinas se ajustam',
      ],
    },
    steps: {
      title: 'Da implantação à loja vendendo.',
      items: [
        ['Cadastro da loja', 'Logo, acessos e configuração do caixa.'],
        ['Seus produtos importados', 'A gente importa o cadastro que você já tem.'],
        ['Equipe treinada', 'Treinamos quem vai usar no balcão e no escritório.'],
        ['Vendendo e acompanhando', 'Loja rodando e você acompanhando pelo celular.'],
      ],
    },
    faq: [
      ['Quais formas de pagamento o caixa aceita?', 'Pix, dinheiro com troco, cartão e crediário. O estoque baixa a cada venda e o cupom NFC-e sai com a marca da loja.'],
      ['Já tenho câmeras. Preciso trocar?', 'Não. Conectamos câmeras IP e gravadores compatíveis (RTSP/ONVIF). Se preferir, o Kit ODOS já vem testado e configurado.'],
      ['O WhatsApp da loja continua funcionando?', 'Sim. A integração é opcional, conecta pela janela oficial da Meta e o WhatsApp continua funcionando no celular da loja.'],
      ['Funciona com várias lojas?', 'Sim. O faturamento de cada filial aparece na tela inicial do app.'],
    ],
  },
  {
    slug: 'mdm', name: 'MDM', short: 'MDM', mark: mark('mdm'), soon: true,
    summary: 'Controle os celulares da empresa: apps, acessos e internet.',
    domain: 'mdm.odos.tec.br', by: 'pelos celulares.',
  },
  {
    slug: 'merchandising', layout: 'wide', name: 'Merchandising', short: 'Merchandising', mark: mark('merchandising'),
    summary: 'Rotas, check-in, fotos e checklist de promotores e vendedores.',
    domain: 'merchandising.odos.tec.br', by: 'pela equipe de rua.',
    links: {
      primary: { label: 'Testar a torre de controle', href: 'https://merchandising.odos.tec.br/demo/index.html' },
      secondary: { label: 'Testar o app', href: 'https://merchandising.odos.tec.br/demo/celular.html' },
      whatsapp: wa('Olá! Quero conhecer o Merchandising Odos'),
    },
    hero: {
      title: 'Seu promotor na loja certa. Com prova.',
      lead: 'App para a equipe de campo e portal para o gestor: rota do dia, check-in com reconhecimento facial e GPS, fotos, pesquisa de preço, validade e ruptura, jornada e variável. Do seu jeito, com as suas necessidades.',
      note: 'Simulação com empresa e promotores fictícios. Nada é gravado.',
    },
    highlights: [
      ['Torre de controle', 'Um cartão por promotor: onde está agora, quantas lojas fez e o tempo entre uma loja e outra.'],
      ['Montagem de rotas', 'Visão da semana da equipe; mudou a ordem, o app do promotor atualiza na hora.'],
      ['Visita com prova', 'Entrada e saída com selfie e GPS, fotos de antes e depois da gôndola.'],
      ['Preço, validade e ruptura', 'Três relatórios prontos, com a última informação de cada loja.'],
      ['Jornada e variável', 'Tempo em loja, deslocamento e almoço; variável calculada e liberada no app.'],
    ],
    detail: {
      title: 'Módulo Argos: uma torre de vigilância em cada gôndola.',
      lead: 'Cada celular de promotor vira uma câmera na loja. Ele fotografa a gôndola e a Odos IA faz o gerenciamento da categoria: monitora, mapeia produto por produto, conta as frentes, calcula a participação, confere o planograma e lê as etiquetas de preço.',
      items: [
        'Frentes por produto: a IA conta as frentes do seu produto e de cada concorrente',
        'Participação (share) por produto, marca, categoria e prateleira, loja a loja',
        'Planograma planejado x real: frentes, posição e produtos ausentes',
        'Preço x faixa: etiqueta lida na foto contra a faixa mínima e máxima',
        'Diagnóstico Argos: o que cresceu, o que caiu e o que fazer na loja',
      ],
      note: 'Módulo adicional, contratado à parte por loja, rede ou categoria.',
    },
    steps: {
      title: 'Do cadastro aos fechamentos, do jeito da sua empresa.',
      items: [
        ['Cadastro da sua operação', 'Montamos com você as lojas, os promotores, as rotas por dia e a lista de produtos da pesquisa.'],
        ['Customização sem custo', 'Ajustamos o sistema, as pesquisas e as rotinas à sua empresa, sem custo adicional na implantação.'],
        ['Controle diário', 'Horários, visitas, fotos e pesquisas guardados para a visão diária, semanal e mensal.'],
        ['Fechamentos', 'Preço, ruptura e validade em loja, banco de horas do time e dimensionamento da equipe.'],
      ],
    },
    faq: [
      ['O promotor precisa instalar aplicativo de loja?', 'Não. O app instala pelo navegador e abre só com o rosto do promotor, sem senha para esquecer.'],
      ['Como funciona o check-in?', 'Entrada e saída com selfie e GPS: o sistema compara o rosto com o cadastro e mede a distância da loja, com link para o mapa.'],
      ['Os dados ficam protegidos?', 'Cada empresa vê somente os próprios dados. Fotos e biometria facial são usadas apenas para confirmar a presença, com termo de consentimento assinado no app.'],
    ],
  },
  {
    slug: 'rastreamento-veicular', layout: 'wide', name: 'Rastreamento Veicular', short: 'Rastreamento', mark: mark('rastreamento'),
    summary: 'Veículos em tempo real, histórico de rotas e app para o cliente.',
    domain: 'rastreamento.odos.tec.br', by: 'pelos veículos.',
    links: {
      primary: { label: 'Testar o aplicativo', href: 'https://rastreamento.odos.tec.br/app?demo' },
      secondary: { label: 'Testar o portal da frota', href: 'https://rastreamento.odos.tec.br/painel' },
      login: 'https://rastreamento.odos.tec.br/app',
      whatsapp: wa('Olá! Quero saber mais sobre o rastreamento veicular Odos.'),
    },
    hero: {
      title: 'Saiba onde seu veículo está. Agora.',
      lead: 'Acompanhe cada deslocamento no mapa, receba alertas no celular e bloqueie* o veículo em caso de furto. Planos a partir de R$ 60/mês por veículo.',
      note: '* O bloqueio remoto tem condições de uso. O equipamento rastreador não está incluso na mensalidade.',
    },
    highlights: [
      ['Localização em tempo real', 'Pelo celular ou pelo site, com endereço e velocidade. Toda a frota no mesmo mapa.'],
      ['Bloqueio remoto*', 'Em caso de furto, você mesmo solicita o bloqueio pelo site ou pelo celular.'],
      ['Alerta de velocidade', 'Defina o limite e seja avisado sempre que o veículo passar dele.'],
      ['Cerca virtual', 'Marque uma área no mapa e receba um aviso quando o veículo entrar ou sair.'],
      ['Modo de condução', 'Freadas, aceleradas, curvas bruscas e celular ao volante viram uma nota de 0 a 100.'],
    ],
    plans: [
      { name: 'Particular', price: 'a partir de R$ 60/mês', for: 'Para o seu veículo', items: ['Localização em tempo real', 'Bloqueio remoto*', 'Alertas de velocidade e cerca virtual', 'Histórico de trajetos', 'Acesso pelo site e pelo celular'], cta: 'Quero contratar' },
      { name: 'Motorista de aplicativo', price: 'Condições especiais', for: 'Uber, 99 e outros', items: ['Tudo do plano Particular', 'Mais segurança para quem roda o dia todo', 'Histórico dos trajetos e dos quilômetros rodados'], cta: 'Consultar condições' },
      { name: 'Frotas', price: 'Plano sob medida', for: 'Empresas', items: ['Todos os veículos em um só painel', 'Modo de condução por motorista', 'Relatórios de velocidade, combustível e manutenção', 'Valor por veículo conforme o tamanho da frota'], cta: 'Pedir proposta' },
    ],
    steps: {
      title: 'Três passos para começar a rastrear.',
      items: [
        ['Instale o rastreador', 'O aparelho fica escondido no veículo e funciona com chip de dados próprio.'],
        ['Ative o seu plano', 'Você recebe o acesso à área do cliente, com usuário e senha.'],
        ['Acompanhe de onde estiver', 'Abra o site ou o celular e veja o veículo no mapa, com alertas e histórico.'],
      ],
    },
    faq: [
      ['Como funciona o bloqueio remoto?', 'É solicitado pelo proprietário ou responsável pelo veículo. Por segurança, o sistema só executa o bloqueio com o veículo parado ou em velocidade muito baixa. A Odos é um serviço de monitoramento e localização, e não um seguro.'],
      ['Preciso baixar app em loja?', 'Não. O app é instalado direto do site, ganha o ícone na tela do celular e abre em tela cheia. No Android também há o APK.'],
      ['O rastreador está incluso?', 'Não. O equipamento rastreador não está incluso na mensalidade.'],
    ],
  },
  {
    slug: 'tms', layout: 'split', name: 'TMS', short: 'TMS', mark: mark('tms'),
    summary: 'Manutenção, abastecimento, pneus, multas e custo por veículo.',
    domain: 'tms.odos.tec.br', by: 'pela frota.',
    links: {
      primary: { label: 'Testar o portal', href: 'https://odos.tec.br/demo/' },
      secondary: { label: 'Testar o app do gestor', href: 'https://odos.tec.br/app/vitrine.html' },
      whatsapp: wa('Olá! Quero conhecer o Odos.'),
    },
    hero: {
      title: 'Cada caminhão é um negócio. Você sabe quanto cada um dá de lucro?',
      lead: 'O Odos mostra, veículo por veículo, quanto ele faturou, quanto custou e quanto sobrou: combustível, manutenção, pneus, multas, motorista e impostos. O que dá lucro, o que dá prejuízo e o que está vencendo, sem planilha. Mande a nota ou o recibo e a IA lança no veículo certo.',
      note: 'Telas com dados fictícios, só para demonstração.',
    },
    highlights: [
      ['Lido por IA', 'Notas, recibos, orçamentos e XMLs viram lançamento.'],
      ['Tudo vencido', 'Documentos, óleo, tacógrafo, CNH e pneus em uma lista.'],
      ['Por veículo', 'Faturamento × custo, margem e custo por km.'],
      ['App do gestor', 'Resultado do mês, lucro de cada caminhão, aprovar orçamento e baixar pagamento no celular.'],
      ['Com rastreamento (opcional)', 'Posição de cada caminhão e km do rastreador alimentando as manutenções.'],
    ],
    detail: {
      title: 'Mande o documento e a IA organiza a frota sozinha.',
      lead: 'Notas fiscais, recibos, cupons e orçamentos de oficina lidos por foto, PDF ou XML.',
      items: [
        'Reconhece a placa e liga ao veículo certo; se não tiver placa, pergunta qual é',
        'Fornecedor, CNPJ, número, valor, vencimento, Pix e boleto preenchidos',
        'Avisa nota duplicada e manda para aprovação ou direto para a pagar',
        'Importação de XML de posto e de CT-e com conferência automática',
      ],
    },
    steps: {
      title: 'Como começar.',
      items: [
        ['Cadastre a frota', 'Veículos, motoristas, CRLV, tacógrafo e CNH. Se você já tem uma base, a gente importa.'],
        ['Lance o dia a dia', 'Importe os XMLs do posto, anexe a nota da oficina e o sistema lê os dados. A equipe aprova os orçamentos ali mesmo.'],
        ['Acompanhe o painel', 'O que está vencido, o que está para pagar e quanto cada veículo deu de resultado, no mês ou no ano.'],
      ],
    },
    faq: [
      ['Para quem é?', 'Transportadoras com frota própria, distribuidoras com entrega urbana e regional, e gestores de frota que precisam mostrar ao financeiro o que pagar e à diretoria quanto a frota custa.'],
      ['Integra com rastreamento?', 'Sim, opcionalmente. Com o Rastreamento Veicular Odos, a posição dos veículos e o km real alimentam as manutenções na mesma tela.'],
      ['Como é a implantação?', 'Demonstração com a sua frota, importação dos seus dados e treinamento da equipe.'],
    ],
  },
];

export const bySlug = Object.fromEntries(MODULES.map((m) => [m.slug, m]));
export const LIVE = MODULES.filter((m) => !m.soon);
