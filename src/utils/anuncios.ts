import { TurboModuleRegistry } from "react-native";

export const temAnuncios =
  TurboModuleRegistry.get("RNGoogleMobileAdsModule") != null;

export function iniciarAnuncios() {
  if (!temAnuncios) return;
  import("react-native-google-mobile-ads").then(({ default: mobileAds }) => {
    mobileAds().initialize();
  });
}