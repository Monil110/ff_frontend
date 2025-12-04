import { createContext, useContext, useEffect, useState } from "react";
import { auth } from "../firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [uid, setUid] = useState(null);
  const [token, setToken] = useState(null);

  // Track Firebase auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser);
        setUid(firebaseUser.uid);

        // Firebase token
        const t = await firebaseUser.getIdToken();
        setToken(t);

        // Store token locally for axios interceptor
        localStorage.setItem("ff_token", t);
      } else {
        setUser(null);
        setUid(null);
        setToken(null);
        localStorage.removeItem("ff_token");
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const logout = async () => {
    await signOut(auth);
    localStorage.removeItem("ff_token");
  };

  return (
    <AuthContext.Provider value={{ user, uid, token, loading, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => useContext(AuthContext);
