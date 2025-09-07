import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBzdmpNLOkSO8aPfzF6xuuT77NNkyeWcMk",
  authDomain: "onlineshop-9cbc5.firebaseapp.com",
  projectId: "onlineshop-9cbc5",
  storageBucket: "onlineshop-9cbc5.appspot.com",
  messagingSenderId: "46511066210",
  appId: "1:46511066210:web:413cb07b51e6fd71e0153b",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export { app };
