import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signInWithPopup, 
  signOut, 
  onAuthStateChanged,
  updateProfile
} from 'firebase/auth';
import { auth, googleProvider } from '../config/firebase';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // No Firebase auth (missing/invalid config): render the app signed-out
    // instead of hanging on the loading state forever.
    if (!auth) {
      setLoading(false);
      return undefined;
    }

    const unsubscribe = onAuthStateChanged(
      auth,
      (user) => {
        setUser(user);
        setLoading(false);
      },
      (error) => {
        console.error('FinMate: auth state listener failed:', error);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, []);

  const requireAuth = () => {
    if (!auth) {
      const message =
        'Sign-in is unavailable: the app configuration is incomplete (Firebase settings are missing).';
      toast.error(message);
      throw new Error(message);
    }
  };

  const signUp = async (email, password, displayName) => {
    requireAuth();
    try {
      const result = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(result.user, { displayName });
      toast.success('Account created successfully! 🎉');
      return result.user;
    } catch (error) {
      toast.error(error.message);
      throw error;
    }
  };

  const signIn = async (email, password) => {
    requireAuth();
    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      toast.success('Welcome back! 👋');
      return result.user;
    } catch (error) {
      toast.error(error.message);
      throw error;
    }
  };

  const signInWithGoogle = async () => {
    requireAuth();
    try {
      const result = await signInWithPopup(auth, googleProvider);
      toast.success('Welcome to FinMate! 🚀');
      return result.user;
    } catch (error) {
      toast.error(error.message);
      throw error;
    }
  };

  const logout = async () => {
    requireAuth();
    try {
      await signOut(auth);
      toast.success('Logged out successfully! 👋');
    } catch (error) {
      toast.error(error.message);
      throw error;
    }
  };

  const value = {
    user,
    signUp,
    signIn,
    signInWithGoogle,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
