import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDB7m0bT4B2zCPaa2YAtmCcmQnpvULRbo0",
  authDomain: "themoments-ecd7f.firebaseapp.com",
  databaseURL: "https://themoments-ecd7f-default-rtdb.firebaseio.com",
  projectId: "themoments-ecd7f",
  storageBucket: "themoments-ecd7f.firebasestorage.app",
  messagingSenderId: "1043535229019",
  appId: "1:1043535229019:web:279482168f894191650f7e"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// UI elements
const authSection = document.getElementById("authSection");
const timelineSection = document.getElementById("timelineSection");
const logoutBtn = document.getElementById("logoutBtn");

document.getElementById("loginBtn").onclick = async () => {
  const email = document.getElementById("email").value;
  const pass = document.getElementById("password").value;
  await signInWithEmailAndPassword(auth, email, pass);
};

document.getElementById("signupBtn").onclick = async () => {
  const email = document.getElementById("email").value;
  const pass = document.getElementById("password").value;
  await createUserWithEmailAndPassword(auth, email, pass);
};

logoutBtn.onclick = () => signOut(auth);

// Auth state listener
onAuthStateChanged(auth, (user) => {
  if (user) {
    authSection.classList.add("hidden");
    timelineSection.classList.remove("hidden");
    logoutBtn.classList.remove("hidden");
  } else {
    authSection.classList.remove("hidden");
    timelineSection.classList.add("hidden");
    logoutBtn.classList.add("hidden");
  }
});
