export type Titulo = {
  id: string;
  nome: string;
  nivel: number;
};

export const TITULOS: Titulo[] = [
  { id: "iniciante", nome: "Iniciante", nivel: 1 },
  { id: "constante", nome: "Constante", nivel: 5 },
  { id: "dedicado", nome: "Dedicado", nivel: 10 },
  { id: "maquina", nome: "Máquina", nivel: 20 },
  { id: "imbativel", nome: "Imbatível", nivel: 35 },
  { id: "mestre", nome: "Mestre", nivel: 50 },
  { id: "lenda", nome: "Lenda", nivel: 75 },
  { id: "lenda-viva", nome: "Lenda Viva", nivel: 100 },
];

export function tituloDoNivel(nivel: number): Titulo {
  return TITULOS.filter((t) => t.nivel <= nivel).reduce(
    (melhor, atual) => (atual.nivel >= melhor.nivel ? atual : melhor),
    TITULOS[0],
  );
}