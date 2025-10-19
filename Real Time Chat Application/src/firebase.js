import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAbKe35nJQNEZwdkrLcfiidiIJbatFNoto",
  authDomain: "real-time-chat-applicati-abcd3.firebaseapp.com",
  projectId: "real-time-chat-applicati-abcd3",
  storageBucket: "real-time-chat-applicati-abcd3.firebasestorage.app",
  messagingSenderId: "901216368405",
  appId: "476588531025",
   measurementId: "G-K0RWJQ24VM"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth();
export const storage = getStorage();
export const db = getFirestore()
