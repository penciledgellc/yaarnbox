import { getTURNCredentials } from "../services/userService";
import store from "../store"
import {setIceServers} from "../store/meeting"

let TURNIceServers = null;

export const fetchTURNCredentials = async () => {
  const responseData = await getTURNCredentials();

  if (responseData.token?.iceServers) {
    TURNIceServers = responseData.token.iceServers;
    store.dispatch(setIceServers(responseData.token.iceServers))
  }

  return null;
};

export const getTurnIceServers = () => {
  return TURNIceServers;
};
