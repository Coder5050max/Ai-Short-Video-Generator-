import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: "ai--short-video-gen-84bb6.firebaseapp.com",
  projectId: "ai--short-video-gen-84bb6",
  storageBucket: "ai--short-video-gen-84bb6.firebasestorage.app",
  messagingSenderId: "496292768654",
  appId: "1:496292768654:web:24bb7d14e13e5c892512df",
  measurementId: "G-H0E1ZHZXXS"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);