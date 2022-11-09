import http from "./httpService";
import {headers} from "./userService";

const adminEndPoint = "/users/admin";

export const adminLogin  = (data) => http.post(`${adminEndPoint}/login`,data);

export const getAllUsers = (token) => http.get(`${adminEndPoint}/all-users`,headers(token))
