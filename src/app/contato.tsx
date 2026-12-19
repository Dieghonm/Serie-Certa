import { useRef, useState } from "react";
import { Linking, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { Botao } from "@/components/Botao";
import { EMAIL_CONTATO, enviarContato } from "@/utils/contato";
import { useEstilosContato } from "@/styles/telas/contato";
import { useTema } from "@/styles/tema";
import { avisar } from "@/utils/popup"

const ESPERA_MS = 30000;
const MAX_MENSAGEM = 1500;

export default function Contato() {
  const estilos = useEstilosContato();
  const { cores } = useTema();
  const [nome, setNome] = useState("");
  const [titulo, setTitulo] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [enviando, setEnviando] = useState(false);
  const ultimoEnvio = useRef(0);

  async function enviar() {
    if (enviando) return;

    const dados = {
      nome: nome.trim(),
      titulo: titulo.trim(),
      mensagem: mensagem.trim(),
    };

    if (dados.nome === "" || dados.titulo === "" || dados.mensagem === "") {
      avisar("Atenção", "Preencha o nome, o título e a mensagem.");
      return;
    }
    if (Date.now() - ultimoEnvio.current < ESPERA_MS) {
      avisar("Aguarde", "Espere alguns segundos antes de enviar outra mensagem.");
      return;
    }

    setEnviando(true);
    const resultado = await enviarContato(dados);
    setEnviando(false);

    if (resultado === "ok") {
      ultimoEnvio.current = Date.now();
      setNome("");
      setTitulo("");
      setMensagem("");
      avisar("Mensagem enviada", "Obrigado pelo contato!");
      return;
    }

    const textos = {
      limite: "Estamos recebendo mensagens demais agora. Tente de novo em instantes.",
      "sem-configuracao": `O envio não está configurado neste aparelho. Escreva para ${EMAIL_CONTATO}.`,
      erro: "Não foi possível enviar. Verifique a conexão e tente de novo.",
    } as const;
    avisar("Não enviado", textos[resultado]);
  }

  function abrirEmail() {
    Linking.openURL(`mailto:${EMAIL_CONTATO}`).catch(() => {});
  }

  return (
    <ScrollView
      style={estilos.area}
      contentContainerStyle={estilos.conteudo}
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
    >
      <Text style={estilos.intro}>
        Sugestões, dúvidas ou problemas? Mande uma mensagem.
      </Text>

      <Text style={estilos.rotulo}>Nome</Text>
      <TextInput
        style={estilos.campo}
        value={nome}
        onChangeText={setNome}
        placeholder="Seu nome"
        placeholderTextColor={cores.textoSecundario}
        maxLength={60}
        autoCapitalize="words"
      />

      <Text style={estilos.rotulo}>Título</Text>
      <TextInput
        style={estilos.campo}
        value={titulo}
        onChangeText={setTitulo}
        placeholder="Assunto da mensagem"
        placeholderTextColor={cores.textoSecundario}
        maxLength={100}
      />

      <Text style={estilos.rotulo}>Mensagem</Text>
      <TextInput
        style={[estilos.campo, estilos.campoMensagem]}
        value={mensagem}
        onChangeText={setMensagem}
        placeholder="Escreva aqui"
        placeholderTextColor={cores.textoSecundario}
        maxLength={MAX_MENSAGEM}
        multiline
        textAlignVertical="top"
      />
      <Text style={estilos.contador}>
        {mensagem.length}/{MAX_MENSAGEM}
      </Text>

      <Botao titulo={enviando ? "Enviando..." : "Enviar mensagem"} onPress={enviar} />

      <Text style={estilos.aviso}>
        Junto com a mensagem enviamos a data, a hora e dados básicos do aparelho
        (modelo, sistema e versão do app) para ajudar no suporte.
      </Text>

      <View style={estilos.rodape}>
        <Text style={estilos.rodapeRotulo}>Prefere e-mail?</Text>
        <Pressable onPress={abrirEmail} hitSlop={8} accessibilityRole="link">
          <Text style={estilos.email}>{EMAIL_CONTATO}</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}