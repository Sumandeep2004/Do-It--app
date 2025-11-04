import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD6O0OYU76SvyY6885aXy4GbRCzmmSJEFk",
  authDomain: "daily-diary-2f08c.firebaseapp.com",
  projectId: "daily-diary-2f08c",
  storageBucket: "daily-diary-2f08c.appspot.com", // 👈 corrected
  messagingSenderId: "922937474049",
  appId: "1:922937474049:web:17b35aadbe552e72de5400",
  measurementId: "G-7JT3XHK4CV",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

// Export for use in components
export { auth, provider, signInWithPopup };

