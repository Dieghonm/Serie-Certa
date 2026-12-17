import { View } from "react-native";
import Svg, {
  Defs,
  LinearGradient as DegradeSvg,
  Rect,
  Stop,
} from "react-native-svg";
import type { CorNivel } from "@/gamificacao/icone";
import { useEstilosBarraNivel } from "@/styles/components/barraNivel";

const ID_DEGRADE = "degradeBarra";

type PropsPreenchimento = {
  cor: CorNivel;
  progresso: number;
};

function Preenchimento({ cor, progresso }: PropsPreenchimento) {
  const estilos = useEstilosBarraNivel();
  const largura = `${progresso * 100}%` as const;
  const degrade = cor.degrade;

  return (
    <View
      style={[
        estilos.preenchida,
        { width: largura, backgroundColor: cor.principal },
      ]}
    >
      {degrade !== undefined && (
        <Svg style={estilos.cobrir} width="100%" height="100%">
          <Defs>
            <DegradeSvg id={ID_DEGRADE} x1="0" y1="0" x2="1" y2="0">
              {degrade.map((c, i) => (
                <Stop key={c} offset={i / (degrade.length - 1)} stopColor={c} />
              ))}
            </DegradeSvg>
          </Defs>
          <Rect x="0" y="0" width="100%" height="100%" fill={`url(#${ID_DEGRADE})`} />
        </Svg>
      )}
      <View style={estilos.brilho} />
    </View>
  );
}

type Props = {
  cor: CorNivel;
  progresso: number;
};

export function BarraProgressoNivel({ cor, progresso }: Props) {
  const estilos = useEstilosBarraNivel();

  return (
    <View style={estilos.barra}>
      <Preenchimento cor={cor} progresso={progresso} />
    </View>
  );
}