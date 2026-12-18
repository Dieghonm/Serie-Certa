import { Pressable, Text, View } from "react-native";
import { LinearGradient as Degrade } from "expo-linear-gradient";
import { BarraProgressoNivel } from "@/components/BarraProgressoNivel";
import { IconeNivel } from "@/components/IconeNivel";
import { corDoNivel, type CorNivel } from "@/gamificacao/icone";
import type { InfoNivel } from "@/gamificacao/nivel";
import type { ProgressoSemana } from "@/gamificacao/progressoSemana";
import { useEstilosBarraNivel } from "@/styles/components/barraNivel";
import { useTema } from "@/styles/tema";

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

function legendaDaSemana(semana: ProgressoSemana, escudos: number): string {
  const base = semana.metaCumprida
    ? "Meta da semana cumprida"
    : `${semana.diasNaSemana}/${semana.meta} esta semana`;
  const seguidas = semana.semanasSeguidas;
  const sequencia =
    seguidas === 0
      ? base
      : `${base} · ${seguidas} ${seguidas === 1 ? "semana seguida" : "semanas seguidas"}`;
  return escudos > 0 ? `${sequencia} · 🛡️ ${escudos}` : sequencia;
}

type Props = {
  info: InfoNivel;
  semana?: ProgressoSemana;
  escudos?: number;
  onPress?: () => void;
};

export function BarraNivel({ info, semana, escudos = 0, onPress }: Props) {
  const estilos = useEstilosBarraNivel();
  const { cores } = useTema();
  const cor = corDoNivel(info.nivel);
  const textoXp = info.maximo
    ? "MÁXIMO"
    : `${info.xpNoNivel} / ${info.xpNecessario} XP`;

  return (
    <Pressable
      onPress={onPress}
      disabled={onPress === undefined}
      accessibilityRole={onPress === undefined ? "progressbar" : "button"}
      accessibilityLabel={`Nível ${info.nivel}, ${textoXp}`}
      accessibilityHint={onPress === undefined ? undefined : "Abre o perfil"}
      style={({ pressed }) => [pressed && { opacity: 0.9 }]}
    >
      <Degrade
        colors={[`${cor.principal}38`, cores.cartao] as const}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[estilos.container, { borderColor: `${cor.principal}66` }]}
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
            <BarraProgressoNivel cor={cor} progresso={info.progresso} />
          </View>
        </View>

        {semana !== undefined && (
          <View style={estilos.rodape}>
            <PontosSemana
              cor={cor}
              feitos={Math.min(semana.diasNaSemana, semana.meta)}
              meta={semana.meta}
            />
            <Text style={estilos.legenda}>{legendaDaSemana(semana, escudos)}</Text>
          </View>
        )}
      </Degrade>
    </Pressable>
  );
}