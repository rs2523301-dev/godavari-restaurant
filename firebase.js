import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyC0dlQLVmc_09Q2ipFmWTr5FXsUCO9__HU",
  authDomain: "godavri-order.firebaseapp.com",
  projectId: "godavri-order",
  storageBucket: "godavri-order.firebasestorage.app",
  messagingSenderId: "71809369238",
  appId: "1:71809369238:web:a0e3fab3d9a677ef2daeb7"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);