import { getTURNCredentials } from "../services/userService";
import store from "../store"
import {setIceServers} from "../store/meeting"

let TURNIceServers = null;

export const fetchTURNCredentials = async () => {
  const {data} = await getTURNCredentials();
console.log("responseData-->", data)
  if (data.token?.iceServers) {
   // TURNIceServers = data.token.iceServers;
   store.dispatch(setIceServers(data.token.iceServers))
  }

  return null;
};

export const getTurnIceServers = () => {
  return TURNIceServers;
};
