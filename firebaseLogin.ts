import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, initializeAuth } from "firebase/auth";
import { Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY || "AIzaSyDKSzfoHvTR4OePi9ISqkjtHHLcBP13704",
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN || "react-native-2006.firebaseapp.com",
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID || "react-native-2006",
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET || "react-native-2006.firebasestorage.app",
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "806321048604",
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID || "1:806321048604:web:8c5b4301f34e803dcd23d9"
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

let auth: any;

try {
  if (Platform.OS === "web") {
    auth = getAuth(app);
  } else {
    try {
      const { getReactNativePersistence } = require("firebase/auth/react-native");
      auth = initializeAuth(app, {
        persistence: getReactNativePersistence(AsyncStorage),
      });
    } catch {
      auth = getAuth(app);
    }
  }
} catch {
  auth = getAuth(app);
}

export { auth };
export const db = getFirestore(app);
export const storage = getStorage(app);