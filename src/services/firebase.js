
import { initializeApp } from 'firebase/app';

import {
  initializeAuth,
  getReactNativePersistence
} from 'firebase/auth';

import {
  getFirestore
} from 'firebase/firestore';

import AsyncStorage from
  '@react-native-async-storage/async-storage';

const firebaseConfig = {
   apiKey: "AIzaSyCM67LDOPSsVoF38UbrgevKa8R7_PDEkzs",
  authDomain: "aquapure-16.firebaseapp.com",
  projectId: "aquapure-16",
  storageBucket: "aquapure-16.firebasestorage.app",
  messagingSenderId: "457481021120",
  appId: "1:457481021120:web:0e1c68f7632f7f58ff6f25",
  measurementId: "G-S8EMWKELBC"
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});

export const db = getFirestore(app);
