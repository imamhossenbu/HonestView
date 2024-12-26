import {
    createUserWithEmailAndPassword,
    onAuthStateChanged,
    signInWithEmailAndPassword,
    signOut,
    GoogleAuthProvider,
    signInWithPopup,
    updateProfile
} from "firebase/auth";
import { createContext, useEffect, useState } from "react";
import { auth } from "../../firebase.config";
import { toast } from "react-toastify";
import axios from "axios";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [theme, setTheme] = useState("dark");

    // Function to toggle theme
    const toggleTheme = () => {
        const newTheme = theme === "light" ? "dark" : "light";
        setTheme(newTheme);
        document.documentElement.setAttribute("data-theme", newTheme);
    };

    // Signup function
    const signup = (email, password) => {
        setLoading(true);
        return createUserWithEmailAndPassword(auth, email, password);
    };

    // Login function
    const login = (email, password) => {
        setLoading(true);
        return signInWithEmailAndPassword(auth, email, password);
    };

    // Update user profile
    const manageProfile = (name, photoUrl) => {
        return updateProfile(auth.currentUser, {
            displayName: name,
            photoURL: photoUrl,
        });
    };

    // Logout function
    const logout = () => {
        setLoading(true);
        signOut(auth)
            .then(() => {
                setUser(null);
                toast.success("Log Out Successful", {
                    position: "top-center",
                });
            })
            .catch((error) => {
                toast.error("Error during sign out.", {
                    position: "top-center",
                });
            })
            .finally(() => setLoading(false));
    };

    // Google login function
    const googleLogin = () => {
        const provider = new GoogleAuthProvider();
        return signInWithPopup(auth, provider);
    };

    // Monitor authentication state
    useEffect(() => {
        const unSubscribe = onAuthStateChanged(auth, async (currentUser) => {
            try {
                if (currentUser?.email) {
                    setUser(currentUser);
                    await axios.post(
                        "https://service-review-system-server-drab.vercel.app/jwt",
                        { email: currentUser?.email },
                        { withCredentials: true }
                    );
                } else {
                    setUser(null);
                    await axios.post(
                        "https://service-review-system-server-drab.vercel.app/logout",
                        {},
                        { withCredentials: true }
                    );
                }
            } catch (error) {
                toast.error("An error occurred while syncing auth state.", {
                    position: "top-center",
                });
            } finally {
                setLoading(false);
            }
        });

        return () => {
            unSubscribe();
        };
    }, []);

    const data = {
        user,
        setUser,
        signup,
        login,
        googleLogin,
        logout,
        loading,
        manageProfile,
        theme,
        toggleTheme,
    };

    return (
        <AuthContext.Provider value={data}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;
