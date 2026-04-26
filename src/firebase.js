import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// This is a placeholder configuration. Replace with actual Firebase config from quicktooly-ec036
const firebaseConfig = {
  apiKey: "AIzaSyCWKDjGomyGruK3NsJszdRDOXHelRR4P30",
  authDomain: "quicktooly-ec036.firebaseapp.com",
  projectId: "quicktooly-ec036",
  storageBucket: "quicktooly-ec036.firebasestorage.app",
  messagingSenderId: "84311000708",
  appId: "1:84311000708:web:fbe0da532a5d1b766964d1",
  measurementId: "G-NVNQV02BS7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);
