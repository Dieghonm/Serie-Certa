import { Text, View } from "react-native";
import { useEstilosPopupExercicio } from "@/styles/components/popupExercicio";

// Troque o conteúdo deste componente pelo banner real da sua rede de anúncios.
export function BannerAnuncio() {
  const estilos = useEstilosPopupExercicio();
  return (
    <View style={estilos.banner} accessibilityLabel="Espaço de anúncio">
      <Text style={estilos.textoBanner}>Anúncio</Text>
    </View>
  );
}

// import { Platform, Text, View } from "react-native";
// import { useEstilosPopupExercicio } from "@/styles/components/popupExercicio";

// export function BannerAnuncio() {
//   const estilos = useEstilosPopupExercicio();

//   // Na Web, mantém o espaço reservado sem importar o SDK nativo
//   if (Platform.OS === "web") {
//     return (
//       <View style={estilos.banner} accessibilityLabel="Espaço de anúncio">
//         <Text style={estilos.textoBanner}>Anúncio</Text>
//       </View>
//     );
//   }

//   // No Android e iOS, carrega o módulo nativo sob demanda
//   const {
//     BannerAd,
//     BannerAdSize,
//     TestIds,
//   } = require("react-native-google-mobile-ads") as typeof import("react-native-google-mobile-ads");

//   const adUnitId = __DEV__
//     ? TestIds.ADAPTIVE_BANNER
//     : Platform.select({
//         android: "ca-app-pub-SEU_ID/SEU_BLOCO_ANDROID",
//         ios: "ca-app-pub-SEU_ID/SEU_BLOCO_IOS",
//       })!;

//   return (
//     <View style={estilos.banner} accessibilityLabel="Espaço de anúncio">
//       <BannerAd
//         unitId={adUnitId}
//         size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
//         onAdFailedToLoad={(erro) => {
//           console.log("Erro ao carregar banner:", erro);
//         }}
//       />
//     </View>
//   );
// }
