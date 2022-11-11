import http from "./httpService";
import {headers} from "./userService";

const adminEndPoint = "/users/admin";

export const adminLogin  = (data) => http.post(`${adminEndPoint}/login`,data);

export const getAllUsers = (token) => http.get(`${adminEndPoint}/all-users`,headers(token))

export const getAllProjects = token => http.get(`${adminEndPoint}/all-projects`,headers(token))

export const editProfileImage = (token,data) => http.put(`${adminEndPoint}/profile-image`, data, headers(token,true));

export const editProfileDetails = (token,data) => http.put(`${adminEndPoint}/profile`,data,headers(token));

export const updatePassword = (token,data) => http.put(`${adminEndPoint}/update-password`,data,headers(token))

export const createAdminUser = (token,data) => http.post(`${adminEndPoint}/create-admin-user`,data,headers(token))

export const getAllTransactions = (token) => http.get(`${adminEndPoint}/all-transactions`,headers(token));

export const getAllParticipantsProjects = (token) => http.get(`${adminEndPoint}/all-participants-projects`,headers(token))

export const getPointRate = (token) => http.get(`${adminEndPoint}/point-rate`,headers(token));

export const updatePointRate = (token,data) => http.put(`${adminEndPoint}/point-rate`,data,headers(token));