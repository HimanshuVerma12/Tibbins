const ENDPOINTS = {
  CLASS_DETAILS: "classrooms/1",
  ClASS_ACTIVITIES: "classrooms/1/activities",
  DELETE_ACTIVITY: (activityId) => `classrooms/1/activities/${activityId}`,
  STATUS_UPDATE: (activityId) => `classrooms/1/activities/${activityId}`,
  TRANSCRIPTION: "classrooms/1/generate-activities",
};

export default ENDPOINTS;

