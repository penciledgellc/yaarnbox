import io from "socket.io-client";
import ReactDOMServer from "react-dom/server";
import * as webRTCHandler from "./webRTCHandler";
import { appendNewMessageToChatHistory } from "./directMessages";
import api from "../services/config"
import { meetActions } from "../context/MeetContext";
import store from "../store";
import {toast} from "react-toastify"
import { setDirectChatHistory, setMessages,
   setParticipants, setIsRecording, setRoomId, setRoomInfo, setSocketId, setHostMuteAll,setGroupMessages} from "../store/meeting";
import SVGs from "../assets/SVGs";


let socket = null;

export const connectWithSocketIOServer = (userId,redirectUrl) => {
 //socket = io("http://localhost:6777");
  //socket = io("https://qu4s5quvaz.us-east-1.awsapprunner.com");
 socket = io("https://clownfish-app-5ti2n.ondigitalocean.app");


  socket.on("connect", () => {
    console.log("successfully connected with socket io server");
    console.log(socket.id);
    store.dispatch(setSocketId(socket.id));

    const roomId = store.getState().meet.roomId
    if (roomId) {
      socket.emit("user-id", { userId, roomId })
    }
  });

  // socket.on("room-id", (data) => {
  //   console.log("roomid-->",data)
  //  store.dispatch(setRoomInfo(data))
  // });

  socket.on("room-update", (data) => {
    store.dispatch(setRoomInfo(data));

  });

  socket.on("get-messages", (data) => {
    const { chatHistory } = data
    store.dispatch(setDirectChatHistory(chatHistory))
  })

  socket.on("conn-prepare", (data) => {
    const { connUserSocketId } = data;
    console.log("conn-prepare-->", data)
    webRTCHandler.prepareNewPeerConnection(connUserSocketId, false);

    // inform the user which just join the room that we have prepared for incoming connection
    socket.emit("conn-init", { connUserSocketId: connUserSocketId });
  });

  socket.on("conn-signal", (data) => {
    webRTCHandler.handleSignalingData(data);
  });

  socket.on("conn-init", (data) => {
    console.log("conn-init-->", data)
    const { connUserSocketId } = data;
    webRTCHandler.prepareNewPeerConnection(connUserSocketId, true);
  });

  socket.on("user-disconnected", (data) => {
    webRTCHandler.removePeerConnection(data);
    // store.dispatch(setParticipants(data.connectedUsers));
  });

  socket.on("server-message",data=>{
    toast.info(data.message)
  })

  // socket.on("disconnect",data=>{
  //   console.log(data)
  // })


  socket.on("direct-message", (data) => {
    console.log("direct-message-->", data)
    const { chatHistory } = data
    store.dispatch(setDirectChatHistory(chatHistory))
  })

  socket.on("group-message", data => {
    const { messageHistory } = data;
    console.log("group-message-->", messageHistory)
    store.dispatch(setMessages(messageHistory))
  })

  socket.on("toggle-mute", data => {
    const {socketId, isMuted} = data
    console.log('toggle-mute-data', data);
    const siblingElementMic = document.getElementById(`${socketId}-mic-container`)
    console.log('sibling element mic-->', siblingElementMic);
    siblingElementMic.innerHTML = `${isMuted ? ReactDOMServer.renderToStaticMarkup(SVGs.microphoneBlue) : ReactDOMServer.renderToStaticMarkup(SVGs.microphoneWhiteSlash)}`
  })

  socket.on("toggle-camera", data => {
    const { isDisabled } = data
    console.log("video status-->", isDisabled)
    // store.dispatch(setIsRecording(isDisabled))
  })

  socket.on("toggle-record", data => {
    const { isRecording } = data
    console.log("recording-->", isRecording)
    store.dispatch(setIsRecording(isRecording))
  })

  socket.on("end-call", data => {
    const {roomId} = data;
    toast.info('The host has ended the meeting')
    webRTCHandler.disconnectUser(false)
    window.location.href = `/user-dashboard/research/join-meeting?meetId=${roomId}`
  })

  socket.on("end-session", data => {
    const {roomId} = data;
    toast.info('Session is over!')
      window.location.href = `/user-dashboard/research/join-meeting?meetId=${roomId}`
  })

  socket.on("host-mute-all", data => {
const {muteAll} = data;
toast.info(muteAll?`Host muted everyone!` : 'You can unmute yourself!')
store.dispatch(setHostMuteAll(muteAll))
const {roomId,socketId} = store.getState().meet
if(muteAll){
webRTCHandler.toggleMic(socketId, muteAll, roomId)}
else{
  webRTCHandler.toggleMic(socketId, true, roomId)
}
  })

  socket.on("group-room-messages", data =>{
    const {groupMessages} = data;
    store.dispatch(setGroupMessages(groupMessages))
  })

};

export const createNewRoom = (projectId, userId, title) => {
  // emit an event to server that we would like to create new room
  const data = {
    projectId, userId, title
  };

  socket.emit("create-new-room", data);
};

export const joinRoom = (roomId, userId) => {
  //emit an event to server that we would to join a room
  const data = {
    roomId,
    userId
  };
  console.log(data)

  socket.emit("join-room", data);
};

export const signalPeerData = (data) => {
  socket.emit("conn-signal", data);
};

export const sendDirectMessage = (data) => {
  console.log(data)
  socket?.emit("direct-message", data);
};

export const sendGroupMessage = data => socket.emit("group-message", data)

export const updateSocketId = userId => socket.emit("user-id", { userId })

export const toggleMute = data => socket.emit("toggle-mic", data)

export const toggleVideo = data => socket.emit("toggle-video", data)

export const toggleRecord = data => socket.emit("toggle-record", data)

export const uploadFileToServer = (data) => {
  console.log("emitting upload events")
  socket.emit("upload", data)
}
export const disconnectUser = endCall => socket.emit("leave-meeting", { endCall })

// export const getMessages = data => {
//   socket.emit("get-messages",data)
// }


export const logMessage = () => console.log("Log message")

export const endSession = (roomId,duration) => socket.emit("system-end-session", { roomId,duration})


export const startRecord = (room) => socket.emit("start-record",{room,message:"Moderator has started recording!"})
export const stopRecord = (room) => socket.emit("stop-record",{room,message:"Moderator has stopped recording!"})
export const hostMuteAll = (muteAll,roomId) => socket.emit("mute-all-users",{muteAll,roomId})
