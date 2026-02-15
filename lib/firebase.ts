import { initializeApp, getApps } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyDg3u7XaqGkL1cGxkxDnxM0rqhtW39PXqw",
  authDomain: "form-42b3d.firebaseapp.com",
  databaseURL: "https://form-42b3d-default-rtdb.firebaseio.com",
  projectId: "form-42b3d",
  storageBucket: "form-42b3d.firebasestorage.app",
  messagingSenderId: "67740861452",
  appId: "1:67740861452:web:b815339129a29313ae1a29",
  measurementId: "G-E5GLZKE74C"
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const database = getDatabase(app);

export { app, database };
