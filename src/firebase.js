// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD5-hkaq4-Ptqz2eTuV9iscNo35-nLeCZs",
  authDomain: "the-soft-reset.firebaseapp.com",
  projectId: "the-soft-reset",
  storageBucket: "the-soft-reset.firebasestorage.app",
  messagingSenderId: "613201554065",
  appId: "1:613201554065:web:fddce1df64f837bbdb6d30",
  measurementId: "G-MJ78ED24EB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;

export { app, analytics };
