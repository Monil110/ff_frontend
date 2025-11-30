// src/firebase.js

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBBPFhBmow9kP4WDN3tfvlbrV0G0X932Qc",
  authDomain: "fitfreak-ad8cd.firebaseapp.com",
  projectId: "fitfreak-ad8cd",
  storageBucket: "fitfreak-ad8cd.firebasestorage.app",
  messagingSenderId: "339444657258",
  appId: "1:339444657258:web:faa8fc0c2599497d5dee13",
  measurementId: "G-KYBTLP5WQ8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth (THIS IS WHAT YOU MISSED)
export const auth = getAuth(app);
