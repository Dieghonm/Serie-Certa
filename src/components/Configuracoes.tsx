import { useEffect, useState, type ReactNode } from "react";
import { Modal, Pressable, ScrollView, Text, View } from "react-native";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { Botao } from "@/components/Botao";
import { Seletor } from "@/components/Seletor";
import { lerXpTotal } from "@/gamificacao/armazenamento";
import { calcularNivel } from "@/gamificacao/nivel";
import { estaDesbloqueada, nivelDaRecompensa } from "@/gamificacao/recompensas";
import { useEstilosConfiguracoes } from "@/styles/components/configuracoes";
import { FUNDOS, useFundo, type Fundo } from "@/styles/fundos";
import { PALETAS, useTema, type Cores } from "@/styles/tema";
import { salvarFundo, salvarTema } from "@/utils/preferencias";

type Aba = "fundos" | "paletas";

const ABAS: { valor: Aba; rotulo: string }[] = [
  { valor: "fundos", rotulo: "Fundos" },
  { valor: "paletas", rotulo: "Paletas" },
];

function PreviaPaleta({ cores }: { cores: Cores }) {
  const estilos = useEstilosConfiguracoes();

  return (
    <View style={[estilos.previa, { backgroundColor: cores.header }]}>
      <View style={[estilos.pontoPrevia, { backgroundColor: cores.destaqueHeader }]} />
    </View>
  );
}

function PreviaFundo({ fundo }: { fundo: Fundo }) {
  const estilos = useEstilosConfiguracoes();

  if (fundo.imagem !== undefined) {
    return <Image source={fundo.imagem} style={estilos.previa} contentFit="cover" />;
  }
  if (fundo.degrade !== undefined) {
    return <LinearGradient colors={fundo.degrade} style={estilos.previa} />;
  }
  return <View style={estilos.previa} />;
}

type PropsItem = {
  nome: string;
  previa: ReactNode;
  selecionado: boolean;
  bloqueado: boolean;
  nivelNecessario: number;
  onPress: () => void;
};

function ItemOpcao({
  nome,
  previa,
  selecionado,
  bloqueado,
  nivelNecessario,
  onPress,
}: PropsItem) {
  const estilos = useEstilosConfiguracoes();
  const info = bloqueado
    ? `🔒 Nível ${nivelNecessario}`
    : selecionado
      ? "Em uso"
      : "Toque para usar";

  return (
    <Pressable
      onPress={bloqueado ? undefined : onPress}
      disabled={bloqueado}
      accessibilityRole="button"
      accessibilityState={{ selected: selecionado, disabled: bloqueado }}
      style={[
        estilos.item,
        selecionado && estilos.itemSelecionado,
        bloqueado && estilos.itemBloqueado,
      ]}
    >
      {previa}
      <View style={estilos.textos}>
        <Text style={estilos.nome}>{nome}</Text>
        <Text style={[estilos.info, selecionado && estilos.infoAtiva]}>{info}</Text>
      </View>
      {selecionado && <Text style={estilos.marca}>✓</Text>}
    </Pressable>
  );
}

type Props = {
  visivel: boolean;
  onFechar: () => void;
};

export function Configuracoes({ visivel, onFechar }: Props) {
  const estilos = useEstilosConfiguracoes();
  const { nome: paletaAtual } = useTema();
  const fundoAtual = useFundo();
  const [aba, setAba] = useState<Aba>("fundos");
  const [nivel, setNivel] = useState(1);

  useEffect(() => {
    if (!visivel) return;
    let ativo = true;
    lerXpTotal().then((xp) => {
      if (ativo) setNivel(calcularNivel(xp).nivel);
    });
    return () => {
      ativo = false;
    };
  }, [visivel]);

  return (
    <Modal
      visible={visivel}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onFechar}
    >
      <Pressable style={estilos.fundo} onPress={onFechar}>
        <Pressable style={estilos.cartao} onPress={() => {}}>
          <Text style={estilos.titulo}>Configurações</Text>

          <Seletor opcoes={ABAS} valor={aba} onMudar={setAba} />

          <Text style={estilos.dica}>
            Novos fundos e paletas são liberados ao subir de nível. Veja o próximo
            prêmio no Perfil.
          </Text>

          <ScrollView
            style={estilos.lista}
            contentContainerStyle={estilos.listaConteudo}
          >
            {aba === "fundos"
              ? FUNDOS.map((f) => (
                  <ItemOpcao
                    key={f.id}
                    nome={f.nome}
                    previa={<PreviaFundo fundo={f} />}
                    selecionado={f.id === fundoAtual.id}
                    bloqueado={!estaDesbloqueada("fundo", f.id, nivel)}
                    nivelNecessario={nivelDaRecompensa("fundo", f.id)}
                    onPress={() => salvarFundo(f.id)}
                  />
                ))
              : PALETAS.map((p) => (
                  <ItemOpcao
                    key={p.id}
                    nome={p.nome}
                    previa={<PreviaPaleta cores={p.cores} />}
                    selecionado={p.id === paletaAtual}
                    bloqueado={!estaDesbloqueada("paleta", p.id, nivel)}
                    nivelNecessario={nivelDaRecompensa("paleta", p.id)}
                    onPress={() => salvarTema(p.id)}
                  />
                ))}
          </ScrollView>

          <Botao titulo="Fechar" variante="secundario" onPress={onFechar} />
        </Pressable>
      </Pressable>
    </Modal>
  );
}