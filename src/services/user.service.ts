import {
    doc,
    getDoc,
    setDoc,
    updateDoc,
    deleteDoc,
    collection,
    query,
    where,
    getDocs,
    serverTimestamp,
    orderBy,
    limit
} from "firebase/firestore";
import { db } from "../firebase/firebase";
import type { User } from "../types/user";
import type { UserRole } from "../types/enums";

/**
 * Kullanıcı profili oluştur
 */
export const createUser = async (userData: Omit<User, "createdAt">): Promise<void> => {
    const userRef = doc(db, "users", userData.id.toString());

    await setDoc(userRef, {
        ...userData,
        createdAt: serverTimestamp()
    });
};

/**
 * UID ile kullanıcı profili getir
 */
export const getUserByUid = async (uid: string): Promise<User | null> => {
    try {
        const userRef = doc(db, "users", uid);
        const snapshot = await getDoc(userRef);

        if (snapshot.exists()) {
            const userData = snapshot.data();
            return {
                ...userData,
                createdAt: userData.createdAt?.toDate ? userData.createdAt.toDate() : new Date(),
                updatedAt: userData.updatedAt?.toDate ? userData.updatedAt.toDate() : new Date()
            } as User;
        }

        console.log(`User not found with UID: ${uid}`);
        return null;
    } catch (error) {
        console.error("Error fetching user by UID:", error);
        return null;
    }
};

/**
 * Email ile kullanıcı profili getir
 */
export const getUserByEmail = async (email: string): Promise<User | null> => {
    const usersRef = collection(db, "users");
    const q = query(usersRef, where("email", "==", email), limit(1));
    const snapshot = await getDocs(q);

    if (!snapshot.empty) {
        return snapshot.docs[0].data() as User;
    }

    return null;
};

/**
 * Kullanıcı profili güncelle
 */
export const updateUser = async (uid: string, updates: Partial<User>): Promise<void> => {
    const userRef = doc(db, "users", uid);
    await updateDoc(userRef, updates);
};

/**
 * Kullanıcı sil
 */
export const deleteUser = async (uid: string): Promise<void> => {
    const userRef = doc(db, "users", uid);
    await deleteDoc(userRef);
};

/**
 * Grup ID'ye göre kullanıcıları getir
 */
export const getUsersByGroupId = async (groupId: number): Promise<User[]> => {
    const usersRef = collection(db, "users");
    const q = query(usersRef, where("groupId", "==", groupId));
    const snapshot = await getDocs(q);

    return snapshot.docs.map(doc => doc.data() as User);
};

/**
 * Role göre kullanıcıları getir
 */
export const getUsersByRole = async (role: UserRole): Promise<User[]> => {
    const usersRef = collection(db, "users");
    const q = query(usersRef, where("role", "==", role));
    const snapshot = await getDocs(q);

    return snapshot.docs.map(doc => doc.data() as User);
};

/**
 * Şehre göre kullanıcıları getir
 */
export const getUsersByCity = async (city: string): Promise<User[]> => {
    const usersRef = collection(db, "users");
    const q = query(usersRef, where("city", "==", city), orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);

    return snapshot.docs.map(doc => doc.data() as User);
};

/**
 * Hastaneye göre kullanıcıları getir
 */
export const getUsersByHospital = async (hospital: string): Promise<User[]> => {
    const usersRef = collection(db, "users");
    const q = query(usersRef, where("hospital", "==", hospital), orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);

    return snapshot.docs.map(doc => doc.data() as User);
};

/**
 * Email doğrulama durumunu güncelle
 */
export const updateEmailVerification = async (uid: string, emailVerified: boolean): Promise<void> => {
    const userRef = doc(db, "users", uid);
    await updateDoc(userRef, { emailVerified });
};

/**
 * Kullanıcının grup üyeliğini güncelle
 */
export const updateUserGroup = async (uid: string, groupId: number): Promise<void> => {
    const userRef = doc(db, "users", uid);
    await updateDoc(userRef, { groupId });
};

/**
 * Kullanıcının rolünü güncelle
 */
export const updateUserRole = async (uid: string, role: UserRole): Promise<void> => {
    const userRef = doc(db, "users", uid);
    await updateDoc(userRef, { role });
};

/**
 * Grup üyesi olmayan kullanıcıları getir
 */
export const getUnassignedUsers = async (): Promise<User[]> => {
    const usersRef = collection(db, "users");
    const q = query(usersRef, where("groupId", "==", -1), orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);

    return snapshot.docs.map(doc => doc.data() as User);
};

/**
 * Tüm kullanıcıları getir (sayfalama ile)
 */
export const getAllUsers = async (limitCount: number = 50): Promise<User[]> => {
    const usersRef = collection(db, "users");
    const q = query(usersRef, orderBy("createdAt", "desc"), limit(limitCount));
    const snapshot = await getDocs(q);

    return snapshot.docs.map(doc => doc.data() as User);
};

/**
 * Kullanıcı profil kontrolü (var mı yok mu)
 */
export const userExists = async (uid: string): Promise<boolean> => {
    const userRef = doc(db, "users", uid);
    const snapshot = await getDoc(userRef);
    return snapshot.exists();
};
