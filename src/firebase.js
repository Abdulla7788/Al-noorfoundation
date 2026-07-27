// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDDKytDXHt5m32YwScqlycO3ON-l5BbA44",
  authDomain: "foundationalnoor-a8d68.firebaseapp.com",
  projectId: "foundationalnoor-a8d68",
  storageBucket: "foundationalnoor-a8d68.firebasestorage.app",
  messagingSenderId: "196915581299",
  appId: "1:196915581299:web:45f1058471f3bcf758f506",
  measurementId: "G-SDGPLWV8HH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { auth, db, storage, analytics };
