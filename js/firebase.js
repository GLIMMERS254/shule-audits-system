// Firebase SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
  getFirestore
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey:  "AIzaSyAhIhBBHprrz9N8WOT77PmINzaMjblA-04",
  authDomain: "shule-audits.firebaseapp.com",
  projectId: "shule-audits",
  storageBucket:  "shule-audits.firebasestorage.app",
  messagingSenderId: "907594800991",
  appId: "1:907594800991:web:2223f1a739a680839e20ea"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);