// firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; // if you plan to use auth
import { getFirestore } from "firebase/firestore"; // if you plan to use Firestore

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyAjaFoa_fdygioowUoGAoG1uSbcUrT8J2M",
  authDomain: "lunch-order-app-d8f6c.firebaseapp.com",
  projectId: "lunch-order-app-d8f6c",
  storageBucket: "lunch-order-app-d8f6c.appspot.com", // fix typo: ".firebasestorage.app" → ".appspot.com"
  messagingSenderId: "91657650464",
  appId: "1:91657650464:web:ddad2ea725957d6d1b9745",
  measurementId: "G-422HPPY0FN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Optional: initialize services you’ll use
export const auth = getAuth(app);
export const db = getFirestore(app);
