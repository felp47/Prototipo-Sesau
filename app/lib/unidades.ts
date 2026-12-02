import { normalize } from "./site-map";

/**
 * Base demonstrativa inicial de postos de saúde, construída a partir de
 * informações conferidas nas pesquisas disponíveis (novembro de 2026).
 *
 * - NÃO é o cadastro completo da rede nem foi validada formalmente pela SESAU.
 * - Única fonte de dados de postos do portal: telas e formulários leem daqui.
 * - Cada campo indica em `origem` as fontes que o respaldam. Sem respaldo ou com
 *   divergência entre fontes, o campo fica `null` (ou fora da lista).
 * - "equipe" indica dado informado pela equipe do projeto, que escolheu o valor
 *   correto entre fontes divergentes (registro em docs/pendencias-sesau.md).
 * - Unidades e campos que ficaram de fora: docs/pendencias-sesau.md.
 */

export const FONTES = {
  "pesquisa-a": { nome: "camacari_pesquisa.md", data: "2026-11-24" },
  "pesquisa-b": { nome: "Dados_postos_saude_camacari.md", data: "2026-11" },
  cnes: { nome: "Ficha do estabelecimento no CNES/DATASUS (consultada em 25/11/2026)", data: "2026-11-13" },
  "prefeitura-vacinas": { nome: "Prefeitura: salas de vacina em funcionamento, por Sede e Costa", data: "2025-01-29" },
  "prefeitura-covid": { nome: "Prefeitura: vacinação contra Covid-19 por Sede e Orla", data: "2025-07-04" },
  "prefeitura-nova-alianca": { nome: "Prefeitura: nova sede da USF Nova Aliança", data: "2024-11-04" },
  correios: { nome: "CEP da via (ViaCEP/Correios)", data: "2026-11-25" },
  equipe: { nome: "Informação da equipe do projeto", data: "2026-11-25" },
  "prefeitura-gleba-b": { nome: "Prefeitura: nova sede da USF Gleba B", data: "2022-05-04" },
  "prefeitura-parque-verde": { nome: "Prefeitura: inauguração da USF Parque Verde II", data: "2016-12-23" },
} as const;

export type FonteId = keyof typeof FONTES;

type CampoConferido = "nome" | "tipo" | "cnes" | "endereco" | "bairro" | "cep" | "regiao" | "telefone" | "salaVacina" | "farmacia" | "servicos";

export type Unidade = {
  /** Código CNES: identificador único */
  cnes: string;
  nome: string;
  /** Outro nome cadastrado da mesma unidade */
  outroNome?: string;
  tipo: "USF" | "UBS";
  endereco: string;
  bairro: string;
  cep: string;
  regiao: "Sede" | "Orla";
  /** Outras formas de procurar a unidade ou a via; usadas somente na busca */
  termosDeBusca?: string[];
  /** Aviso sobre o endereço, exibido nos detalhes */
  notaEndereco?: string;
  /** null = ausente ou divergente entre as fontes */
  telefone: string | null;
  /** null = as fontes divergem sobre o horário atual */
  horario: string | null;
  salaVacina: boolean;
  farmacia: boolean;
  /** Somente serviços citados no CNES e em ao menos uma das pesquisas */
  servicos: string[];
  origem: Partial<Record<CampoConferido, FonteId[]>>;
};

const AMBAS_E_CNES: FonteId[] = ["pesquisa-a", "pesquisa-b", "cnes"];

/** Campos respaldados pelas duas pesquisas e pelo CNES em todas as unidades da base */
const ORIGEM_COMUM = {
  nome: AMBAS_E_CNES,
  tipo: AMBAS_E_CNES,
  cnes: AMBAS_E_CNES,
  endereco: AMBAS_E_CNES,
  bairro: AMBAS_E_CNES,
  cep: AMBAS_E_CNES,
  regiao: ["pesquisa-b", "prefeitura-vacinas"],
  salaVacina: ["pesquisa-a", "cnes", "prefeitura-vacinas"],
} satisfies Unidade["origem"];

export const UNIDADES: Unidade[] = [
  {
    cnes: "6636446",
    nome: "USF Gravatá",
    tipo: "USF",
    endereco: "Rua Marte I, s/n",
    bairro: "Gravatá",
    cep: "42803-704",
    regiao: "Sede",
    telefone: "(71) 3627-1144",
    horario: null,
    salaVacina: true,
    farmacia: true,
    servicos: ["Vacinação", "Farmácia"],
    origem: { ...ORIGEM_COMUM, telefone: AMBAS_E_CNES, farmacia: ["pesquisa-a", "cnes"], servicos: ["pesquisa-a", "cnes"] },
  },
  {
    cnes: "2387824",
    nome: "USF Gleba B",
    tipo: "USF",
    endereco: "Rua Segundo Cendes, s/n",
    bairro: "Gleba B",
    cep: "42803-337",
    regiao: "Sede",
    telefone: null,
    horario: null,
    salaVacina: true,
    farmacia: true,
    servicos: ["Vacinação", "Farmácia", "Pré-natal", "Saúde bucal"],
    origem: {
      ...ORIGEM_COMUM,
      salaVacina: ["pesquisa-a", "pesquisa-b", "cnes", "prefeitura-vacinas", "prefeitura-gleba-b"],
      farmacia: ["pesquisa-a", "pesquisa-b", "cnes", "prefeitura-gleba-b"],
      servicos: AMBAS_E_CNES,
    },
  },
  {
    cnes: "9215867",
    nome: "USF Parque Verde II",
    tipo: "USF",
    endereco: "Rua Cora Coralina, s/n",
    bairro: "Parque Verde II",
    cep: "42810-582",
    regiao: "Sede",
    telefone: null,
    horario: null,
    salaVacina: true,
    farmacia: true,
    servicos: ["Vacinação", "Farmácia", "Pré-natal"],
    origem: {
      ...ORIGEM_COMUM,
      farmacia: ["pesquisa-a", "cnes", "prefeitura-parque-verde"],
      servicos: ["pesquisa-a", "cnes", "prefeitura-parque-verde"],
    },
  },
  {
    cnes: "2388030",
    nome: "USF Monte Gordo",
    tipo: "USF",
    endereco: "Rua São Bento, s/n",
    bairro: "Monte Gordo",
    cep: "42837-276",
    regiao: "Orla",
    telefone: "(71) 3674-1833",
    horario: null,
    salaVacina: true,
    farmacia: true,
    servicos: ["Vacinação", "Farmácia", "Pré-natal", "Saúde bucal"],
    origem: { ...ORIGEM_COMUM, telefone: AMBAS_E_CNES, farmacia: ["pesquisa-a", "cnes"], servicos: AMBAS_E_CNES },
  },
  {
    cnes: "2387883",
    nome: "USF Nova Vitória",
    tipo: "USF",
    endereco: "Rua do Morro, s/n",
    bairro: "Nova Vitória",
    cep: "42802-417",
    regiao: "Sede",
    telefone: "(71) 3644-3258",
    horario: null,
    salaVacina: true,
    farmacia: true,
    servicos: ["Vacinação", "Farmácia"],
    origem: {
      ...ORIGEM_COMUM,
      endereco: [...AMBAS_E_CNES, "equipe"],
      telefone: AMBAS_E_CNES,
      farmacia: ["pesquisa-a", "cnes"],
      servicos: ["pesquisa-a", "cnes"],
    },
  },
  {
    cnes: "6636381",
    nome: "USF Ponto Certo",
    tipo: "USF",
    endereco: "Av. Industrial Urbana, s/n",
    termosDeBusca: ["Rua Industrial Urbano"],
    bairro: "Ponto Certo",
    cep: "42800-133",
    regiao: "Sede",
    telefone: "(71) 3627-9772",
    horario: null,
    salaVacina: true,
    farmacia: true,
    servicos: ["Vacinação", "Farmácia", "Pré-natal", "Saúde bucal"],
    origem: {
      ...ORIGEM_COMUM,
      endereco: [...AMBAS_E_CNES, "equipe"],
      telefone: AMBAS_E_CNES,
      farmacia: ["pesquisa-a", "cnes"],
      servicos: ["pesquisa-a", "cnes"],
    },
  },
  {
    cnes: "2387840",
    nome: "USF Nova Aliança",
    tipo: "USF",
    endereco: "Travessa Teresina (atrás da Base Comunitária da Polícia Militar)",
    notaEndereco: "Endereço da nova sede, conforme a Prefeitura (04/11/2024). No CNES ainda consta o endereço anterior.",
    bairro: "Renascer (PHOC II)",
    cep: "42804-589",
    regiao: "Sede",
    telefone: "(71) 3621-0343",
    horario: null,
    salaVacina: true,
    farmacia: true,
    servicos: ["Vacinação", "Farmácia", "Pré-natal", "Saúde bucal"],
    origem: {
      ...ORIGEM_COMUM,
      endereco: ["pesquisa-a", "prefeitura-nova-alianca"],
      bairro: ["pesquisa-a", "prefeitura-nova-alianca"],
      cep: ["correios"],
      regiao: ["pesquisa-b", "prefeitura-covid"],
      telefone: AMBAS_E_CNES,
      salaVacina: ["pesquisa-a", "pesquisa-b", "cnes", "prefeitura-nova-alianca"],
      farmacia: ["cnes", "prefeitura-nova-alianca"],
      servicos: ["pesquisa-a", "cnes", "prefeitura-nova-alianca"],
    },
  },
  {
    cnes: "2387948",
    nome: "UBS Arembepe",
    outroNome: "UBS de Arembepe Iraci Cardoso",
    tipo: "UBS",
    endereco: "Loteamento Vilarejo de Arembepe, s/n (Travessa do Robalo)",
    termosDeBusca: ["USF Arembepe"],
    bairro: "Arembepe",
    cep: "42830-558",
    regiao: "Orla",
    telefone: "(71) 3624-1913",
    horario: null,
    salaVacina: true,
    farmacia: true,
    servicos: ["Vacinação", "Farmácia", "Pré-natal", "Saúde bucal"],
    origem: {
      ...ORIGEM_COMUM,
      nome: [...AMBAS_E_CNES, "equipe"],
      tipo: [...AMBAS_E_CNES, "equipe"],
      endereco: [...AMBAS_E_CNES, "equipe"],
      cep: [...AMBAS_E_CNES, "equipe"],
      telefone: [...AMBAS_E_CNES, "equipe"],
      farmacia: ["pesquisa-a", "pesquisa-b", "cnes"],
      servicos: ["pesquisa-b", "cnes"],
    },
  },
];

export const TIPO_LABEL: Record<Unidade["tipo"], string> = {
  USF: "Unidade de Saúde da Família",
  UBS: "Unidade Básica de Saúde",
};

export function enderecoCompleto(unidade: Unidade): string {
  return `${unidade.endereco} - ${unidade.bairro}, Camaçari - BA, CEP ${unidade.cep}`;
}

export function unidadePorNome(nome: string): Unidade | undefined {
  const chave = normalize(nome);
  return UNIDADES.find((unidade) => normalize(unidade.nome) === chave);
}

export function unidadePorCnes(cnes: string): Unidade {
  const unidade = UNIDADES.find((item) => item.cnes === cnes);
  if (!unidade) throw new Error(`Unidade fora da base demonstrativa: CNES ${cnes}`);
  return unidade;
}

/** Frase de origem exibida nos detalhes da unidade */
export function origemResumida(unidade: Unidade): string {
  const base = unidade.notaEndereco ? `${unidade.notaEndereco} Os outros dados foram conferidos no cadastro nacional (CNES/DATASUS) em 25/11/2026.` : "Dados conferidos no cadastro nacional (CNES/DATASUS) em 25/11/2026.";
  return `${base} Ainda não validados pela SESAU.`;
}

/** Texto pesquisável: somente dados da base */
export function textoDeBusca(unidade: Unidade): string {
  const regiao = unidade.regiao === "Orla" ? "Orla Costa" : "Sede";
  return normalize([unidade.nome, unidade.outroNome ?? "", unidade.tipo, TIPO_LABEL[unidade.tipo], regiao, enderecoCompleto(unidade), unidade.telefone ?? "", unidade.cnes, ...unidade.servicos, ...(unidade.termosDeBusca ?? [])].join(" "));
}
