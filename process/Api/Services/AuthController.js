import { useMutation, useQueryClient } from "@tanstack/react-query";
import { 
  login, 
  refreshToken, 
  DeleteActivity, 
  StatusUpdate, 
  Transcription
} from "./Auth";
import useAuthStore from "../../Stores/AuthStore";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Toast from "react-native-toast-message";

export const useLoginMutation = () => {
  return useMutation({
    mutationFn: login,
    onMutate: () => {
      useAuthStore.getState().setLoading(true);
    },
    onSuccess: async (response) => {
      try {
        const userData = response.data;
        
        // Store token if provided
        if (response.data.token) {
          await AsyncStorage.setItem('token', response.data.token);
        }
        // Update auth store
        useAuthStore.getState().loginSuccess(userData);
      } catch (error) {
        Toast.show({
          type: "error",
          text1: "Login Failed",
          text2:
            error?.response?.data?.message ||
            error?.message ||
            "Something went wrong. Please try again.",
        });
        console.error('Error storing auth data:', error);
        useAuthStore.getState().loginFailure(error);
      }
    },
    onError: (error) => {
      Toast.show({
        type: "error",
        text1: "Login Failed",
        text2:
          error?.response?.data?.message ||
          error?.message ||
          "Something went wrong. Please try again.",
      });
      console.error('Login error:', error);
      useAuthStore.getState().loginFailure(error);
    },
  });
};

export const useRefreshTokenMutation = () => {
  return useMutation({
    mutationFn: refreshToken,
    onSuccess: (response) => {
      console.log('✅ Session refreshed successfully');
    },
    onError: async (error) => {
      console.error('❌ Session refresh failed:', error);
      // await useAuthStore.getState().logout();
    },
  });
};

// Logout mutation - local state reset only (like original app)
export const useLogoutMutation = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async () => {
      // No API call - just simulate success like original app
      console.log('🚪 Local logout - no API call (like original app)');
      return Promise.resolve({ success: true });
    },
    onSuccess: async () => {
      console.log('✅ Local logout successful');
      
      // Clear all cached queries
      queryClient.clear();
      
      // Update auth store (clears local state)
      await useAuthStore.getState().logout();
    },
    onError: async (error) => {
      console.error('❌ Local logout error:', error);
      // Even if something fails, still clear local state
      await useAuthStore.getState().logout();
      queryClient.clear();
    },
  });
};

// Transcription mutation
export const useTranscriptionMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: Transcription,
    onSuccess: (data) => {
      console.log("Transcription success:", data);
      queryClient.invalidateQueries({ queryKey: ['classActivities'], exact: false });
    },
    onError: (err) => {
      console.error("Transcription failed", err);
      if (err.response) {
        console.error("Response data:", err.response.data);
      }
    },
  });
};

// Status update mutation
export const useStatusUpdateMutation = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: StatusUpdate,
    onMutate: async (variables) => {
      console.log('Starting optimistic update for activity:', variables.id);
      
      // Cancel any outgoing refetches
      await queryClient.cancelQueries({ queryKey: ['classActivities'] });
      
      // Snapshot the previous values for all classActivities queries
      const previousQueries = queryClient.getQueriesData({ queryKey: ['classActivities'] });
      
      // Optimistically update all classActivities queries
      queryClient.setQueriesData({ queryKey: ['classActivities'] }, (old) => {
        if (!old?.data) return old;
        return {
          ...old,
          data: old.data.map((activity) =>
            activity.id === variables.id
              ? { ...activity, isAccepted: variables.payload.isAccepted }
              : activity
          ),
        };
      });
      
      // Return a context object with the snapshotted values
      return { previousQueries };
    },
    onError: (context) => {
      // If the mutation fails, use the context returned from onMutate to roll back
      if (context?.previousQueries) {
        context.previousQueries.forEach(([queryKey, data]) => {
          queryClient.setQueryData(queryKey, data);
        });
      }
    },
    onSettled: (data, error, variables) => {
      console.log('Status update settled:', { data, error, variables });
      // Always refetch to ensure data consistency with server
      queryClient.invalidateQueries({ 
        queryKey: ['classActivities'],
        exact: false 
      });
    },
  });
};

// Delete activity mutation
export const useDeleteActivityMutation = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: DeleteActivity,
    onSuccess: () => {
      queryClient.invalidateQueries({ 
        queryKey: ['classActivities'],
        exact: false 
      });
    },
    onSettled: () => {
      queryClient.invalidateQueries({ 
        queryKey: ['classActivities'],
        exact: false 
      });
    },
  });
};
