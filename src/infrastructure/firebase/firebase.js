// Firebase initialization
import { initializeApp } from 'firebase/app';
import { getAnalytics } from 'firebase/analytics';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyCOu1iHBDSN6iMUqrZriu3v8DZGGtW0Dm4",
  authDomain: "univerza-7c4ef.firebaseapp.com",
  projectId: "univerza-7c4ef",
  storageBucket: "univerza-7c4ef.firebasestorage.app",
  messagingSenderId: "810523968082",
  appId: "1:810523968082:web:2dac05eae299223dafd58b"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);

export { app, analytics, auth };
