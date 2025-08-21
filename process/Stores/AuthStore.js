import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";

const useAuthStore = create(
  persist(
    (set, get) => ({
      // Core auth state
      user: null,
      token: null,
      isLoggedIn: false,
      loading: false,
      draftModalState:true,
      error: null,
      hydrated: false,
      homeScreenLoading: false,

      // Only the setters that are actually used
      setLoading: (loading) => set({ loading }),
      setdraftModalState: (draftModalState) => set({ draftModalState }),
      setHomeScreenLoading: (homeScreenLoading) => set({ homeScreenLoading }),
      setHydrated: () => set({ hydrated: true }),

      // Login success handler
      loginSuccess: (userData) => {
        console.log('🎉 Login success, setting isLoggedIn to true');
        console.log('🔍 User data:', userData);
        
        const newState = { 
          user: userData, 
          isLoggedIn: true, 
          loading: false, 
          error: null 
        };
        
        console.log('🔄 Setting new auth state:', newState);
        set(newState);
        
        // Log state after update
        setTimeout(() => {
          const currentState = get();
          console.log('✅ Auth state after update:', {
            isLoggedIn: currentState.isLoggedIn,
            user: currentState.user ? 'present' : 'null',
            hydrated: currentState.hydrated
          });
        }, 0);
      },

      // Login failure handler
      loginFailure: (error) => {
        console.log('❌ Login failure, setting isLoggedIn to false');
        set({ 
          loading: false, 
          error: error?.message || 'Login failed',
          isLoggedIn: false,
          user: null 
        });
        
        // Toast now handled in login form for immediate feedback
      },

      // Logout handler - local state reset only (like original integrity app)
      logout: async () => {
        console.log('🚪 Logout called - clearing local state only (like original app)');
        
        // Clear all auth data (like app/RESET in original)
        set({ 
          user: null, 
          token: null, 
          error: null,
          isLoggedIn: false,
          loading: false,
          homeScreenLoading: false
        });

        // Clear token from AsyncStorage
        try {
          await AsyncStorage.removeItem('token');
          console.log('🗑️ Token removed from AsyncStorage');
        } catch (error) {
          console.error('Error clearing token from storage:', error);
        }
        
        console.log('✅ Local logout completed - user will be redirected to login');
      },

      // Force logout for debugging - complete state reset (like original app)
      forceLogout: async () => {
        console.log('🔧 Force logout called - complete state reset (like original app)');
        const { logout } = get();
        await logout();
        
        // Also clear the entire auth storage for complete reset
        try {
          await AsyncStorage.removeItem('auth-storage');
          console.log('🗑️ Auth storage completely cleared');
        } catch (error) {
          console.error('Error clearing auth storage:', error);
        }
        
        console.log('✅ Force logout completed - app will reset to login');
      },
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => AsyncStorage), 
      partialize: (state) => ({ 
        token: state.token, 
        user: state.user,
        isLoggedIn: state.isLoggedIn,
        draftModalState:state.draftModalState
      }),
      onRehydrateStorage: () => (state, error) => {
        // Set hydrated to true directly when rehydration completes
        if (!error && state) {
          console.log('💾 Auth store rehydrated successfully');
          // Use setTimeout to ensure this happens after the state is fully rehydrated
          setTimeout(() => {
            useAuthStore.getState().setHydrated();
          }, 0);
        } else if (error) {
          console.error('Rehydration error:', error);
          // Still set hydrated to true even if there was an error
          setTimeout(() => {
            useAuthStore.getState().setHydrated();
          }, 0);
        }
      },
    }
  )
);

export default useAuthStore;
