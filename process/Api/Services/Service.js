// src/api/services/user.js
import axiosClient from '../Axios/AxiosClient';
import ENDPOINTS from '../Endpoints/EndPoints';

export const getClassDetails = () => axiosClient.get(ENDPOINTS.CLASS_DETAILS);
export const getClassActivities = (params) => axiosClient.get(ENDPOINTS.ClASS_ACTIVITIES,{params});


