import axiosInstance from "./httpService";

function headers (token, data) {
    if (!data) return { 
        headers: { "auth-token": token } 
    }

    return {
        headers: { 
            "auth-token": token,
            "Content-Type": "multipart/form-data",
        }
    }
}

export const registerUser = async (user) => await axiosInstance.post("/users/signup", user);
export const loginUser = async (user) => await axiosInstance.post("/users/login", user);
export const registerClientUser = async (details, token) => await axiosInstance.post("/users/clients/signup", details, headers(token));
export const registerParticipantUser = async (details, token) => await axiosInstance.post("/users/participants/signup", details, headers(token));
export const verifyUser = async (code) => await axiosInstance.get(`/users/verify-account/${code}`);
export const getUserProfile = async (token, accountType) => await axiosInstance.get(`/users/${accountType}/profile`, headers(token));
export const editUserProfile = async (token, accountType, data) => await axiosInstance.put(`/users/${accountType}/edit-profile`, data, headers(token));
export const editUserPassword = async (token, accountType, data) => await axiosInstance.put(`/users/update-password/${accountType}`, data, headers(token));
export const getAllProjects = async (token, accountType) => await axiosInstance.get(`/users/${accountType}/all-projects`, headers(token));
export const getClientAnalytics = async(token, accountType, projectId) => await axiosInstance.get(`/users/${accountType}/projects/${projectId}/get-analytics`, headers(token));
export const getPolls = async (token, accountType, projectId) => await axiosInstance.get(`/users/${accountType}/projects/${projectId}/all-polls`, headers(token))
export const getTrivias = async (token, accountType, projectId) => await axiosInstance.get(`/users/${accountType}/projects/${projectId}/all-trivias`, headers(token))
export const getSurveys = async (token, accountType, projectId) => await axiosInstance.get(`/users/${accountType}/projects/${projectId}/all-surveys`, headers(token))
export const getQuestionnaires = async (token, accountType, projectId) => await axiosInstance.get(`/users/${accountType}/projects/${projectId}/all-questionnaires`, headers(token))
export const participantSubmitPoll = async (token, accountType, pollId, data) => await axiosInstance.post(`/users/${accountType}/projects/submit-poll/${pollId}`, data, headers(token))
export const participantSubmitTrivia = async (token, accountType, triviaId, data) => await axiosInstance.post(`/users/${accountType}/projects/submit-trivia/${triviaId}`, data, headers(token))
export const participantSubmitQuestionnaire = async (token, accountType, questionnaireId, data) => await axiosInstance.post(`/users/${accountType}/projects/submit-questionnaire/${questionnaireId}`, data, headers(token))
export const participantSubmitSurvey = async (token, accountType, surveyId, data) => await axiosInstance.post(`/users/${accountType}/projects/submit-survey/${surveyId}`, data, headers(token))
export const getNotifications = async (token, accountType) => await axiosInstance.get(`users/${accountType}/notifications`, headers(token))
