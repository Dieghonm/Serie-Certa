import Constants from "expo-constants";
import * as Device from "expo-device";
import { Platform } from "react-native";

export const EMAIL_CONTATO = "duo.estudio.teck@gmail.com";

const WEBHOOK = "https://discord.com/api/webhooks/1582045770301833327/UQltqzYHK_kjynjcdg0MQVqPIMYKnHLwpqUr27lmfceO9cCrcDxPDhKVMvlix2qhpghI";
export type DadosContato = {
  nome: string;
  titulo: string;
  mensagem: string;
};

export type ResultadoEnvio = "ok" | "limite" | "erro" | "sem-configuracao";

function dois(n: number): string {
  return String(n).padStart(2, "0");
}

function formatarDataHora(d: Date): string {
  const data = `${dois(d.getDate())}/${dois(d.getMonth() + 1)}/${d.getFullYear()}`;
  const hora = `${dois(d.getHours())}:${dois(d.getMinutes())}:${dois(d.getSeconds())}`;
  return `${data} às ${hora}`;
}

function opcoesRegionais(): { idioma?: string; fuso?: string } {
  try {
    const { locale, timeZone } = Intl.DateTimeFormat().resolvedOptions();
    return { idioma: locale, fuso: timeZone };
  } catch {
    return {};
  }
}

function campo(name: string, valor: string | null | undefined, inline = true) {
  const texto = valor !== null && valor !== undefined && valor.trim() !== "" ? valor.trim() : "—";
  return { name, value: texto.slice(0, 1000), inline };
}

export async function enviarContato(dados: DadosContato): Promise<ResultadoEnvio> {
  if (!WEBHOOK) return "sem-configuracao";

  const agora = new Date();
  const versao = Constants.expoConfig?.version ?? "?";
  const aparelho = [Device.manufacturer, Device.modelName].filter(Boolean).join(" ");
  const sistema = [Device.osName ?? Platform.OS, Device.osVersion].filter(Boolean).join(" ");
  const { idioma, fuso } = opcoesRegionais();

  const corpo = {
    username: "Série Certa",
    allowed_mentions: { parse: [] },
    embeds: [
      {
        title: dados.titulo.slice(0, 250),
        description: dados.mensagem.slice(0, 4000),
        color: 0xff7a45,
        timestamp: agora.toISOString(),
        fields: [
          campo("Nome", dados.nome),
          campo("Data e hora", formatarDataHora(agora)),
          campo("Aparelho", aparelho),
          campo("Sistema", sistema),
          campo("Versão do app", versao),
          campo("Executando em", Device.isDevice ? "Aparelho real" : "Emulador"),
          campo("Idioma", idioma),
          campo("Fuso horário", fuso),
        ],
        footer: { text: `Série Certa v${versao}` },
      },
    ],
  };

  const controle = new AbortController();
  const limite = setTimeout(() => controle.abort(), 15000);

  try {
    const resposta = await fetch(WEBHOOK, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(corpo),
      signal: controle.signal,
    });
    if (resposta.ok) return "ok";
    if (resposta.status === 429) return "limite";
    return "erro";
  } catch {
    return "erro";
  } finally {
    clearTimeout(limite);
  }
}