import { useEffect, useState, type ReactNode } from "react";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { auth } from "../firebase";
import type { AppUser, AuthContextType } from "../types";
import { AuthContext } from "./auth-context";

function getErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message;
  }

  return "Something went wrong.";
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser({
          uid: currentUser.uid,
          email: currentUser.email,
        });
      } else {
        setUser(null);
      }

      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const clearError = () => setError("");

  const login = async (email: string, password: string) => {
    clearError();

    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (authError) {
      setError(getErrorMessage(authError));
      throw authError;
    }
  };

  const register = async (email: string, password: string) => {
    clearError();

    try {
      await createUserWithEmailAndPassword(auth, email, password);
    } catch (authError) {
      setError(getErrorMessage(authError));
      throw authError;
    }
  };

  const logout = async () => {
    clearError();

    try {
      await signOut(auth);
    } catch (authError) {
      setError(getErrorMessage(authError));
      throw authError;
    }
  };

  const value: AuthContextType = {
    user,
    loading,
    error,
    login,
    register,
    logout,
    clearError,
  };

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}
