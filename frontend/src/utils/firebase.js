import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "authnoteshub-ab959.firebaseapp.com",
  projectId: "authnoteshub-ab959",
  storageBucket: "authnoteshub-ab959.firebasestorage.app",
  messagingSenderId: "1056846495942",
  appId: "1:1056846495942:web:33f012fc7b77d324f7d7c7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// authenticate app using firebase
const auth = getAuth(app);

const provider = new GoogleAuthProvider();
export { auth, provider };
