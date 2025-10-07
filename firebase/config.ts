import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBfLNdXF4kYsulD5K7LZ6ABvJh8-XBlFRc",
  authDomain: "groceries-7c22f.firebaseapp.com",
  projectId: "groceries-7c22f",
  storageBucket: "groceries-7c22f.firebasestorage.app",
  messagingSenderId: "314236808967",
  appId: "1:314236808967:web:b79c54bc2dd7fdd99cdfa2"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
