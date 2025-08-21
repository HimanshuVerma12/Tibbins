import axiosClient from "../Axios/AxiosClient";
import ENDPOINTS from "../Endpoints/EndPoints";

// Login user - will use integrity backend
export const login = (payload) =>
  axiosClient.post("auth/login-mobile", payload);

// Refresh session/token - will use integrity backend
export const refreshToken = () =>
  axiosClient.post(
    "/auth/refresh-session",
    {},
    {
      withCredentials: true,
    }
  );

export const Transcription = (payload) =>
  axiosClient.post(
    ENDPOINTS.TRANSCRIPTION,
    { transcript: payload },
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );

export const StatusUpdate = (payload) =>
  axiosClient.patch(ENDPOINTS.STATUS_UPDATE(payload.id), payload.payload);

export const DeleteActivity = (activityId) =>
  axiosClient.delete(ENDPOINTS.DELETE_ACTIVITY(activityId));

export const getClassActivities = () =>
  axiosClient.get(ENDPOINTS.ClASS_ACTIVITIES);

export const getClassDetails = () => axiosClient.get(ENDPOINTS.CLASS_DETAILS);
