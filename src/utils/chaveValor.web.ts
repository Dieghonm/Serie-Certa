export function ler(chave: string): string | null {
  return typeof localStorage === "undefined" ? null : localStorage.getItem(chave);
}

export function gravar(chave: string, valor: string): void {
  localStorage.setItem(chave, valor);
}