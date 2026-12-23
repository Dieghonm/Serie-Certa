// Todos os prêmios do app.
// Para mudar a ordem, altere só o número do nível na lista RECOMPENSAS.

export type TipoRecompensa =
  | "paleta"
  | "fundo"
  | "boneco"
  | "cabeca"
  | "frase"
  | "titulo"
  | "escudo";

export type Recompensa = {
  tipo: TipoRecompensa;
  id: string;
  nome: string;
  nivel: number;
};

export type Marco = {
  nivel: number;
  recompensas: Recompensa[];
};

export const ICONES_RECOMPENSA: Record<TipoRecompensa, string> = {
  paleta: "🎨",
  fundo: "🖼️",
  boneco: "🧍",
  cabeca: "🎭",
  frase: "💬",
  titulo: "🏅",
  escudo: "🛡️",
};

function r(nivel: number, tipo: TipoRecompensa, id: string, nome: string): Recompensa {
  return { nivel, tipo, id, nome };
}

const escudo = (nivel: number) =>
  r(nivel, "escudo", `nivel-${nivel}`, "Escudo de sequência");

export const RECOMPENSAS: Recompensa[] = [
  r(1, "paleta", "escuro", "Paleta Laranja"),
  r(1, "fundo", "escuro", "Fundo Academia"),
  r(1, "boneco", "padrao", "Boneco Padrão"),
  r(1, "cabeca", "padrao", "Cabeça Padrão"),
  r(1, "titulo", "iniciante", "Título Iniciante"),

  r(2, "cabeca", "bone", "Cabeça Boné"),

  r(3, "paleta", "roxo", "Paleta Lilás"),
  r(4, "fundo", "roxo", "Fundo Lilás"),
  r(5, "titulo", "constante", "Título Constante"),
  escudo(6),
  r(7, "boneco", "azul", "Boneco Azul"),
  r(8, "frase", "animo", "Frases Ânimo"),
  r(9, "cabeca", "nova", "Cabeça Em breve"),

  r(10, "paleta", "azul", "Paleta Oceano"),
  r(11, "fundo", "terracota", "Fundo Terracota"),
  r(12, "titulo", "dedicado", "Título Dedicado"),
  escudo(13),
  r(14, "boneco", "turquesa", "Boneco Turquesa"),
  r(15, "frase", "foco", "Frases Foco"),
  r(16, "cabeca", "porco", "Cabeça Porco"),

  r(17, "paleta", "vinho", "Paleta Vinho"),
  r(18, "fundo", "grafite", "Fundo Grafite"),
  r(19, "titulo", "determinado", "Título Determinado"),
  escudo(20),
  r(21, "boneco", "verde", "Boneco Verde"),
  r(22, "frase", "forca", "Frases Força"),
  r(23, "cabeca", "gato", "Cabeça Gato"),

  r(24, "paleta", "verde", "Paleta Floresta"),
  r(25, "fundo", "porquinho", "Fundo Porquinho"),
  r(26, "titulo", "maquina", "Título Máquina"),
  escudo(27),
  r(28, "boneco", "rosa", "Boneco Rosa"),
  r(29, "frase", "garra", "Frases Garra"),
  r(30, "cabeca", "cachorro", "Cabeça Cachorro"),

  r(31, "paleta", "petroleo", "Paleta Petróleo"),
  r(32, "fundo", "oceano", "Fundo Oceano"),
  r(33, "titulo", "atleta", "Título Atleta"),
  escudo(34),
  r(35, "boneco", "laranja", "Boneco Laranja"),
  r(36, "frase", "resistencia", "Frases Resistência"),
  r(37, "cabeca", "rinoceronte", "Cabeça Rinoceronte"),

  r(38, "paleta", "rosa", "Paleta Rosa"),
  r(39, "fundo", "gato", "Fundo Gato"),
  r(40, "titulo", "imbativel", "Título Imbatível"),
  escudo(41),
  r(42, "boneco", "dourado", "Boneco Dourado"),
  r(43, "frase", "lenda", "Frases Lenda"),
  r(44, "cabeca", "chapeu-chopper", "Cabeça Chapéu Chopper"),

  r(45, "paleta", "ameixa", "Paleta Ameixa"),
  r(46, "fundo", "floresta", "Fundo Floresta"),
  r(47, "titulo", "mestre", "Título Mestre"),
  escudo(48),
  r(49, "boneco", "roxo", "Boneco Roxo"),
  r(50, "frase", "imortal", "Frases Imortal"),
  r(51, "cabeca", "chapeu-palha", "Cabeça Chapéu de Palha"),

  r(52, "paleta", "terracota", "Paleta Terracota"),
  r(53, "fundo", "entardecer", "Fundo Entardecer"),
  r(54, "titulo", "campeao", "Título Campeão"),
  escudo(55),
  r(56, "boneco", "prata", "Boneco Prata"),
  r(57, "frase", "gloria", "Frases Glória"),

  r(59, "paleta", "dourado", "Paleta Dourado"),
  r(60, "fundo", "cachorro", "Fundo Cachorro"),
  r(61, "titulo", "lenda", "Título Lenda"),
  escudo(62),
  r(63, "boneco", "lenda", "Boneco Lenda"),

  r(66, "fundo", "framboesa", "Fundo Framboesa"),
  r(68, "titulo", "heroi", "Título Herói"),
  r(70, "boneco", "vermelho", "Boneco Vermelho"),
  r(72, "fundo", "aurora", "Fundo Aurora"),
  r(76, "fundo", "metal", "Fundo Metalizado"),
  r(80, "fundo", "ouro", "Fundo Ouro"),
  r(84, "fundo", "lenda", "Fundo Lenda"),
  r(88, "fundo", "esmeralda", "Fundo Esmeralda"),
  r(92, "fundo", "safira", "Fundo Safira"),
  r(96, "fundo", "rubi", "Fundo Rubi"),
  r(100, "fundo", "cristal", "Fundo Cristal"),
  r(100, "titulo", "lenda-viva", "Título Lenda Viva"),
];

export function nivelDaRecompensa(tipo: TipoRecompensa, id: string): number {
  const recompensa = RECOMPENSAS.find((x) => x.tipo === tipo && x.id === id);
  return recompensa === undefined ? Number.POSITIVE_INFINITY : recompensa.nivel;
}

export function estaDesbloqueada(
  tipo: TipoRecompensa,
  id: string,
  nivelAtual: number,
): boolean {
  return nivelDaRecompensa(tipo, id) <= nivelAtual;
}

export function proximoMarco(nivelAtual: number): Marco | null {
  const primeira = RECOMPENSAS.find((x) => x.nivel > nivelAtual);
  if (primeira === undefined) return null;
  return {
    nivel: primeira.nivel,
    recompensas: RECOMPENSAS.filter((x) => x.nivel === primeira.nivel),
  };
}

export function recompensasDesbloqueadas(
  nivelAnterior: number,
  nivelNovo: number,
): Recompensa[] {
  return RECOMPENSAS.filter(
    (x) => x.nivel > nivelAnterior && x.nivel <= nivelNovo,
  );
}

// ---------- Bonecos (cores) ----------

export type OpcaoBoneco = {
  id: string;
  nome: string;
  nivel: number;
  cores?: { corpo: string; cabelo: string };
};

// "padrao" não tem cores: usa as do tema
const CORES_BONECO: Record<string, { corpo: string; cabelo: string }> = {
  azul: { corpo: "#3A5F94", cabelo: "#A9C9F5" },
  turquesa: { corpo: "#1F7F7A", cabelo: "#8FEDE5" },
  verde: { corpo: "#3A7552", cabelo: "#A0E0B6" },
  rosa: { corpo: "#8A3F66", cabelo: "#F5B0D2" },
  laranja: { corpo: "#9A5424", cabelo: "#FFC08A" },
  dourado: { corpo: "#8A6D2C", cabelo: "#F8DC91" },
  roxo: { corpo: "#5E3FA8", cabelo: "#CDB8FF" },
  prata: { corpo: "#6E7A8A", cabelo: "#E3E9F2" },
  lenda: { corpo: "#3D2670", cabelo: "#D3B8FF" },
  vermelho: { corpo: "#9A2F3A", cabelo: "#FFA3AB" },
};

function doTipo(tipo: TipoRecompensa, prefixo: string) {
  return RECOMPENSAS.filter((x) => x.tipo === tipo).map((x) => ({
    id: x.id,
    nome: x.nome.replace(prefixo, ""),
    nivel: x.nivel,
  }));
}

export const BONECOS: OpcaoBoneco[] = doTipo("boneco", "Boneco ").map((b) => ({
  ...b,
  cores: CORES_BONECO[b.id],
}));

// ---------- Cabeças (imagens) ----------

export type AjusteCabeca = {
  escala: number;
  deslocamentoY: number;
};

export type ImagensCabeca = {
  frente: number;
  verso: number;
};

export type OpcaoCabeca = {
  id: string;
  nome: string;
  nivel: number;
  imagens?: ImagensCabeca;
  ajuste?: AjusteCabeca;
};

export const AJUSTE_PADRAO: AjusteCabeca = { escala: 2.1, deslocamentoY: 0 };

export const AJUSTE_CHAPEU: AjusteCabeca = { escala: 2.5, deslocamentoY: -0.2 };

// Para a cabeça "nova", adicione aqui uma linha "nova" quando as imagens estiverem prontas
const IMAGENS_CABECA: Record<string, ImagensCabeca> = {
  bone: {
    frente: require("../../assets/cabecas/bone_frente.png"),
    verso: require("../../assets/cabecas/bone_verso.png"),
  },
  frango: {
    frente: require("../../assets/cabecas/frango_frente.png"),
    verso: require("../../assets/cabecas/frango_verso.png"),
  },
  porco: {
    frente: require("../../assets/cabecas/porco_frente.png"),
    verso: require("../../assets/cabecas/porco_verso.png"),
  },
  gato: {
    frente: require("../../assets/cabecas/gato_frente.png"),
    verso: require("../../assets/cabecas/gato_verso.png"),
  },
  cachorro: {
    frente: require("../../assets/cabecas/cachorro_frente.png"),
    verso: require("../../assets/cabecas/cachorro_verso.png"),
  },
  rinoceronte: {
    frente: require("../../assets/cabecas/rinoceronte_frente.png"),
    verso: require("../../assets/cabecas/rinoceronte_verso.png"),
  },
  "chapeu-chopper": {
    frente: require("../../assets/cabecas/chapeu_chopper_frente.png"),
    verso: require("../../assets/cabecas/chapeu_chopper_verso.png"),
  },
  "chapeu-palha": {
    frente: require("../../assets/cabecas/chapeu_palha_luffy_frente.png"),
    verso: require("../../assets/cabecas/chapeu_palha_luffy_verso.png"),
  },
};

const AJUSTES_CABECA: Record<string, AjusteCabeca> = {
  bone: AJUSTE_CHAPEU,
  "chapeu-chopper": AJUSTE_CHAPEU,
  "chapeu-palha": AJUSTE_CHAPEU,
};

export const CABECAS: OpcaoCabeca[] = [
  ...doTipo("cabeca", "Cabeça ").map((c) => ({
    ...c,
    imagens: IMAGENS_CABECA[c.id],
    ajuste: AJUSTES_CABECA[c.id],
  })),
  // Não vem por nível: é ganha ao abandonar um treino (ver frango.ts)
  { id: "frango", nome: "Frango", nivel: 1, imagens: IMAGENS_CABECA.frango },
];

export function cabecaPorId(id: string | null): OpcaoCabeca | undefined {
  return CABECAS.find((c) => c.id === id);
}

// ---------- Títulos ----------

export type Titulo = {
  id: string;
  nome: string;
  nivel: number;
};

export const TITULOS: Titulo[] = doTipo("titulo", "Título ");

export function tituloDoNivel(nivel: number): Titulo {
  // A lista está em ordem de nível: o último liberado é o título atual
  const liberados = TITULOS.filter((t) => t.nivel <= nivel);
  return liberados[liberados.length - 1] ?? TITULOS[0];
}

// ---------- Frases ----------

const FRASES_BASE = [
  "Parabéns!!",
  "Mandou bem!",
  "Missão cumprida!",
  "Arrasou!",
  "Que treino!",
  "Orgulho de você!",
  "Foco total!",
  "É isso aí!",
];

const FRASES: Record<string, string[]> = {
  animo: ["Cada série conta!", "Constância vence!", "Mais um dia vencido!", "Você não desistiu!"],
  foco: ["Mente forte!", "Um passo de cada vez!", "Treino feito, cabeça leve!", "Rotina é poder!"],
  forca: ["Monstro!", "Nível bruto!", "Esse é o caminho!", "Ferro pago!"],
  garra: ["Sem moleza!", "Suor bem investido!", "Hoje foi dia de garra!", "Pesado e firme!"],
  resistencia: ["Fôlego de campeão!", "Aguentou firme!", "Resistência é tudo!", "Mais forte que ontem!"],
  lenda: ["Lendário!", "Imparável!", "Ninguém te segura!", "Disciplina é tudo!"],
  imortal: ["Inabalável!", "Seu nome é constância!", "Anos de ferro!", "Respeito total!"],
  gloria: ["Glória eterna!", "Você é o exemplo!", "No topo da montanha!", "Mestre da disciplina!"],
};

export function frasesDisponiveis(nivel: number): string[] {
  return [
    ...FRASES_BASE,
    ...RECOMPENSAS.filter((x) => x.tipo === "frase" && x.nivel <= nivel).flatMap(
      (x) => FRASES[x.id] ?? [],
    ),
  ];
}