import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  sendEmailVerification
} from 'firebase/auth';
import { ref, set } from 'firebase/database';
import { auth, database } from '../firebase.config';

@Injectable({ providedIn: 'root' })
export class AuthService {
  currentUser$ = new BehaviorSubject<any>(undefined);
  authReady$ = new BehaviorSubject<boolean>(false);

  constructor() {
    onAuthStateChanged(auth, (user) => {
      if (user && user.emailVerified) {
        this.currentUser$.next(user);
      } else {
        this.currentUser$.next(null);
      }
      this.authReady$.next(true);
    });
  }

  isLoggedIn(): boolean {
    return this.currentUser$.value !== null &&
           this.currentUser$.value !== undefined &&
           this.currentUser$.value?.emailVerified === true;
  }

  async register(email: string, password: string, name: string) {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    await updateProfile(user, { displayName: name });
    await sendEmailVerification(user);
    await set(ref(database, 'users/' + user.uid), {
      uid: user.uid,
      email: email,
      displayName: name,
      photoURL: '',
      bio: '',
      followers: [],
      following: [],
      createdAt: new Date().toISOString()
    });
    await signOut(auth);
    this.currentUser$.next(null);
    return user;
  }

  async login(email: string, password: string) {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;

  if (!user.emailVerified) {
    await signOut(auth);
    throw { code: 'auth/email-not-verified' };
  }

  // Save user to database if not exists
  const { ref, get, set } = await import('firebase/database');
  const userRef = ref(database, 'users/' + user.uid);
  const snapshot = await get(userRef);
  if (!snapshot.exists()) {
    await set(userRef, {
      uid: user.uid,
      email: user.email,
      displayName: user.displayName || email.split('@')[0],
      photoURL: user.photoURL || '',
      bio: '',
      followers: [],
      following: [],
      createdAt: new Date().toISOString()
    });
  }

  this.currentUser$.next(user);
  return user;
}
  async logout() {
    await signOut(auth);
    this.currentUser$.next(null);
  }
}