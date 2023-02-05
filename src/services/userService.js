import http from "./httpService";
import jwtDecode from "jwt-decode";
import { analytics_api } from "./config";
import axios from "axios";

export function headers(token, data) {
    if (!data) return { headers: { "auth-token": token } }
    else return {
        headers: {
            "auth-token": token,
            'Content-Type': "multipart/form-data",
        }
    }
}

export async function register(user) {
    return await http.post("/users/signup", user)
}


export async function login(user) {
    return await http.post("/users/login", user)
}

export async function registerClient(details, token) {
    return await http.post("/users/clients/signup", details, headers(token))
}

export async function registerParticipant(details, token) {
    return await http.post("/users/participants/signup", details, headers(token))
}

export async function verifyAccount(code) {
    return await http.get(`/users/verify-account/${code}`)
}

//returns both configured and non-configured users profile
//@params userId - represents sub-user id (sub-user created by the client user).
export async function getUserProfile(token, accountType, user) {
    const client = "client";
    const participant = "participant";
    function getProfileUrl() {
        const configured_user_url = `/users/${accountType}s/profile`;
        if (accountType === client && !user) return configured_user_url;
        if (accountType === client && user) return `/users/clients/profile/${user}`;
        if (accountType === participant) return configured_user_url;
        if (accountType === "new") return `/users/new/profile`;
        if(accountType==="admin") return `/users/admin/profile`
    }
    // const userType = accountType==="client"?"clients":accountType==="participant"?"participants":"new";
    return await http.get(getProfileUrl(), headers(token))
}

export async function getAllProjects(token, accountType) {
    return await http.get(`/users/${accountType}/all-projects`, headers(token))
}

export async function createNewProject(data, token) {
    return await http.post(`/users/clients/new-project`, data, headers(token))
}

export async function editProject(data, token, projectId) {
    return await http.put(`/users/clients/edit-project/${projectId}`, data, headers(token))
}

export async function createNewTrivia(data, token, projectId) {
    return await http.post(`/users/clients/project-trivia/${projectId}`, data, headers(token))
}

export async function createNewPoll(data, token, projectId) {
    return await http.post(`/users/clients/project-poll/${projectId}`, data, headers(token))
}

export const joinRoomMeeting = async (roomId, token) => await http.get(`/users/participants/join-room/${roomId}`, headers(token))

export const getUsersDirectMessage = async (accountType, roomId, otherUser, token) =>
    await http.get(`/users/${accountType}/direct-message/${roomId}/${otherUser}`, headers(token))


export const getTURNCredentials = async () => await http.get(`/get-turn-credentials`);

export async function createNewQuestionnaire(data, token, projectId) {
    return await http.post(`/users/clients/project-questionnaire/${projectId}`, data, headers(token))
}

export async function createNewSurvey(data, token, projectId) {
    return await http.post(`/users/clients/project-survey/${projectId}`, data, headers(token))
}

export async function getTrivias(token, accountType, projectId) {
    return await http.get(`/users/${accountType}/projects/${projectId}/all-trivias`, headers(token));
}

export async function getPolls(token, accountType, projectId) {
    return await http.get(`/users/${accountType}/projects/${projectId}/all-polls`, headers(token));
}

export async function getQuestionnaires(token, accountType, projectId) {
    return await http.get(`/users/${accountType}/projects/${projectId}/all-questionnaires`, headers(token));
}

export async function getSurveys(token, accountType, projectId) {
    return await http.get(`/users/${accountType}/projects/${projectId}/all-surveys`, headers(token));
}

export const getParticipantsEmail = async (email, token) => await http.get(`/users/clients/get-participants/${email}`, headers(token))


export const inviteUserToProject = async (roomId, users, projectId = null, token, quantItemId = null, quanType = null) => await http.post(`/users/clients/invite-to-project`, { roomId, users, projectId, quantItemId, quanType }, headers(token))

export const checkRoom = async (projectId, token) => await http.get(`/users/clients/check-room/${projectId}`, headers(token))


export const getParticipantsUsers = async (token) => await http.get("/users/clients/participant-users", headers(token))

export const editUserImage = async (token, accountType, data) => await http.put(`/users/${accountType === "client" ? "clients" : "participants"}/edit-image`, data, headers(token, true))

export const editUserProfile = async (token, accountType, data) => await http.put(`/users/${accountType === "client" ? "clients" : "participants"}/edit-profile`, data, headers(token))

export const editUserPassword = async (token, data, accountType) => await http.put(`/users/update-password/${accountType}`, data, headers(token))

export const participantJoinProject = async (token, projectId) => await http.post(`/users/participants/add-project/${projectId}`, {}, headers(token));

export const getRoomDetails = async (token, roomId) => await http.get(`/users/participants/get-room-details/${roomId}`, headers(token))

export const getGroupMessages = async (token, projectId) => await http.get(`/users/clients/group-messages/${projectId}`, headers(token))

export const generateAnalyticalData = async (dataType, file) => await http.post(`${analytics_api}/analytics/generate-${dataType}`, file, headers(null, true))


export const submitPoll = async (token, accountType, pollId, data) => await http.post(`/users/${accountType}/projects/submit-poll/${pollId}`, data, headers(token))

export const submitTrivia = async (token, accountType, triviaId, data) => await http.post(`/users/${accountType}/projects/submit-trivia/${triviaId}`, data, headers(token))

export const submitQuestionnaire = async (token, accountType, questionnaireId, data) => await http.post(`/users/${accountType}/projects/submit-questionnaire/${questionnaireId}`, data, headers(token, true))

export const submitSurvey = async (token, accountType, surveyId, data) => await http.post(`/users/${accountType}/projects/submit-survey/${surveyId}`, data, headers(token, true))

export const uploadMessagefile = async (token, accountType, data) => await http.post(`/users/upload-message-file/${accountType}`, data, headers(token, true))
export const getClientAnalytics = async (token, accountType, projectId) => await http.get(`/users/${accountType}/projects/${projectId}/get-analytics`, headers(token))
export const getQuanItemForExternalParticipantUser = async (projectId, quanItemType, itemId) => await http.get(`/users/participants/external/projects/${projectId}/${quanItemType}/${itemId}`)
export const submitQuanItemForExternalParticipantUser = async (quanItemType, itemId, data) => await http.post(`/users/participants/external/projects/submit/${quanItemType}/${itemId}`, data)

export const getNotifications = async (token, accountType) => await http.get(`users/${accountType}/notifications`, headers(token))

export const readNotification = async (token, accountType, notificationId) => http.get(`users/${accountType}/notifications/${notificationId}`, headers(token))
//export const editUserProfile = async (token,accountType,data) => await http.put(`/users/${accountType}/edit-profile`,data,headers(token))

export const getRoomGroupMessages = async (token, accountType, roomId) => await http.get(`users/room-group-message/${accountType}s/${roomId}`, headers(token))

export const getProjectsParticipants = async (token, projectId) => await http.get(`users/clients/project-participants/${projectId}`, headers(token))

export const resetPassword = async (detail, reqType, token) => {
    if (reqType === "emailOnly") return await http.get(`users/reset-password/${detail}`)
    else if (reqType === "password&Token") return http.put(`users/reset-password/${token}`, { password: detail })
}

export const makeSubscription = async (data, token) => await http.post(`users/clients/subscribe`, data, headers(token))

export const subscribeStatus = async (token) => await http.get("users/clients/subscribe-status", headers(token))

export const trasnscribeAudio = async (formData) => await http.post(`${analytics_api}/audio-transcribe/generate-text`, formData, headers(null, true))

export const bookingDemo = async (data) => await http.post("users/book-demo", data);

export const checkRoomStatus = async (roomId, token, accountType, projectId) => await http.post(`/users/check-room-status/${accountType}`, { projectId,roomId }, headers(token))

export const saveReport = async (token, data) => await http.post("/users/clients/reports/save-report", data, headers(token));
export const getAllReports = async (token) => await http.get("/users/clients/reports/get-reports", headers(token));
export const getReportForExternalUser = async (reportId) => await http.get(`/users/external-user/reports/get-report/${reportId}`);
export const deleteReport = async (token, reportId) => await http.post(`/users/clients/reports/delete-report/${reportId}`, {}, headers(token));
export const convertFile = async (fileType, file, headersPassed) => await http.post(`${analytics_api}/convert/${fileType}`, file, headersPassed ? headersPassed : headers(null, true))

export const createSubAccount = async (user, token) => await http.post("/users/clients/create-sub-account", user, headers(token))

export const redeemPoints = async (token, data) => http.post("/users/participants/redeem-points", data, headers(token))

export const redeemHistory = async (token) => http.get("/users/participants/redeem-history", headers(token))

export function decodeUserToken(token) {
    try {
        if (token) return { ...jwtDecode(token), token }
        else return null;
    }
    catch (ex) {
        console.log(ex)
    }
}

export const inviteUsersByText = async (token, data) => await http.post("/users/clients/send-invite-texts", data, headers(token))
export const generateTextAnalyticalData = async (textContent) => {
    if (!textContent || typeof textContent !== "string") throw Error("'textContent' must be a valid string");
    
    const encodedParams = new URLSearchParams();
    encodedParams.append("text", textContent);

    const options = {
        url: 'https://twinword-sentiment-analysis.p.rapidapi.com/analyze/',
        method: 'POST',
        headers: {
            'content-type': 'application/x-www-form-urlencoded',
            'X-RapidAPI-Key': process.env.REACT_APP_TWINWORD_RAPID_API_KEY,
            'X-RapidAPI-Host': 'twinword-sentiment-analysis.p.rapidapi.com'
        },
        data: encodedParams,
    };

    return await axios.request(options)
}

export const getProjectById = async (token, accountType, projectId) => await http.get(`/users/${accountType}s/projects/${projectId}`, headers(token))

export const getParticipantEarningsHistory = async (token) => await http.get('/users/participants/earnings-history', headers(token))