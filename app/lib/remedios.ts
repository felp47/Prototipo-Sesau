import { normalize } from "./site-map";

/*
 * Remédios exibidos na tabela da Farmácia e na busca do portal.
 * Lista de EXEMPLO do protótipo (6 itens): não é a REMUME oficial e os locais
 * de retirada não foram confirmados pela SESAU (ver docs/pendencias-sesau.md).
 */

export type Medicine = {
  name: string;
  form: string;
  category: string;
  categoryClassName?: string;
  place: string;
  placeNote: string;
  status: string;
  restricted?: boolean;
  rule: string;
  districts: ("sede" | "orla")[];
  /** Termos que também encontram este item */
  keywords: string;
};

export const MEDICINES: Medicine[] = [
  {
    name: "Losartana Potássica 50 mg",
    form: "Comprimido revestido",
    category: "Pressão alta",
    place: "Todos os postos (UBS e USF)",
    placeNote: "Sede e Orla",
    status: "Disponível nos postos",
    rule: "Receita válida: 180 dias",
    districts: ["sede", "orla"],
    keywords: "losartana potassica 50mg hipertensao cardiaco pressao",
  },
  {
    name: "Insulina Humana NPH 100 UI/mL",
    form: "Injeção, frasco de 10 ml (sensível ao calor)",
    category: "Diabetes",
    place: "Farmácia Central e PA Arembepe",
    placeNote: "Leve bolsa térmica",
    status: "Disponível",
    rule: "Receita válida: 90 dias",
    districts: ["sede", "orla"],
    keywords: "insulina humana nph 100 ui/ml diabetes endocrinologia",
  },
  {
    name: "Clonazepam 2,0 mg",
    form: "Comprimido · Tarja preta",
    category: "Saúde mental / CAPS",
    categoryClassName: "bg-surface-variant",
    place: "Farmácia Central",
    placeNote: "Guichê de remédios controlados",
    status: "Receita azul (B), fica retida",
    restricted: true,
    rule: "Validade: 30 dias",
    districts: ["sede"],
    keywords: "clonazepam 2mg saude mental psicotropico controlado tarja preta",
  },
  {
    name: "Amoxicilina + Clavulanato 500/125 mg",
    form: "Comprimido revestido",
    category: "Antibiótico / controle especial",
    place: "USF Gleba B e USF Monte Gordo",
    placeNote: "Sede e Orla",
    status: "Disponível",
    rule: "Receita em 2 vias: 10 dias",
    districts: ["sede", "orla"],
    keywords: "amoxicilina clavulanato potassio 500/125mg antibiotico infeccao",
  },
  {
    name: "Metformina (Cloridrato) 850 mg",
    form: "Comprimido de liberação imediata",
    category: "Diabetes tipo 2",
    place: "Todos os postos de saúde",
    placeNote: "Sede e Orla",
    status: "Disponível nos postos",
    rule: "Receita válida: 180 dias",
    districts: ["sede", "orla"],
    keywords: "metformina cloridrato 850mg diabetes glicemia",
  },
  {
    name: "Dipirona Monoidratada 500 mg/mL",
    form: "Solução oral gotas 10ml",
    category: "Dor e febre",
    place: "Todas as farmácias da SESAU",
    placeNote: "Retirada rápida",
    status: "Disponível",
    rule: "Receita válida: 30 dias",
    districts: ["sede", "orla"],
    keywords: "dipirona monoidratada 500mg/ml gotas dor febre analgesico antitermico",
  },
];

/** Aviso exibido junto aos remédios fora da tabela da Farmácia */
export const MEDICINES_NOTE = "Lista de exemplo: confirme no posto ou na Farmácia Central.";

/** Texto pesquisável de um remédio (nome, forma, uso, local e regras) */
export function medicineSearchText(m: Medicine): string {
  return normalize([m.keywords, m.name, m.form, m.category, m.place, m.placeNote, m.status, m.rule].join(" "));
}
