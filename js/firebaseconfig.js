// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-firestore.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAJ2uY0eicVjhRmuKU7FQUrTVfCKocwI1c",
    authDomain: "es6-b2-project-34746.firebaseapp.com",
    projectId: "es6-b2-project-34746",
    storageBucket: "es6-b2-project-34746.firebasestorage.app",
    messagingSenderId: "165872674733",
    appId: "1:165872674733:web:ad258ca37a3891b64d6324"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

