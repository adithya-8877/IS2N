import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyDHEh7rc3bpTFjiywvFtFR3KXRiixayOJU",
  authDomain: "insta-clone-c6ab9.firebaseapp.com",
  databaseURL: "https://insta-clone-c6ab9-default-rtdb.firebaseio.com",
  projectId: "insta-clone-c6ab9",
  storageBucket: "insta-clone-c6ab9.firebasestorage.app",
  messagingSenderId: "1018647135212",
  appId: "1:1018647135212:web:d124d376a6156deaf9f6c9"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const database = getDatabase(app);