import { Text, useWindowDimensions, View } from "react-native";
import Body from "react-native-body-highlighter";
import { estilosMapaMuscular as estilos } from "@/styles/components/mapaMuscular";
import { Conclusao } from "@/types/treino";
import { EstadoMusculo, estadoDoMusculo, TODOS_MUSCULOS } from "@/utils/musculos";

const CORES: Record<EstadoMusculo, string> = {
  vermelho: "#E5484D",
  amarelo: "#F5C542",
  verde: "#3DBE7B",
};

const LEGENDA: { estado: EstadoMusculo; texto: string }[] = [
  { estado: "vermelho", texto: "Descansando" },
  { estado: "amarelo", texto: "Recuperando" },
  { estado: "verde", texto: "Pronto" },
];

export function MapaMuscular({ conclusoes }: { conclusoes: Conclusao[] }) {
  const { width } = useWindowDimensions();
  // Cada figura mede 200 × 400 na escala 1.
  const escala = Math.min(0.6, (width - 80) / 400);

  const dados = TODOS_MUSCULOS.map((slug) => ({
    slug,
    color: CORES[estadoDoMusculo(slug, conclusoes)],
  }));

  return (
    <View style={estilos.cartao}>
      <View style={estilos.figuras}>
        <Body data={dados} side="front" scale={escala} border="none" />
        <Body data={dados} side="back" scale={escala} border="none" />
      </View>

      <View style={estilos.legenda}>
        {LEGENDA.map(({ estado, texto }) => (
          <View key={estado} style={estilos.item}>
            <View style={[estilos.ponto, { backgroundColor: CORES[estado] }]} />
            <Text style={estilos.texto}>{texto}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}