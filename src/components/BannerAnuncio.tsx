import { Platform, View } from "react-native";
import { useEstilosPopupExercicio } from "@/styles/components/popupExercicio";
import { temAnuncios } from "@/utils/anuncios";

const BLOCO_ANDROID = "ca-app-pub-7575632514010930~1069962407";
const BLOCO_IOS = "ca-app-pub-7575632514010930~7990768982";

export function BannerAnuncio() {
  const estilos = useEstilosPopupExercicio();
  if (!temAnuncios) return null;

  const { BannerAd, BannerAdSize, TestIds } =
    require("react-native-google-mobile-ads") as typeof import("react-native-google-mobile-ads");

  const bloco = Platform.OS === "ios" ? BLOCO_IOS : BLOCO_ANDROID;

  return (
    <View style={estilos.banner}>
      <BannerAd
        unitId={__DEV__ || !bloco ? TestIds.BANNER : bloco}
        size={BannerAdSize.BANNER}
        onAdFailedToLoad={(erro) => console.log("Erro no banner:", erro)}
      />
    </View>
  );
}