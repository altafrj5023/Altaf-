// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyBNaykxwt-cfN17g0N7vCynL-ZzEewh_y8",
  authDomain: "admin-21392.firebaseapp.com",
  databaseURL: "https://admin-21392-default-rtdb.firebaseio.com",
  projectId: "admin-21392",
  storageBucket: "admin-21392.firebasestorage.app",
  messagingSenderId: "839953951164",
  appId: "1:839953951164:web:c008fe9ebbe57b1ca963b9",
  measurementId: "G-2R4P77NQLL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };