
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getDatabase
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

import {
  getAuth
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyA0XKiJHjhPVV-6yRzUddGQ7M83MwAWZas",
  authDomain: "supporter-ranking.firebaseapp.com",
  databaseURL: "https://supporter-ranking-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "supporter-ranking",
  storageBucket: "supporter-ranking.firebasestorage.app",
  messagingSenderId: "845496149811",
  appId: "1:845496149811:web:ba2391911836ed6db98046"
};

const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);
export const auth = getAuth(app);

