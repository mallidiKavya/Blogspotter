// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore"; // ఇది కచ్చితంగా ఉండాలి

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB-AFvV3XTTsktj8KUwwitI6CrG0lesPjA",
  authDomain: "blogspotter-d2acd.firebaseapp.com",
  projectId: "blogspotter-d2acd",
  storageBucket: "blogspotter-d2acd.firebasestorage.app",
  messagingSenderId: "518377784597",
  appId: "1:518377784597:web:b7f486a349ca48944a551c",
  measurementId: "G-2D60Z86584"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Firestore కోసం ఎగుమతి (Export) చేయండి
export const db = getFirestore(app);