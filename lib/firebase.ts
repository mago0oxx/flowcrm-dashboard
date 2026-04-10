import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyC4zaC0S4ZhUqD-jtFSJWNvsVFovSt6oc0",
    authDomain: "flowcrm-994c9.firebaseapp.com",
    projectId: "flowcrm-994c9",
    storageBucket: "flowcrm-994c9.firebasestorage.app",
    messagingSenderId: "947431781284",
    appId: "1:947431781284:web:a4f2fb36df898466cd4731",
    //measurementId: "G-SJV884L4SS"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);