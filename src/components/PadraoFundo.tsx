import { StyleSheet } from "react-native";
import Svg, {
  Circle,
  Defs,
  Ellipse,
  G,
  Path,
  Pattern,
  Polygon,
  Rect,
} from "react-native-svg";
import type { PadraoFundo as Padrao } from "@/styles/fundos";

const LADO = 90;
const LADO_ESCOVADO = 4;

type PropsFigura = {
  cor: string;
  detalhe: string;
};

function Pata({ cor }: PropsFigura) {
  return (
    <>
      <Ellipse cx={0} cy={6} rx={9} ry={7.5} fill={cor} />
      <Circle cx={-11} cy={-6} r={4.2} fill={cor} />
      <Circle cx={-4} cy={-12} r={4.2} fill={cor} />
      <Circle cx={4} cy={-12} r={4.2} fill={cor} />
      <Circle cx={11} cy={-6} r={4.2} fill={cor} />
    </>
  );
}

function Osso({ cor }: PropsFigura) {
  return (
    <>
      <Rect x={-12} y={-3} width={24} height={6} rx={3} fill={cor} />
      <Circle cx={-12} cy={-4} r={4} fill={cor} />
      <Circle cx={-12} cy={4} r={4} fill={cor} />
      <Circle cx={12} cy={-4} r={4} fill={cor} />
      <Circle cx={12} cy={4} r={4} fill={cor} />
    </>
  );
}

function RostoGato({ cor, detalhe }: PropsFigura) {
  return (
    <>
      <Path d="M-14 -3 L-12 -17 L-2 -9 Z" fill={cor} />
      <Path d="M14 -3 L12 -17 L2 -9 Z" fill={cor} />
      <Ellipse cx={0} cy={0} rx={15} ry={12.5} fill={cor} />
      <Circle cx={-5.5} cy={-1} r={1.9} fill={detalhe} />
      <Circle cx={5.5} cy={-1} r={1.9} fill={detalhe} />
      <Path d="M-2 3 L2 3 L0 5.5 Z" fill={detalhe} />
      <Path
        d="M-8 4 L-18 2 M-8 6 L-18 8 M8 4 L18 2 M8 6 L18 8"
        stroke={cor}
        strokeWidth={1}
        strokeLinecap="round"
      />
    </>
  );
}

function RostoPorco({ cor, detalhe }: PropsFigura) {
  return (
    <>
      <Path d="M-13 -6 L-16 -17 L-5 -11 Z" fill={cor} />
      <Path d="M13 -6 L16 -17 L5 -11 Z" fill={cor} />
      <Ellipse cx={0} cy={0} rx={16} ry={13} fill={cor} />
      <Circle cx={-6.5} cy={-3} r={1.8} fill={detalhe} />
      <Circle cx={6.5} cy={-3} r={1.8} fill={detalhe} />
      <Ellipse cx={0} cy={4.5} rx={7.5} ry={5.2} fill={detalhe} />
      <Circle cx={-2.6} cy={4.5} r={1.3} fill={cor} />
      <Circle cx={2.6} cy={4.5} r={1.3} fill={cor} />
    </>
  );
}

function Tile({ tipo, cor, detalhe }: PropsFigura & { tipo: Padrao["tipo"] }) {
  switch (tipo) {
    case "cachorro":
      return (
        <>
          <G transform="translate(22 24) rotate(-20)">
            <Pata cor={cor} detalhe={detalhe} />
          </G>
          <G transform="translate(67 66) rotate(30)">
            <Osso cor={cor} detalhe={detalhe} />
          </G>
        </>
      );
    case "gato":
      return (
        <>
          <G transform="translate(22 24) rotate(-8)">
            <RostoGato cor={cor} detalhe={detalhe} />
          </G>
          <G transform="translate(67 66) rotate(8)">
            <RostoGato cor={cor} detalhe={detalhe} />
          </G>
        </>
      );
    case "porquinho":
      return (
        <>
          <G transform="translate(22 24) rotate(-8)">
            <RostoPorco cor={cor} detalhe={detalhe} />
          </G>
          <G transform="translate(67 66) rotate(8)">
            <RostoPorco cor={cor} detalhe={detalhe} />
          </G>
        </>
      );
    case "escovado":
      return <Rect x={0} y={0} width={LADO_ESCOVADO} height={1.2} fill={cor} />;
    case "vitreo":
      return null;
  }
}

function Vitreo({ padrao }: { padrao: Padrao }) {
  const o = padrao.opacidade;

  return (
    <Svg
      style={StyleSheet.absoluteFill}
      width="100%"
      height="100%"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      pointerEvents="none"
    >
      <Rect x={0} y={0} width={100} height={35} fill={padrao.cor} opacity={0.05 * o} />
      <Polygon points="20,0 45,0 15,100 -10,100" fill={padrao.cor} opacity={0.1 * o} />
      <Polygon points="55,0 62,0 32,100 25,100" fill={padrao.cor} opacity={0.14 * o} />
      <Polygon points="75,0 105,0 75,100 45,100" fill={padrao.cor} opacity={0.07 * o} />
      <Polygon points="88,0 92,0 62,100 58,100" fill={padrao.cor} opacity={0.12 * o} />
    </Svg>
  );
}

type Props = {
  padrao: Padrao;
  escala?: number;
};

export function PadraoFundo({ padrao, escala = 1 }: Props) {
  if (padrao.tipo === "vitreo") return <Vitreo padrao={padrao} />;

  const base = padrao.tipo === "escovado" ? LADO_ESCOVADO : LADO;
  const lado = base * escala;
  const id = `padrao-${padrao.tipo}-${Math.round(escala * 100)}`;

  return (
    <Svg
      style={StyleSheet.absoluteFill}
      width="100%"
      height="100%"
      pointerEvents="none"
    >
      <Defs>
        <Pattern id={id} width={lado} height={lado} patternUnits="userSpaceOnUse">
          <G scale={escala}>
            <Tile tipo={padrao.tipo} cor={padrao.cor} detalhe={padrao.detalhe} />
          </G>
        </Pattern>
      </Defs>
      <Rect
        x={0}
        y={0}
        width="100%"
        height="100%"
        fill={`url(#${id})`}
        opacity={padrao.opacidade}
      />
    </Svg>
  );
}