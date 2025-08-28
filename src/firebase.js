// import { initializeApp } from "firebase/app";
// import { getAuth, RecaptchaVerifier } from "firebase/auth";
// import { getFirestore } from "firebase/firestore";
// import { getStorage } from "firebase/storage";

// Correct imports for Firebase v9
import { initializeApp } from "firebase/app";
import { getAuth, RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDV4sbyCu4l7yFFoUviaTt380DzV1kF_zo",
  authDomain: "ice-cream-shop-4e63d.firebaseapp.com",
  projectId: "ice-cream-shop-4e63d",
  storageBucket: "ice-cream-shop-4e63d.appspot.com",
  messagingSenderId: "625028161949",
  appId: "1:625028161949:web:dea544fc854887e6708f74",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

// Initialize reCAPTCHA
export const initializeRecaptcha = (containerId) => {
  return new RecaptchaVerifier(auth, containerId, {
    size: "invisible", // Use invisible reCAPTCHA
    callback: () => {
      // reCAPTCHA solved, allow OTP sending
    },
  });
};

