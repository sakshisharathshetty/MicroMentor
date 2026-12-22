"use client";


import { createContext, useContext, useEffect, useState } from "react";
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import { onValue, ref, set } from "firebase/database";
import { auth, db, isFirebaseReady } from "@/lib/firebase";

const AuthContext = createContext();

function checkFirebase() {
  if (!isFirebaseReady) {
    const error = new Error("Firebase keys are missing");
    error.code = "auth/not-configured";
    throw error;
  }
}

export function AuthProvider({ children }) {
  // undefined = still checking, null = nobody is logged in
  const [authUser, setAuthUser] = useState(isFirebaseReady ? undefined : null);
  // Name and college saved in the database at users/<uid>/profile
  const [profile, setProfile] = useState(null);

  // Firebase calls this on every login and logout, and once when the page
  // loads, so a refresh does not log the user out.
  useEffect(() => {
    if (!isFirebaseReady) return;
    return onAuthStateChanged(auth, (firebaseUser) => {
      setProfile(null);
      setAuthUser(firebaseUser);
    });
  }, []);

  // Load the profile of the logged-in user
  const uid = authUser?.uid;
  useEffect(() => {
    if (!uid) return;
    return onValue(
      ref(db, `users/${uid}/profile`),
      (snapshot) => setProfile(snapshot.val()),
      (error) => console.error("Could not load the profile:", error)
    );
  }, [uid]);

  const loading = authUser === undefined;
  const user = authUser
    ? {
        uid: authUser.uid,
        email: authUser.email,
        name: profile?.name || authUser.displayName || authUser.email.split("@")[0],
        college: profile?.college || "", // empty for Google users
      }
    : null;

  // These throw an error when they fail, so the page can show a message.
  async function login(email, password) {
    checkFirebase();
    await signInWithEmailAndPassword(auth, email, password);
  }

  async function loginWithGoogle() {
    checkFirebase();
    await signInWithPopup(auth, new GoogleAuthProvider());
  }

  async function register(name, email, college, password) {
    checkFirebase();
    const result = await createUserWithEmailAndPassword(auth, email, password);

    // The account exists now, so a problem here should not stop the sign-up
    try {
      await updateProfile(result.user, { displayName: name });
      await set(ref(db, `users/${result.user.uid}/profile`), { name, college });
    } catch (error) {
      console.error("Could not save the profile:", error);
    }
  }

  async function logout() {
    await signOut(auth);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, loginWithGoogle, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
