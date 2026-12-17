export function formatarNumero(valor: number): string {
  const inteiro = Math.round(valor);
  const sinal = inteiro < 0 ? "-" : "";
  return sinal + String(Math.abs(inteiro)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}