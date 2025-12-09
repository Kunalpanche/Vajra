import 'dotenv/config';

export default {
  expo: {
    name: "Vajra",
    slug: "Vajra",
    version: "1.0.0",
    orientation: "portrait",
    icon: "./assets/icon.png",
    userInterfaceStyle: "light",
    newArchEnabled: true,

    splash: {
      image: "./assets/splash-icon.png",
      resizeMode: "contain",
      backgroundColor: "#ffffff"
    },

    ios: {
      supportsTablet: true
    },

    android: {
      adaptiveIcon: {
        foregroundImage: "./assets/adaptive-icon.png",
        backgroundColor: "#ffffff"
      },
      edgeToEdgeEnabled: true
    },

    web: {
      favicon: "./assets/favicon.png"
    },

    extra: {
      deviceId: process.env.EXPO_PUBLIC_DEVICE_ID,
      tbUrl: process.env.EXPO_PUBLIC_TB_URL,
      token: process.env.EXPO_PUBLIC_TOKEN
    }
  }
};
