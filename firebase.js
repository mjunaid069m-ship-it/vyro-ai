
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

// Paste your own firebaseConfig object here
// Use the exact values from your Firebase Console.

 const firebaseConfig = {
  apiKey: "AIzaSyCRGRdB036_SYbEyTWx3CyskHibvuaxTNg",
  authDomain: "yyro-ai.firebaseapp.com",
  projectId: "yyro-ai",
  storageBucket: "yyro-ai.firebasestorage.app",
  messagingSenderId: "146659246601",
  appId: "1:146659246601:web:3a1e4aac035bac50a6eed8"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

console.log("VYRO AI Firebase Connected!");
