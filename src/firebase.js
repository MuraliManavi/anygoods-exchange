import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyDBbQX_SZH6pogq5DRn1aTgbbxiKwo9zvo",
  authDomain: "anygoodsexchange-f80f8.firebaseapp.com",
  databaseURL:
    "https://anygoodsexchange-f80f8-default-rtdb.firebaseio.com",
  projectId: "anygoodsexchange-f80f8",
  storageBucket: "anygoodsexchange-f80f8.firebasestorage.app",
  messagingSenderId: "60707236663",
  appId: "1:60707236663:web:0d416578bd4bf03c8b08b2"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getDatabase(app);