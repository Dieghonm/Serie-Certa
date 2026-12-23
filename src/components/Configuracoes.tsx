import { useEffect, useState, type ReactNode } from "react";
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { Botao } from "@/components/Botao";
import { PadraoFundo } from "@/components/PadraoFundo";
import { Seletor } from "@/components/Seletor";
import { lerXpTotal } from "@/gamificacao/armazenamento";
import { BONECOS, CABECAS, type OpcaoCabeca } from "@/gamificacao/recompensas";
import { cabecaEspecial } from "@/gamificacao/especiais";
import { frangoDesbloqueado } from "@/gamificacao/frango";
import { calcularNivel } from "@/gamificacao/nivel";
import { estaDesbloqueada, nivelDaRecompensa } from "@/gamificacao/recompensas";
import { useEstilosConfiguracoes } from "@/styles/components/configuracoes";
import { FUNDOS, direcaoDegrade, useFundo, type Fundo } from "@/styles/fundos";
import { PALETAS, useTema } from "@/styles/tema";
import {
  salvarBoneco,
  salvarCabeca,
  salvarFundo,
  salvarTema,
  useBonecoSalvo,
  useCabecaSalva,
  useGenero,
} from "@/utils/preferencias";

type Aba = "fundos" | "paletas" | "bonecos" | "cabecas";

const ABAS: { valor: Aba; rotulo: string }[] = [
  { valor: "fundos", rotulo: "Fundos" },
  { valor: "paletas", rotulo: "Paletas" },
  { valor: "bonecos", rotulo: "Bonecos" },
  { valor: "cabecas", rotulo: "Cabeças" },
];

type PropsPreviaCores = {
  fundo: string;
  ponto: string;
};

function PreviaCores({ fundo, ponto }: PropsPreviaCores) {
  const estilos = useEstilosConfiguracoes();

  return (
    <View style={[estilos.previa, { backgroundColor: fundo }]}>
      <View style={[estilos.pontoPrevia, { backgroundColor: ponto }]} />
    </View>
  );
}

function PreviaFundo({ fundo }: { fundo: Fundo }) {
  const estilos = useEstilosConfiguracoes();

  if (fundo.imagem !== undefined) {
    return <Image source={fundo.imagem} style={estilos.previa} contentFit="cover" />;
  }

  return (
    <View style={estilos.previa}>
      {fundo.degrade !== undefined && (
        <LinearGradient
          colors={fundo.degrade}
          {...direcaoDegrade(fundo)}
          style={StyleSheet.absoluteFill}
        />
      )}
      {fundo.padrao !== undefined && (
        <PadraoFundo padrao={fundo.padrao} escala={0.45} />
      )}
    </View>
  );
}

function PreviaCabeca({ cabeca }: { cabeca: OpcaoCabeca }) {
  const estilos = useEstilosConfiguracoes();

  if (cabeca.imagens === undefined) {
    return (
      <View style={[estilos.previa, estilos.previaCabeca]}>
        <Text style={estilos.textoPrevia}>🙂</Text>
      </View>
    );
  }

  return (
    <Image
      source={cabeca.imagens.frente}
      style={[estilos.previa, estilos.previaCabeca]}
      contentFit="contain"
    />
  );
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
  const { nome: paletaAtual, coresBoneco } = useTema();
  const fundoAtual = useFundo();
  const bonecoAtual = useBonecoSalvo() ?? "padrao";
  const cabecaAtual = useCabecaSalva() ?? "padrao";
  const genero = useGenero();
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

  function itens() {
    if (aba === "fundos") {
      return FUNDOS.map((f) => (
        <ItemOpcao
          key={f.id}
          nome={f.nome}
          previa={<PreviaFundo fundo={f} />}
          selecionado={f.id === fundoAtual.id}
          bloqueado={!estaDesbloqueada("fundo", f.id, nivel)}
          nivelNecessario={nivelDaRecompensa("fundo", f.id)}
          onPress={() => salvarFundo(f.id)}
        />
      ));
    }

    if (aba === "paletas") {
      return PALETAS.map((p) => (
        <ItemOpcao
          key={p.id}
          nome={p.nome}
          previa={
            <PreviaCores fundo={p.cores.header} ponto={p.cores.destaqueHeader} />
          }
          selecionado={p.id === paletaAtual}
          bloqueado={!estaDesbloqueada("paleta", p.id, nivel)}
          nivelNecessario={nivelDaRecompensa("paleta", p.id)}
          onPress={() => salvarTema(p.id)}
        />
      ));
    }

    if (aba === "bonecos") {
      return BONECOS.map((b) => {
        const cores = b.cores ?? coresBoneco;
        return (
          <ItemOpcao
            key={b.id}
            nome={b.nome}
            previa={<PreviaCores fundo={cores.corpo} ponto={cores.cabelo} />}
            selecionado={b.id === bonecoAtual}
            bloqueado={!estaDesbloqueada("boneco", b.id, nivel)}
            nivelNecessario={nivelDaRecompensa("boneco", b.id)}
            onPress={() => salvarBoneco(b.id)}
          />
        );
      });
    }

    const especial = cabecaEspecial(genero);
    const cabecas = CABECAS.filter((c) => c.id !== "frango" || frangoDesbloqueado());

    return (especial ? [especial, ...cabecas] : cabecas).map((c) => (
      <ItemOpcao
        key={c.id}
        nome={c.nome}
        previa={<PreviaCabeca cabeca={c} />}
        selecionado={c.id === cabecaAtual}
        bloqueado={c !== especial && c.id !== "frango" && !estaDesbloqueada("cabeca", c.id, nivel)}
        nivelNecessario={nivelDaRecompensa("cabeca", c.id)}
        onPress={() => salvarCabeca(c.id)}
      />
    ));
  }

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
            Fundos, paletas, bonecos e cabeças novos são liberados ao subir de nível.
            Veja o próximo prêmio no Perfil.
          </Text>

          <ScrollView
            style={estilos.lista}
            contentContainerStyle={estilos.listaConteudo}
          >
            {itens()}
          </ScrollView>

          <Botao titulo="Fechar" variante="secundario" onPress={onFechar} />
        </Pressable>
      </Pressable>
    </Modal>
  );
}