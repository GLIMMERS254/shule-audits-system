import { auth, db } from "./firebase.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
  doc,
  setDoc,
  getDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// REGISTER
window.register = async function () {
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;
  const role = document.getElementById("role").value;

  try {
    const userCred = await createUserWithEmailAndPassword(auth, email, password);

    await setDoc(doc(db, "users", userCred.user.uid), {
      email,
      role
    });

    alert("Registered successfully!");
  } catch (error) {
    alert(error.message);
  }
};

// LOGIN
window.login = async function () {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  try {
    const userCred = await signInWithEmailAndPassword(auth, email, password);

    const userDoc = await getDoc(doc(db, "users", userCred.user.uid));
    const role = userDoc.data().role;

    if (role === "admin") {
      window.location.href = "dashboard.html";
    } else if (role === "library") {
      window.location.href = "library.html";
    } else if (role === "stores") {
      window.location.href = "stores.html";
    }
  } catch (error) {
    alert("Login failed");
  }
};

// LOGOUT
window.logout = async function () {
  await signOut(auth);
  window.location.href = "index.html";
};