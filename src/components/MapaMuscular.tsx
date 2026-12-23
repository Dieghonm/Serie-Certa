import { Text, useWindowDimensions, View } from "react-native";
import Body, { type ExtendedBodyPart, type Slug } from "react-native-body-highlighter";
import { Image } from "expo-image";
import { AJUSTE_PADRAO, type OpcaoCabeca } from "@/gamificacao/recompensas";
import { cabecaEmUso } from "@/gamificacao/especiais";
import { useEstilosMapaMuscular } from "@/styles/components/mapaMuscular";
import { useCoresBoneco } from "@/styles/boneco";
import { Conclusao } from "@/types/treino";
import {
  ALTURA_BASE,
  LARGURA_BASE,
  retanguloDaCabeca,
  type Lado,
} from "@/utils/geometriaCabeca";
import { EstadoMusculo, estadoDoMusculo, TODOS_MUSCULOS } from "@/utils/musculos";
import { useCabecaSalva, useGenero, type Genero } from "@/utils/preferencias";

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

const OCULTAS: Slug[] = ["head", "hair"];

type PropsFigura = {
  dados: ExtendedBodyPart[];
  lado: Lado;
  genero: Genero;
  escala: number;
  cabeca: OpcaoCabeca | undefined;
};

function Figura({ dados, lado, genero, escala, cabeca }: PropsFigura) {
  const estilos = useEstilosMapaMuscular();
  const imagens = cabeca?.imagens;
  const imagem =
    imagens === undefined ? undefined : lado === "front" ? imagens.frente : imagens.verso;
  const ajuste = cabeca?.ajuste ?? AJUSTE_PADRAO;
  const retangulo = retanguloDaCabeca(genero, lado, escala);

  return (
    <View style={{ width: LARGURA_BASE * escala, height: ALTURA_BASE * escala }}>
      <Body
        data={dados}
        gender={genero}
        side={lado}
        scale={escala}
        border="none"
        hiddenParts={imagem === undefined ? undefined : OCULTAS}
      />
      {imagem !== undefined && (
        <View pointerEvents="none" style={[estilos.sobreposicao, retangulo]}>
          <Image
            source={imagem}
            style={[
              estilos.imagemCabeca,
              {
                transform: [
                  { translateY: ajuste.deslocamentoY * retangulo.height },
                  { scale: ajuste.escala },
                ],
              },
            ]}
            contentFit="contain"
          />
        </View>
      )}
    </View>
  );
}

export function MapaMuscular({ conclusoes }: { conclusoes: Conclusao[] }) {
  const estilos = useEstilosMapaMuscular();
  const coresBoneco = useCoresBoneco();
  const { width } = useWindowDimensions();
  const genero = useGenero();
  const cabeca = cabecaEmUso(useCabecaSalva(), genero);
  const escala = Math.min(0.6, (width - 80) / 400);

  const neutras = ["head", "neck", "hands", "knees", "ankles", "feet"] as const;

  const dados: ExtendedBodyPart[] = [
    ...TODOS_MUSCULOS.map((slug) => ({
      slug,
      color: CORES[estadoDoMusculo(slug, conclusoes)],
    })),
    ...neutras.map((slug) => ({ slug, color: coresBoneco.corpo })),
    { slug: "hair" as const, color: coresBoneco.cabelo },
  ];

  return (
    <View style={estilos.cartao}>
      <View style={estilos.figuras}>
        <Figura dados={dados} lado="front" genero={genero} escala={escala} cabeca={cabeca} />
        <Figura dados={dados} lado="back" genero={genero} escala={escala} cabeca={cabeca} />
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