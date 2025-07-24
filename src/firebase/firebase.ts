import {initializeApp} from "firebase/app";
import {getAuth} from "firebase/auth";
import {getFirestore} from "firebase/firestore";
import {getAnalytics} from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDyrcUo3pLqLGJ0nMxHslTxFk1l38C4ALM",
    authDomain: "sermaye-15930.firebaseapp.com",
    projectId: "sermaye-15930",
    storageBucket: "sermaye-15930.firebasestorage.app",
    messagingSenderId: "797269228262",
    appId: "1:797269228262:web:985c9ef4bc6fefe717d927",
    measurementId: "G-327PWC98WP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firebase servislerini dışa aktar
export const auth = getAuth(app);
export const db = getFirestore(app);

// Analytics'i sadece production'da başlat
let analytics;
if (typeof window !== 'undefined' && firebaseConfig.measurementId) {
    try {
        analytics = getAnalytics(app);
        console.log("Firebase Analytics başlatıldı");
    } catch (error) {
        console.warn("Analytics başlatılamadı:", error);
    }
}

export {analytics};

export default app;
