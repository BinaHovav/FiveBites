import { ref, computed } from 'vue';
import { auth } from '../firebase';
import { GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged, User } from 'firebase/auth';

// Singleton state
const user = ref<User | null>(null);
const isAuthLoading = ref(true);
let authInitialized = false;

export default function useAuth() {
  // Initialize auth listener only once
  if (!authInitialized) {
    authInitialized = true;
    onAuthStateChanged(auth, (firebaseUser) => {
      user.value = firebaseUser;
      isAuthLoading.value = false;
    });
  }

  const loginWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      return { success: true };
    } catch (error: any) {
      console.error('Login failed:', error);
      return { success: false, error: error.message };
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      return { success: true };
    } catch (error: any) {
      console.error('Logout failed:', error);
      return { success: false, error: error.message };
    }
  };

  const isLoggedIn = computed(() => !!user.value);
  const currentUser = computed(() => user.value);

  return {
    loginWithGoogle,
    logout,
    isLoggedIn,
    currentUser,
    isAuthLoading,
  };
}