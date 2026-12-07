import {addDoc, collection, doc, getDoc, getDocs, serverTimestamp} from "firebase/firestore";
import {db} from "./firebase";
import type {User as FirebaseUser} from "firebase/auth";
import type {User} from "../types/user";
import type {Group} from "../types/group.ts";
import type {Shift} from "../types/shift.ts";
import type {DailyPayment} from "../types/payment.ts";

// Import user service functions
import {createUser, getUserByUid} from "../services/user.service";

// 🧑 Kullanıcı profili oluştur (deprecated - use createUser from user.service.ts)
export const createUserProfile = async (user: FirebaseUser, data: Partial<User>) => {
    // Redirect to new service
    await createUser({
        uid: user.uid,
        email: user.email || "",
        ...data
    } as Omit<User, "createdAt">);
};

// 📄 Kullanıcı profili getir (deprecated - use getUserByUid from user.service.ts)
export const getUserProfile = async (uid: string) => {
    // Redirect to new service
    return await getUserByUid(uid);
};

// 👥 Grup oluştur
export const createGroup = async (groupData: Partial<Group>) => {
    const groupsRef = collection(db, "groups");
    const groupDoc = await addDoc(groupsRef, {
        ...groupData,
        createdAt: serverTimestamp(),
    });
    return groupDoc.id;
};

// 👁 Grup getir
export const getGroupById = async (groupId: string) => {
    const groupRef = doc(db, "groups", groupId);
    const snapshot = await getDoc(groupRef);
    return snapshot.exists() ? snapshot.data() : null;
};

// 💼 Gruba shift (vardiya) ekle
export const addShift = async (groupId: number, shiftData: Partial<Shift>) => {
    const shiftRef = collection(db, `groups/${groupId}/shifts`);
    const newShift = await addDoc(shiftRef, {
        ...shiftData,
        createdAt: serverTimestamp(),
    });
    return newShift.id;
};

// 📄 Shift listesini getir
export const getShiftsForGroup = async (groupId: number) => {
    const shiftRef = collection(db, `groups/${groupId}/shifts`);
    const snapshot = await getDocs(shiftRef);
    return snapshot.docs.map(doc => ({id: doc.id, ...doc.data()}));
};

// 💰 Günlük ödeme ekle
export const addDailyPayment = async (
    userId: string,
    paymentData: Partial<DailyPayment>
) => {
    const payRef = collection(db, `users/${userId}/payments`);
    const payDoc = await addDoc(payRef, {
        ...paymentData,
        createdAt: serverTimestamp(),
    });
    return payDoc.id;
};

// 📊 Ödeme geçmişini getir
export const getPaymentsForUser = async (userId: string) => {
    const payRef = collection(db, `users/${userId}/payments`);
    const snapshot = await getDocs(payRef);
    return snapshot.docs.map(doc => ({id: doc.id, ...doc.data()}));
};
