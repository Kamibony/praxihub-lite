// apps/web/lib/firebase.ts
import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getFunctions } from "firebase/functions"; // Pridané

const firebaseConfig = {
  apiKey: "AIzaSyC6dsolm_YrcZ1Jy9kbTzLDNBgXxUEpp3E",
  authDomain: "praxihub-lite.firebaseapp.com",
  projectId: "praxihub-lite",
  storageBucket: "praxihub-lite.firebasestorage.app",
  messagingSenderId: "661958215420",
  appId: "1:661958215420:web:8884bf320c93fa3aaeb979",
  measurementId: "G-BBJT7FKS9J"
};

// Health Check: Verify if the config is loaded correctly
if (!firebaseConfig.apiKey) {
  console.error("🚨 CRITICAL ERROR: Firebase Config is missing! Check your .env.local file.");
  console.error("Current Config State:", JSON.stringify(firebaseConfig, null, 2));
} else {
  console.log("✅ Firebase Config loaded successfully.");
}

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const functions = getFunctions(app, "us-central1"); // Export functions
export default app;
