import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence, getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyBoovy-8ydaOAREk_nm5xlnH9RuVsNoDyw",
  authDomain: "event-app-f3497.firebaseapp.com",
  projectId: "event-app-f3497",
  storageBucket: "event-app-f3497.firebasestorage.app",
  messagingSenderId: "960257564544",
  appId: "1:960257564544:web:f3f896ad436b806115ab65"
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});

export const db = getFirestore(app);