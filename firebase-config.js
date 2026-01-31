import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  doc,
  setDoc,
  getDoc,
  getDocs,
  updateDoc,
  deleteDoc, 
  increment,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAOCOC5rI_XGjHoM8e867HeRrptWZ4zsto",
  authDomain: "thiago-pos.firebaseapp.com",
  projectId: "thiago-pos",
  storageBucket: "thiago-pos.firebasestorage.app",
  messagingSenderId: "860612357646",
  appId: "1:860612357646:web:f9ce56b858d43554cc165f"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export {
  db,
  collection,
  addDoc,
  doc,
  setDoc,
  getDoc,
  getDocs,
  updateDoc,
  deleteDoc,  
  increment,
  onSnapshot
};
