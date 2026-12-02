import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD7CnpQ4ifKocTFstIz-TI2zcLkTmHdYBE",
  authDomain: "colegio-44adb.firebaseapp.com",
  projectId: "colegio-44adb",
  storageBucket: "colegio-44adb.firebasestorage.app",
  messagingSenderId: "1019828542251",
  appId: "1:1019828542251:web:c34e1172923a5bc5ccc36e",
  measurementId: "G-Q7S2E6S3Y2",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };

