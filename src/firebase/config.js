import {initializeApp} from 'firebase/app'
import {getAuth} from 'firebase/auth'
import {getFirestore} from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyCv0keqysEz7sBIMpqbIpQj79jTAGCBcY0",
  authDomain: "blog-fcda0.firebaseapp.com",
  projectId: "blog-fcda0",
  storageBucket: "blog-fcda0.firebasestorage.app",
  messagingSenderId: "265023653090",
  appId: "1:265023653090:web:e71e5689ac4a8ce2d74abb"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);