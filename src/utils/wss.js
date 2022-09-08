import io from "socket.io-client";
import * as webRTCHandler from "./webRTCHandler";
import { appendNewMessageToChatHistory } from "./directMessages";
import api from "../services/config"
import { meetActions } from "../context/MeetContext";


let socket = null;

export const connectWithSocketIOServer = (store,dispatch,user) => {
  socket = io("http://localhost:6777");

  socket.on("connect", () => {
    console.log("successfully connected with socket io server");
    console.log(socket.id);
    // store.dispatch(setSocketId(socket.id));
    dispatch({
        type:meetActions.SET_SOCKET_ID,
        payload:socket.id
    })
  });

  socket.on("room-id", (data) => {
    const { roomId } = data;
    // store.dispatch(setRoomId(roomId));
    dispatch({
        type:meetActions.SET_ROOM_ID,
        payload:roomId
    })
  });

  socket.on("room-update", (data) => {
    const { connectedUsers } = data;
    console.log("room-update-->",connectedUsers)
    // store.dispatch(setParticipants(connectedUsers));
    dispatch({
        type:meetActions.SET_PARTICIPANTS,
        payload:connectedUsers
    })
  });

  socket.on("get-messages", (data) => {
    const {chatHistory} = data
    dispatch({
      type:meetActions.SET_DIRECT_CHAT_HISTORY,
      payload:chatHistory
    })
  })

  socket.on("conn-prepare", (data) => {
    const { connUserSocketId } = data;

    webRTCHandler.prepareNewPeerConnection(connUserSocketId, false,store,dispatch,user);

    // inform the user which just join the room that we have prepared for incoming connection
    socket.emit("conn-init", { connUserSocketId: connUserSocketId });
  });

  socket.on("conn-signal", (data) => {
    webRTCHandler.handleSignalingData(data);
  });

  socket.on("conn-init", (data) => {
    console.log("conn-init-->",data)
    const { connUserSocketId } = data;
    webRTCHandler.prepareNewPeerConnection(connUserSocketId, true,store,dispatch,user);
  });

  socket.on("user-disconnected", (data) => {
    webRTCHandler.removePeerConnection(data);
  });


  socket.on("direct-message", (data) => {
    console.log("direct-message-->",data)
    const {chatHistory} = data
    dispatch({
      type:meetActions.SET_DIRECT_CHAT_HISTORY,
      payload:chatHistory
    })
  })

  socket.on("group-message",data=>{
    const {messageHistory} = data;
    console.log("group-message-->",messageHistory)
    dispatch({
      type:meetActions.SET_MESSAGES,
      payload:messageHistory
    })
  })



};

export const createNewRoom = (identity, onlyAudio,userId) => {
  // emit an event to server that we would like to create new room
  const data = {
    identity,
    onlyAudio,
    userId
  };

  socket.emit("create-new-room", data);
};

export const joinRoom = (identity, roomId, onlyAudio,userId) => {
  //emit an event to server that we would to join a room
  const data = {
    roomId,
    identity,
    onlyAudio,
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

export const sendGroupMessage = data => socket.emit("group-message",data)

// export const getMessages = data => {
//   socket.emit("get-messages",data)
// }
