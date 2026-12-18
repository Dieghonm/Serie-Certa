import { useEffect, useState } from "react";
import { Animated, Easing, Text, View } from "react-native";
import Svg, {
  Circle,
  Defs,
  G,
  LinearGradient,
  Path,
  Polygon,
  Rect,
  Stop,
} from "react-native-svg";
import {
  corDoNivel,
  formatoDoNivel,
  nivelBrilhante,
  type FormatoNivel,
} from "@/gamificacao/icone";
import { useEstilosIconeNivel } from "@/styles/components/iconeNivel";

const ID_DEGRADE = "degradeIcone";
const COR_BRILHO = "#FFD966";

const AJUSTE_TEXTO: Record<FormatoNivel, number> = {
  anilha: 0,
  haltere: 0,
  kettlebell: 0.13,
  escudo: -0.02,
  estrela: 0.05,
  trofeu: -0.17,
  chama: 0.2,
  coroa: 0.22,
  raio: 0,
  diamante: -0.08,
};

const ESCALA_TEXTO: Record<FormatoNivel, number> = {
  anilha: 1,
  haltere: 0.6,
  kettlebell: 0.9,
  escudo: 1,
  estrela: 0.75,
  trofeu: 0.7,
  chama: 0.8,
  coroa: 0.8,
  raio: 0.75,
  diamante: 0.8,
};

function pontosEstrela(pontas: number, externo: number, interno: number): string {
  const pontos: string[] = [];
  for (let i = 0; i < pontas * 2; i += 1) {
    const raio = i % 2 === 0 ? externo : interno;
    const angulo = (Math.PI * i) / pontas - Math.PI / 2;
    const x = 50 + raio * Math.cos(angulo);
    const y = 52 + raio * Math.sin(angulo);
    pontos.push(`${x.toFixed(2)},${y.toFixed(2)}`);
  }
  return pontos.join(" ");
}

const PONTOS_ESTRELA = pontosEstrela(5, 48, 27);

type PropsForma = {
  formato: FormatoNivel;
  preenchimento: string;
};

function Forma({ formato, preenchimento }: PropsForma) {
  switch (formato) {
    case "anilha":
      return (
        <>
          <Circle cx={50} cy={50} r={46} fill={preenchimento} />
          <Circle
            cx={50}
            cy={50}
            r={44}
            fill="none"
            stroke="rgba(255, 255, 255, 0.25)"
            strokeWidth={2}
          />
          <Circle
            cx={50}
            cy={50}
            r={37}
            fill="none"
            stroke="rgba(0, 0, 0, 0.22)"
            strokeWidth={3}
          />
        </>
      );
    case "haltere":
      return (
        <G>
          <Rect x={3} y={22} width={13} height={56} rx={5} fill={preenchimento} />
          <Rect x={16} y={30} width={9} height={40} rx={3} fill={preenchimento} />
          <Rect x={25} y={33} width={50} height={34} rx={5} fill={preenchimento} />
          <Rect x={75} y={30} width={9} height={40} rx={3} fill={preenchimento} />
          <Rect x={84} y={22} width={13} height={56} rx={5} fill={preenchimento} />
        </G>
      );
    case "kettlebell":
      return (
        <G>
          <Path
            d="M32 38 C32 4 68 4 68 38 L58 38 C58 16 42 16 42 38 Z"
            fill={preenchimento}
          />
          <Circle cx={50} cy={64} r={33} fill={preenchimento} />
        </G>
      );
    case "escudo":
      return (
        <Path
          d="M50 4 L88 18 V50 C88 74 70 90 50 97 C30 90 12 74 12 50 V18 Z"
          fill={preenchimento}
        />
      );
    case "estrela":
      return <Polygon points={PONTOS_ESTRELA} fill={preenchimento} />;
    case "trofeu":
      return (
        <G>
          <Path
            d="M24 6 H76 V36 C76 54 64 64 50 64 C36 64 24 54 24 36 Z"
            fill={preenchimento}
          />
          <Path
            d="M24 14 H10 V26 C10 38 18 44 26 46"
            fill="none"
            stroke={preenchimento}
            strokeWidth={6}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <Path
            d="M76 14 H90 V26 C90 38 82 44 74 46"
            fill="none"
            stroke={preenchimento}
            strokeWidth={6}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <Rect x={44} y={64} width={12} height={14} fill={preenchimento} />
          <Rect x={26} y={78} width={48} height={16} rx={5} fill={preenchimento} />
        </G>
      );
    case "chama":
      return (
        <Path
          d="M50 4 C58 26 82 38 82 62 C82 82 68 96 50 96 C32 96 18 82 18 62 C18 48 26 40 32 32 C34 42 40 46 44 46 C44 30 44 16 50 4 Z"
          fill={preenchimento}
        />
      );
    case "coroa":
      return (
        <Path d="M6 84 L6 28 L29 50 L50 12 L71 50 L94 28 L94 84 Z" fill={preenchimento} />
      );
    case "raio":
      return <Polygon points="58,2 20,54 45,54 38,98 82,42 56,42" fill={preenchimento} />;
    case "diamante":
      return (
        <>
          <Polygon points="26,8 74,8 96,36 50,94 4,36" fill={preenchimento} />
          <Path
            d="M4 36 H96 M26 8 L38 36 L50 94 L62 36 L74 8"
            fill="none"
            stroke="rgba(255, 255, 255, 0.3)"
            strokeWidth={2}
            strokeLinejoin="round"
          />
        </>
      );
  }
}

type Props = {
  nivel: number;
  tamanho?: number;
};

export function IconeNivel({ nivel, tamanho = 52 }: Props) {
  const estilos = useEstilosIconeNivel();
  const [pulso] = useState(() => new Animated.Value(0));

  const cor = corDoNivel(nivel);
  const formato = formatoDoNivel(nivel);
  const brilhante = nivelBrilhante(nivel);
  const degrade = cor.degrade;
  const texto = String(nivel);
  const tamanhoFonte =
    tamanho * (texto.length >= 3 ? 0.3 : 0.4) * ESCALA_TEXTO[formato];

  useEffect(() => {
    if (!brilhante) return;
    const animacao = Animated.loop(
      Animated.timing(pulso, {
        toValue: 1,
        duration: 1600,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      })
    );
    animacao.start();
    return () => animacao.stop();
  }, [brilhante, pulso]);

  return (
    <View style={[estilos.centro, { width: tamanho, height: tamanho }]}>
      {brilhante && (
        <Animated.View
          style={[
            estilos.halo,
            {
              width: tamanho,
              height: tamanho,
              backgroundColor: COR_BRILHO,
              opacity: pulso.interpolate({
                inputRange: [0, 1],
                outputRange: [0.55, 0],
              }),
              transform: [
                {
                  scale: pulso.interpolate({
                    inputRange: [0, 1],
                    outputRange: [1, 1.5],
                  }),
                },
              ],
            },
          ]}
        />
      )}

      <Svg width={tamanho} height={tamanho} viewBox="0 0 100 100">
        {degrade !== undefined && (
          <Defs>
            <LinearGradient
              id={ID_DEGRADE}
              gradientUnits="userSpaceOnUse"
              x1="0"
              y1="0"
              x2="100"
              y2="100"
            >
              {degrade.map((c, i) => (
                <Stop key={c} offset={i / (degrade.length - 1)} stopColor={c} />
              ))}
            </LinearGradient>
          </Defs>
        )}
        <Forma
          formato={formato}
          preenchimento={degrade === undefined ? cor.principal : `url(#${ID_DEGRADE})`}
        />
      </Svg>

      <View style={estilos.sobreposicao}>
        <Text
          style={[
            estilos.numero,
            {
              fontSize: tamanhoFonte,
              color: cor.textoSobre,
              marginTop: tamanho * AJUSTE_TEXTO[formato],
            },
            degrade !== undefined && estilos.sombraTexto,
          ]}
        >
          {texto}
        </Text>
      </View>
    </View>
  );
}