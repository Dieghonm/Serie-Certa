import { chaveDia } from "@/utils/datas";

function paraData(chave: string): Date {
  const [ano, mes, dia] = chave.split("-").map(Number);
  return new Date(ano, mes - 1, dia, 12);
}

function paraChave(data: Date): string {
  return chaveDia(data.getFullYear(), data.getMonth(), data.getDate());
}

export function inicioDaSemana(chave: string): string {
  const data = paraData(chave);
  data.setDate(data.getDate() - ((data.getDay() + 6) % 7));
  return paraChave(data);
}

export function semanaAnterior(inicioSemana: string): string {
  const data = paraData(inicioSemana);
  data.setDate(data.getDate() - 7);
  return paraChave(data);
}

export function diasPorSemana(datas: string[]): Map<string, number> {
  const porSemana = new Map<string, number>();
  for (const dia of new Set(datas)) {
    const semana = inicioDaSemana(dia);
    porSemana.set(semana, (porSemana.get(semana) ?? 0) + 1);
  }
  return porSemana;
}