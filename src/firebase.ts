// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBEQ4aM1fPOoM74ZaL88aWn2N8BTy1vcKc",
  authDomain: "coskrea-4bb5d.firebaseapp.com",
  projectId: "coskrea-4bb5d",
  storageBucket: "coskrea-4bb5d.firebasestorage.app",
  messagingSenderId: "649442282805",
  appId: "1:649442282805:web:83d68dcacf2a9c1904907c",
  measurementId: "G-8JX7TC653F"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Firebase Authentication and get a reference to the service
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { app, analytics, auth, googleProvider };
