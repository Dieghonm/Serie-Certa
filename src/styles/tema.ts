export const cores = {
  primaria: "#FF7A45",
  primariaClara: "rgba(255, 122, 69, 0.18)",
  textoSobrePrimaria: "#0B0F14",

  // Transparente: o fundo (imagem) aparece por trás das telas
  fundo: "transparent",
  // Cor sólida do header e da base da imagem
  fundoBase: "#0B0F14",

  // Camadas translúcidas (efeito vidro)
  cartao: "rgba(16, 22, 30, 0.72)",
  superficie: "rgba(255, 255, 255, 0.07)",
  borda: "rgba(255, 255, 255, 0.12)",

  // Para popups, que precisam ser opacos
  cartaoSolido: "#131A22",

  texto: "#F5F7FA",
  textoSecundario: "#A3AEBD",

  perigo: "#F0566A",
  perigoClaro: "rgba(240, 86, 106, 0.14)",
  textoSobrePerigo: "#FFFFFF",
  
  azul: "#4DA8FF",
  azulClaro: "rgba(77, 168, 255, 0.18)",
} as const;

export const espacamentos = {
  pequeno: 8,
  medio: 16,
  grande: 24,
} as const;

export const raios = {
  pequeno: 8,
  medio: 14,
  grande: 20,
  pilula: 999,
} as const;