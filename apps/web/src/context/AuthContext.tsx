import {createContext, type ReactNode, useEffect, useState,} from "react";
import type {User as FirebaseUser} from "firebase/auth";
import {onAuthStateChanged, signOut} from "firebase/auth";
import {auth} from "../firebase/firebase";
import type {User} from "../types/user";
import {getUserByUid} from "../services/user.service";

interface AuthContextType {
    user: FirebaseUser | null;
    userProfile: User | null;
    loading: boolean;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    userProfile: null,
    loading: true,
    logout: async () => {
    },
});

const AuthProvider = ({children}: { children: ReactNode }) => {
    const [user, setUser] = useState<FirebaseUser | null>(null);
    const [userProfile, setUserProfile] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            console.log("Auth state changed:", firebaseUser?.uid);
            setUser(firebaseUser);

            if (firebaseUser) {
                // Kullanıcı giriş yaptıysa profilini getir
                try {
                    console.log("Fetching user profile for:", firebaseUser.uid);
                    const profile = await getUserByUid(firebaseUser.uid);
                    console.log("User profile fetched:", profile);
                    setUserProfile(profile);
                } catch (error) {
                    console.error("Error fetching user profile:", error);
                    setUserProfile(null);
                }
            } else {
                // Kullanıcı çıkış yaptıysa profili temizle
                setUserProfile(null);
            }

            // Her durumda loading'i false yap - Firestore hatası olsa bile
            setLoading(false);
        });

        // Initial loading timeout - eğer 5 saniye içinde auth state gelmezse loading'i false yap
        const timeoutId = setTimeout(() => {
            console.log("Auth loading timeout - setting loading to false");
            setLoading(false);
        }, 5000);

        return () => {
            unsubscribe();
            clearTimeout(timeoutId);
        };
    }, []);

    const logout = async () => {
        try {
            await signOut(auth);
            setUser(null);
            setUserProfile(null);
        } catch (error) {
            console.error("Logout error:", error);
            throw error;
        }
    };

    return (
        <AuthContext.Provider value={{user, userProfile, loading, logout}}>
            {children}
        </AuthContext.Provider>
    );
};

// Export only the context from this file
export {AuthContext};
export default AuthProvider;
