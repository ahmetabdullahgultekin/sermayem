import {
    createUserWithEmailAndPassword,
    GoogleAuthProvider,
    onAuthStateChanged,
    sendEmailVerification,
    signInWithEmailAndPassword,
    signInWithPopup,
    signOut,
    type User,
} from "firebase/auth";

import {auth} from "./firebase";

// Kullanıcı kaydı (e-posta + şifre)
export const registerWithEmail = async (
    email: string,
    password: string
): Promise<User | null> => {
    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await sendEmailVerification(userCredential.user);
        return userCredential.user;
    } catch (error) {
        console.error("Register error:", error);
        return null;
    }
};

// Giriş (e-posta + şifre)
export const loginWithEmail = async (
    email: string,
    password: string
): Promise<User | null> => {
    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        return userCredential.user;
    } catch (error) {
        console.error("Login error:", error);
        return null;
    }
};

// Google ile giriş
export const loginWithGoogle = async (): Promise<User | null> => {
    try {
        const provider = new GoogleAuthProvider();
        const userCredential = await signInWithPopup(auth, provider);
        return userCredential.user;
    } catch (error) {
        console.error("Google login error:", error);
        return null;
    }
};

// Çıkış
export const logout = async (): Promise<void> => {
    try {
        await signOut(auth);
    } catch (error) {
        console.error("Logout error:", error);
    }
};

// Auth durumunu izleme (giriş yapıldı mı)
export const watchAuthState = (
    callback: (user: User | null) => void
): (() => void) => {
    return onAuthStateChanged(auth, callback);
};