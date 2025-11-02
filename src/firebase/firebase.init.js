// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC7-bmaqVAryrJ9XQcdc2ZpThZO8h25Wuw",
  authDomain: "smart-deals-6e895.firebaseapp.com",
  projectId: "smart-deals-6e895",
  storageBucket: "smart-deals-6e895.firebasestorage.app",
  messagingSenderId: "249164668585",
  appId: "1:249164668585:web:5da6686ca138750e67d3b8",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
