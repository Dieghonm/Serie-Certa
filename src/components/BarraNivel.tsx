import { Text, View } from "react-native";
import { LinearGradient as Degrade } from "expo-linear-gradient";
import Svg, {
  Defs,
  LinearGradient as DegradeSvg,
  Rect,
  Stop,
} from "react-native-svg";
import { IconeNivel } from "@/components/IconeNivel";
import { corDoNivel, type CorNivel } from "@/gamificacao/icone";
import type { InfoNivel } from "@/gamificacao/nivel";
import type { ProgressoSemana } from "@/gamificacao/progressoSemana";
import { useEstilosBarraNivel } from "@/styles/components/barraNivel";
import { useTema } from "@/styles/tema";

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

type PropsPontos = {
  cor: CorNivel;
  feitos: number;
  meta: number;
};

function PontosSemana({ cor, feitos, meta }: PropsPontos) {
  const estilos = useEstilosBarraNivel();

  return (
    <View style={estilos.pontos}>
      {Array.from({ length: meta }, (_, i) => (
        <View
          key={i}
          style={[
            estilos.ponto,
            i < feitos && {
              backgroundColor: cor.principal,
              borderColor: cor.principal,
            },
          ]}
        />
      ))}
    </View>
  );
}

function legendaDaSemana(semana: ProgressoSemana): string {
  const base = semana.metaCumprida
    ? "Meta da semana cumprida"
    : `${semana.diasNaSemana}/${semana.meta} esta semana`;
  const seguidas = semana.semanasSeguidas;
  if (seguidas === 0) return base;
  return `${base} · ${seguidas} ${seguidas === 1 ? "semana seguida" : "semanas seguidas"}`;
}

type Props = {
  info: InfoNivel;
  semana?: ProgressoSemana;
};

export function BarraNivel({ info, semana }: Props) {
  const estilos = useEstilosBarraNivel();
  const { cores } = useTema();
  const cor = corDoNivel(info.nivel);
  const textoXp = info.maximo
    ? "MÁXIMO"
    : `${info.xpNoNivel} / ${info.xpNecessario} XP`;

  return (
    <Degrade
      colors={[`${cor.principal}38`, cores.cartao] as const}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[estilos.container, { borderColor: `${cor.principal}66` }]}
      accessibilityRole="progressbar"
      accessibilityLabel={`Nível ${info.nivel}, ${textoXp}`}
    >
      <View style={estilos.linhaTopo}>
        <View style={estilos.iconeCaixa}>
          <View style={[estilos.halo, { backgroundColor: `${cor.principal}2B` }]} />
          <IconeNivel nivel={info.nivel} tamanho={64} />
        </View>

        <View style={estilos.lado}>
          <View style={estilos.cabecalho}>
            <Text style={estilos.nivel}>{`Nível ${info.nivel}`}</Text>
            <Text style={estilos.xp}>{textoXp}</Text>
          </View>
          <View style={estilos.barra}>
            <Preenchimento cor={cor} progresso={info.progresso} />
          </View>
        </View>
      </View>

      {semana !== undefined && (
        <View style={estilos.rodape}>
          <PontosSemana
            cor={cor}
            feitos={Math.min(semana.diasNaSemana, semana.meta)}
            meta={semana.meta}
          />
          <Text style={estilos.legenda}>{legendaDaSemana(semana)}</Text>
        </View>
      )}
    </Degrade>
  );
}