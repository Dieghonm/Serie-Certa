import { useEffect, useState } from "react";
import { Modal, Platform, Pressable, Text, View } from "react-native";
import { router, usePathname } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Configuracoes } from "@/components/Configuracoes";
import { IconeNivel } from "@/components/IconeNivel";
import { lerXpTotal } from "@/gamificacao/armazenamento";
import { calcularNivel } from "@/gamificacao/nivel";
import { tituloDoNivel } from "@/gamificacao/recompensas";
import { useEstilosMenuCabecalho } from "@/styles/components/menuCabecalho";
import { formatarNumero } from "@/utils/numeros";

type Rota = "/" | "/perfil" | "/historico" | "/compartilhar" | "/contato";

type Item = {
  chave: string;
  rotulo: string;
  icone: string;
  rota: Rota | null;
};

const GRUPOS: Item[][] = [
  [
    { chave: "treinos", rotulo: "Treinos", icone: "🏋️", rota: "/" },
    { chave: "perfil", rotulo: "Perfil", icone: "👤", rota: "/perfil" },
    { chave: "historico", rotulo: "Histórico", icone: "📅", rota: "/historico" },
  ],
  [
    { chave: "compartilhar", rotulo: "Compartilhar", icone: "🔗", rota: "/compartilhar" },
    { chave: "contato", rotulo: "Contato", icone: "✉️", rota: "/contato" },
  ],
  [{ chave: "configuracoes", rotulo: "Configurações", icone: "⚙️", rota: null }],
];

export function MenuCabecalho() {
  const estilos = useEstilosMenuCabecalho();
  const [aberto, setAberto] = useState(false);
  const [config, setConfig] = useState(false);
  const [info, setInfo] = useState(() => calcularNivel(0));
  const caminho = usePathname();
  const insets = useSafeAreaInsets();
  const topo = insets.top + (Platform.OS === "ios" ? 44 : 56) + 4;

  useEffect(() => {
    if (!aberto) return;
    let ativo = true;
    lerXpTotal().then((xp) => {
      if (ativo) setInfo(calcularNivel(xp));
    });
    return () => {
      ativo = false;
    };
  }, [aberto]);

  function ir(rota: Rota) {
    setAberto(false);
    if (caminho !== rota) router.navigate(rota);
  }

  function abrirConfiguracoes() {
    setAberto(false);
    setTimeout(() => setConfig(true), Platform.OS === "ios" ? 350 : 0);
  }

  function aoPressionar(item: Item) {
    if (item.rota === null) {
      abrirConfiguracoes();
      return;
    }
    ir(item.rota);
  }

  return (
    <>
      <Pressable
        style={estilos.botao}
        onPress={() => setAberto(true)}
        hitSlop={6}
        accessibilityRole="button"
        accessibilityLabel="Abrir menu"
      >
        <Text style={estilos.textoBotao}>☰</Text>
      </Pressable>

      <Modal
        visible={aberto}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={() => setAberto(false)}
      >
        <Pressable
          style={[estilos.fundo, { paddingTop: topo }]}
          onPress={() => setAberto(false)}
        >
          <Pressable style={estilos.cartao} onPress={() => {}}>
            <View style={estilos.cabecalho}>
              <IconeNivel nivel={info.nivel} tamanho={44} />
              <View style={estilos.cabecalhoTextos}>
                <Text style={estilos.cabecalhoNivel}>{`Nível ${info.nivel}`}</Text>
                <Text style={estilos.cabecalhoXp}>
                  {`${tituloDoNivel(info.nivel).nome} · ${formatarNumero(info.xpTotal)} XP`}
                </Text>
              </View>
            </View>

            {GRUPOS.map((grupo, indice) => (
              <View key={indice}>
                <View style={estilos.divisor} />
                {grupo.map((item) => {
                  const ativo = item.rota !== null && caminho === item.rota;
                  return (
                    <Pressable
                      key={item.chave}
                      style={({ pressed }) => [
                        estilos.item,
                        ativo && estilos.itemAtivo,
                        pressed && estilos.itemPressionado,
                      ]}
                      onPress={() => aoPressionar(item)}
                      accessibilityRole="button"
                      accessibilityState={{ selected: ativo }}
                    >
                      <View style={[estilos.caixaIcone, ativo && estilos.caixaIconeAtiva]}>
                        <Text style={estilos.icone}>{item.icone}</Text>
                      </View>
                      <Text style={[estilos.textoItem, ativo && estilos.textoItemAtivo]}>
                        {item.rotulo}
                      </Text>
                      <Text style={[estilos.seta, ativo && estilos.textoItemAtivo]}>›</Text>
                    </Pressable>
                  );
                })}
              </View>
            ))}
          </Pressable>
        </Pressable>
      </Modal>

      <Configuracoes visivel={config} onFechar={() => setConfig(false)} />
    </>
  );
}