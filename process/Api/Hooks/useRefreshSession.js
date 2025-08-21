import { useEffect, useCallback, useRef } from 'react';
import useAuthStore from '@/process/Stores/AuthStore';
import { useRefreshTokenMutation } from '../Services/AuthController';

const REFRESH_TIME = 25 * 60 * 1000; // 25 minutes in milliseconds

// Stable selector function
const selectIsLoggedIn = (state) => state.isLoggedIn;

const useRefreshSession = () => {
  const isLoggedIn = useAuthStore(selectIsLoggedIn);
  const refreshTokenMutation = useRefreshTokenMutation();
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isLoggedIn) {
      // Only log if we're actually setting up a new timer
      if (!intervalRef.current) {
        console.log('✅ Setting up session refresh timer (25 min intervals)');
      }
      
      // Clear any existing interval
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }

      // Start the refresh interval with direct mutation call
      intervalRef.current = setInterval(() => {
        console.log('🔄 Auto-refreshing session...');
        refreshTokenMutation.mutate();
      }, REFRESH_TIME);

      // Cleanup function
      return () => {
        if (intervalRef.current) {
          console.log('🧹 Cleaning up session refresh timer');
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
      };
    } else {
      // Only log when we actually clear a timer
      if (intervalRef.current) {
        console.log('🚪 User logged out, clearing refresh timer');
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }
  }, [isLoggedIn]); // Only depend on isLoggedIn, not the mutation function

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, []);

  // Manual refresh function - stable with useCallback
  const manualRefresh = useCallback(() => {
    if (isLoggedIn) {
      console.log('🔄 Manual session refresh');
      refreshTokenMutation.mutate();
    }
  }, [isLoggedIn, refreshTokenMutation]);

  return {
    manualRefresh,
    isRefreshing: refreshTokenMutation.isPending,
    refreshError: refreshTokenMutation.error,
  };
};

export default useRefreshSession; 