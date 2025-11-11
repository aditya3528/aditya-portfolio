// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyArg4JAPRsi_x_Gfv2-PS4XSTuFq6txV04",
  authDomain: "aditya-portfolio-6037e.firebaseapp.com",
  projectId: "aditya-portfolio-6037e",
  storageBucket: "aditya-portfolio-6037e.firebasestorage.app",
  messagingSenderId: "733695472774",
  appId: "1:733695472774:web:39110af9b411bc24130d07"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { app, auth, googleProvider, signInWithPopup, signOut, onAuthStateChanged };
