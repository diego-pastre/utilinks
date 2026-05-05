export type LinkScope = "municipal" | "estadual" | "federal";

export type LinkCategory =
  | "Serviços públicos municipais"
  | "Justiça e fiscalização"
  | "Energia e projetos sociais"
  | "Provedora de conexão à internet"
  | "Segurança pública"
  | "Trânsito e veículos"
  | "Documentos pessoais e cidadania"
  | "Emprego"
  | "Justiça eleitoral"
  | "Educação"
  | "Previdência social"
  | "Benefícios e finanças"
  | "Saúde pública"
  | "Serviços fiscais e documentos"
  | "Finanças"
  | "Defesa do consumidor";

export interface SubLink {
  label: string;
  url: string;
}

export interface ServiceLink {
  id: string;
  name: string;
  scope: LinkScope;
  category: LinkCategory;
  description: string;
  problem: string;
  mainUrl: string;
  subLinks: SubLink[];
  howToUse?: string;
}

export const services: ServiceLink[] = [
  // ──────────────── MUNICIPAIS ────────────────
  {
    id: "prefeitura-acailandia",
    name: "Prefeitura de Açailândia",
    scope: "municipal",
    category: "Serviços públicos municipais",
    description:
      "Site oficial da prefeitura com informações vindas direto da gestão pública, sendo confiáveis e atualizadas.",
    problem: "Facilita o acesso da população aos serviços e informações da administração pública.",
    mainUrl: "https://www.acailandia.ma.gov.br/home",
    subLinks: [
      { label: "Contracheque Online", url: "http://146.235.42.255:8120/sipweb/trabalhador/login/login.xhtml" },
      { label: "2ª Via de Conta de Água (SAAE)", url: "https://saae.acailandia.ma.gov.br/" },
      { label: "Leis Municipais", url: "https://www.acailandia.ma.gov.br/publicacoes/Leis-Municipais_19" },
    ],
  },
  {
    id: "mpma-acailandia",
    name: "Ministério Público do Maranhão",
    scope: "municipal",
    category: "Justiça e fiscalização",
    description:
      "Órgão oficial de justiça responsável por fiscalizar e garantir direitos da população de Açailândia.",
    problem: "Permite acompanhar ações legais e denúncias relacionadas ao município.",
    mainUrl: "https://www.mpma.mp.br/tag/acailandia/",
    subLinks: [
      { label: "Notícias e ações em Açailândia", url: "https://www.mpma.mp.br/tag/acailandia/" },
    ],
  },
  {
    id: "equatorial-energia",
    name: "Equatorial Energia",
    scope: "municipal",
    category: "Energia e projetos sociais",
    description:
      "Empresa oficial de energia elétrica do estado com programas sociais reconhecidos, como o Projeto E+ Geladeira.",
    problem: "Ajuda famílias a reduzir gastos com energia.",
    mainUrl: "https://ma.equatorialenergia.com.br/",
    subLinks: [
      {
        label: "Projeto E+ Geladeira",
        url: "https://ma.equatorialenergia.com.br/projeto-e-geladeira-beneficia-moradores-de-acailandia-e-timon/",
      },
      {
        label: "2ª Via do Boleto",
        url: "https://pa.equatorialenergia.com.br/siteantigo/sua-conta/emitir-segunda-via/#",
      },
    ],
  },
  {
    id: "jupiter-internet",
    name: "Júpiter Internet",
    scope: "municipal",
    category: "Provedora de conexão à internet",
    description: "Provedora de internet local em Açailândia com serviços de contratação e suporte.",
    problem: "Facilita a contratação e gestão do serviço de internet.",
    mainUrl: "https://jupiter.com.br/ma/acailandia/",
    subLinks: [
      { label: "2ª Via do Boleto", url: "https://cliente.jupiter.com.br/login?redirect=faturas" },
    ],
  },

  // ──────────────── ESTADUAIS ────────────────
  {
    id: "ssp-antecedentes",
    name: "Secretaria de Segurança Pública (MA)",
    scope: "estadual",
    category: "Segurança pública",
    description: "Órgão oficial ligado à segurança pública do Maranhão para emissão de documentos.",
    problem: "Permite obter documento exigido em empregos sem precisar ir presencialmente.",
    mainUrl: "https://antecedentes.ssp.ma.gov.br/",
    subLinks: [
      { label: "Emissão de Antecedentes Criminais", url: "https://antecedentes.ssp.ma.gov.br/" },
    ],
  },
  {
    id: "detran-ma",
    name: "DETRAN-MA",
    scope: "estadual",
    category: "Trânsito e veículos",
    description: "Órgão oficial responsável pelo trânsito no estado do Maranhão.",
    problem: "Facilita serviços de trânsito sem deslocamento até a sede.",
    mainUrl: "https://www.detran.ma.gov.br/inicio/paginas/Home.xhtml",
    subLinks: [
      {
        label: "Consultar CNH",
        url: "https://portal.detrannet.detran.ma.gov.br/Habilitacao/Pessoas.cshtml",
      },
      {
        label: "Consultar Multas e Veículos",
        url: "https://portal.detrannet.detran.ma.gov.br/Veiculo/Veiculos.cshtml",
      },
      { label: "CNH Social (Gratuita)", url: "https://sistema.cnhsocial.detran.ma.gov.br/agendamento" },
      {
        label: "1º Emplacamento / Transferência Digital",
        url: "https://www.detran.ma.gov.br/inicio/paginas/Pagina.xhtml?id=23611",
      },
    ],
  },
  {
    id: "governo-ma-rg-procon",
    name: "Governo do Maranhão – RG/CIN e PROCON",
    scope: "estadual",
    category: "Documentos pessoais e cidadania",
    description:
      "Site oficial do governo estadual com agendamentos para tirar RG, solicitar 2ª via de documentos e atendimento no PROCON.",
    problem: "Evita filas e facilita o acesso a serviços públicos.",
    mainUrl: "https://seati.segov.ma.gov.br/procon/agendamento/",
    subLinks: [
      { label: "Agendamento RG / CIN", url: "https://seati.segov.ma.gov.br/procon/agendamento/" },
      { label: "Agendamento PROCON", url: "https://seati.segov.ma.gov.br/procon/agendamento/" },
    ],
    howToUse: "Escolha o serviço desejado, selecione local, dia e horário disponíveis.",
  },

  // ──────────────── FEDERAIS ────────────────
  {
    id: "carteira-trabalho-digital",
    name: "Carteira de Trabalho Digital",
    scope: "federal",
    category: "Emprego",
    description: "Site oficial do Governo Federal para emissão da Carteira de Trabalho Digital.",
    problem: "Facilidade em emitir a 1ª Carteira de Trabalho Digital sem filas.",
    mainUrl: "https://www.gov.br/pt-br/temas/carteira-de-trabalho-digital",
    subLinks: [
      {
        label: "App no Google Play",
        url: "https://play.google.com/store/apps/details?id=br.gov.dataprev.carteiradigital&pli=1",
      },
    ],
  },
  {
    id: "tse",
    name: "Tribunal Superior Eleitoral",
    scope: "federal",
    category: "Justiça eleitoral",
    description:
      "Órgão oficial responsável pelas eleições no Brasil, com informações seguras e atualizadas.",
    problem: "Permite regularizar o título e consultar dados eleitorais sem ir ao cartório.",
    mainUrl: "https://www.tse.jus.br/",
    subLinks: [
      {
        label: "Consultar Situação Eleitoral",
        url: "https://www.tse.jus.br/servicos-eleitorais/autoatendimento-eleitoral#/atendimento-eleitor/consultar-situacao-titulo-eleitor",
      },
      {
        label: "Emitir 1º Título de Eleitor",
        url: "https://www.tse.jus.br/servicos-eleitorais/autoatendimento-eleitoral#/atendimento-eleitor/manter-titulo/primeiro-titulo",
      },
      {
        label: "Emitir 2ª Via do Título",
        url: "https://www.tse.jus.br/servicos-eleitorais/autoatendimento-eleitoral#/atendimento-eleitor/imprimir-titulo",
      },
    ],
  },
  {
    id: "inep-enem",
    name: "INEP – ENEM",
    scope: "federal",
    category: "Educação",
    description: "Órgão responsável pelo ENEM com informações sobre a prova, isenção e resultados.",
    problem: "Fácil acesso às notas e datas da prova do ENEM.",
    mainUrl: "https://enem.inep.gov.br/participante/#!/",
    subLinks: [{ label: "Página do Participante", url: "https://enem.inep.gov.br/participante/#!/" }],
    howToUse: 'Clique em "Página do participante – Entrar com gov.br" e entre com suas credenciais.',
  },
  {
    id: "meu-inss",
    name: "Meu INSS",
    scope: "federal",
    category: "Previdência social",
    description:
      "Serviço oficial que atende milhões de brasileiros com informações confiáveis sobre benefícios previdenciários.",
    problem: "Fornece dados confiáveis sobre aposentadoria e benefícios sociais.",
    mainUrl: "https://meu.inss.gov.br/#/login",
    subLinks: [
      {
        label: "Aposentadoria",
        url: "https://meu.inss.gov.br/#/grupo/aposentadorias?tk-categoria=Por%20Menu",
      },
    ],
  },
  {
    id: "caixa-economica",
    name: "Caixa Econômica Federal",
    scope: "federal",
    category: "Benefícios e finanças",
    description:
      "Banco público responsável por diversos programas sociais do governo federal.",
    problem: "Facilita o acesso a benefícios e consultas financeiras.",
    mainUrl: "https://www.caixa.gov.br/Paginas/home-caixa.aspx",
    subLinks: [
      {
        label: "FGTS",
        url: "https://www.caixa.gov.br/beneficios-trabalhador/fgts/Paginas/default.aspx",
      },
      {
        label: "Bolsa Família",
        url: "https://www.caixa.gov.br/atendimento/aplicativos/bolsa-familia/Paginas/default.aspx",
      },
    ],
  },
  {
    id: "meu-sus-digital",
    name: "Meu SUS Digital",
    scope: "federal",
    category: "Saúde pública",
    description:
      "Plataforma oficial do governo para acesso seguro a dados de saúde pessoais.",
    problem: "Evita perda de informações de saúde e facilita o acompanhamento médico.",
    mainUrl: "https://meususdigital.saude.gov.br/login",
    subLinks: [
      { label: "Histórico de Vacinas", url: "https://meususdigital.saude.gov.br/vacinas" },
      { label: "Resultados de Exames", url: "https://meususdigital.saude.gov.br/exames" },
    ],
  },
  {
    id: "receita-federal",
    name: "Receita Federal do Brasil",
    scope: "federal",
    category: "Serviços fiscais e documentos",
    description:
      "Órgão oficial do governo federal responsável por informações fiscais seguras e confiáveis.",
    problem: "Permite resolver pendências fiscais e verificar situação do CPF sem presença física.",
    mainUrl: "https://www.gov.br/receitafederal/pt-br",
    subLinks: [
      {
        label: "Consulta de CPF",
        url: "https://www.gov.br/pt-br/servicos/consultar-cadastro-de-pessoas-fisicas",
      },
      {
        label: "Imposto de Renda",
        url: "https://www.gov.br/pt-br/servicos/consultar-meu-imposto-de-renda",
      },
    ],
  },
  {
    id: "banco-central",
    name: "Banco Central do Brasil",
    scope: "federal",
    category: "Finanças",
    description:
      "Principal autoridade financeira do país com informações seguras sobre valores a receber.",
    problem: "Permite recuperar dinheiro esquecido em bancos.",
    mainUrl: "https://www.bcb.gov.br/",
    subLinks: [
      {
        label: "Valores a Receber",
        url: "https://www.bcb.gov.br/meubc/valores-a-receber",
      },
    ],
    howToUse:
      'Clique em "Fazer Login", entre com gov.br, e em "MEUS VALORES A RECEBER" clique em "Acessar".',
  },
  {
    id: "consumidor-gov",
    name: "Consumidor.gov.br",
    scope: "federal",
    category: "Defesa do consumidor",
    description:
      "Plataforma oficial do governo para mediação de conflitos entre consumidores e empresas.",
    problem: "Resolve problemas com empresas sem necessidade de ação judicial.",
    mainUrl: "https://www.consumidor.gov.br/pages/principal/?1777938849729",
    subLinks: [
      {
        label: "Registrar Reclamação",
        url: "https://www.consumidor.gov.br/pages/principal/?1777938849729",
      },
    ],
    howToUse:
      "Clique na barra de pesquisa, digite o nome da empresa e verifique sua credibilidade.",
  },
];

export const scopeLabels: Record<LinkScope, string> = {
  municipal: "Municipal",
  estadual: "Estadual",
  federal: "Federal",
};

export const scopeColors: Record<LinkScope, string> = {
  municipal: "bg-emerald-100 text-emerald-800 border-emerald-200",
  estadual: "bg-blue-100 text-blue-800 border-blue-200",
  federal: "bg-amber-100 text-amber-800 border-amber-200",
};

export const stats = {
  totalServices: services.length,
  municipal: services.filter((s) => s.scope === "municipal").length,
  estadual: services.filter((s) => s.scope === "estadual").length,
  federal: services.filter((s) => s.scope === "federal").length,
  totalLinks: services.reduce((acc, s) => acc + s.subLinks.length + 1, 0),
};
