// import store from "../store/store";
import * as wss from "./wss";
import Peer from "simple-peer";
import { fetchTURNCredentials, getTurnIceServers } from "./turn";
import { meetActions,meet } from "../context/MeetContext";
import store from "../store";
import { setMessages,setParticipants } from "../store/meeting"
import { checkUserRoom } from "../services/userService";


const defaultConstraints = {
  audio: true,
  video: {
    width: "480",
    height: "360",
  },
};

const onlyAudioConstraints = {
  audio: true,
  video: false,
};

let localStream;

 export const toggleFullScreen = async (id) => await document.getElementById(id).requestFullscreen()

export const getLocalPreviewAndInitRoomConnection = async (
  isRoomHost,
  roomId = null,
  userId,
  projectId,
  title,
  onlyAudio,
) => {
  await fetchTURNCredentials();
  const constraints = onlyAudio ? onlyAudioConstraints : defaultConstraints;
console.log("control",store)
  navigator.mediaDevices
    .getUserMedia(constraints)
    .then((stream) => {
      console.log("successfuly received local stream");
      localStream = stream;
      showLocalVideoPreview(localStream);

      // dispatch an action to hide overlay
    //   store.dispatch(setShowOverlay(false));

      isRoomHost
        ? wss.createNewRoom(projectId,userId,title)
        : wss.joinRoom(roomId,userId);
    })
    .catch((err) => {
      console.log(
        "error occurred when trying to get an access to local stream"
      );
      console.log(err);
    });
};

let peers = {};
let streams = [];

const getConfiguration = () => {
  const turnIceServers = store.getState().meet.iceServers
 //const turnIceServers = getTurnIceServers()
  console.log("turnIceServers-->",turnIceServers)
  if (turnIceServers) {
    return {
      iceServers: [
        {
          urls: "stun:stun.l.google.com:19302",
        },
        ...turnIceServers,
      ],
    };
  } else {
    console.warn("Using only STUN server");
    return {
      iceServers: [
        {
          urls: "stun:stun.l.google.com:19302",
        },
      ],
    };
  }
};

const messengerChannel = "messenger";

export const prepareNewPeerConnection = (connUserSocketId, isInitiator) => {
  const configuration = getConfiguration();

  peers[connUserSocketId] = new Peer({
    initiator: isInitiator,
    config: configuration,
    reconnectTimer: 100,
      iceTransportPolicy: 'relay',
      trickle: false, 
    stream: localStream,
    channelName: messengerChannel,

  });

  console.log(peers)

  peers[connUserSocketId].on("signal", (data) => {
    // webRTC offer, webRTC Answer (SDP informations), ice candidates

    const signalData = {
      signal: data,
      connUserSocketId: connUserSocketId
    };

    wss.signalPeerData(signalData);
  });

  peers[connUserSocketId].on("stream", (stream) => {
    console.log("new stream came");
    //looking for the participant thtat just got connected
    const participant = store.getState().meet.participants.find(user=>user.socketId===connUserSocketId)
    addStream(stream,connUserSocketId,participant);
    console.log("stream-->",stream)
    streams = [...streams, stream];
  });

  //uncoment me below bro!!
  peers[connUserSocketId].on("data", (data) => {
    const messageData = JSON.parse(data);
    appendNewMessage(messageData);
  });
};


export const handleSignalingData = (data) => {
  //add signaling data to peer connection
  peers[data.connUserSocketId].signal(data.signal);
};

export const removePeerConnection = (data) => {
  const { socketId,connectedUsers } = data;
  store.dispatch(setParticipants(connectedUsers))
  console.log("data-disconnection-->",data)
  const participant = store.getState().meet.participants.find(user=>user.socketId===socketId)
  const videoContainer = document.getElementById(participant.isRoomHost?"VC_Live_video":`${socketId}-video`);
  const videoEl = document.getElementById(`${socketId}-video`);

  console.log("videoContainer-->",videoContainer)
  console.log("videoEl-->",videoEl)

  if (videoContainer && videoEl) {
    const tracks = videoEl.srcObject.getTracks();

    tracks.forEach((t) => t.stop());

    videoEl.srcObject = null;
   // videoEl.remove()
   videoContainer.removeChild(videoEl);

    videoContainer.parentNode.removeChild(videoContainer);
//videoContainer.remove()

    if (peers[socketId]) {
      peers[socketId].destroy();
    }
    delete peers[socketId];
  }
};

////////////////////////////////// UI Videos //////////////////////////////////
const showLocalVideoPreview = (stream) => {

  const videoElement = document.createElement("video");
  videoElement.autoplay = true;
  videoElement.muted = true;
  videoElement.srcObject = stream;
  videoElement.id = `${store.getState().meet.socketId}-video`;

  videoElement.onloadedmetadata = () => {
    videoElement.play();
  };

  // videoElement.addEventListener("click", () => {
  //   if (videoElement.classList.contains("full_screen")) {
  //     videoElement.classList.remove("full_screen");
  //   } else {
  //     videoElement.classList.add("full_screen");
  //   }
  // });

 // videoElement.addEventListener("click",(e)=>toggleFullScreen(videoElement.id))
 
  //check if user is the host
  //then display user's stream in the main div
  if(store.getState().meet.isRoomHost){
    const mainContainer = document.getElementById("VC_Live_video");
    mainContainer.appendChild(videoElement);
  }else{
    const galleryContainer = document.getElementById("VC_LCB_overflow");

    const wrapperElement = document.createElement("div")
    wrapperElement.className=`VC_LCB_video ${store.getState().meet.socketId}-video`;
    wrapperElement.id=`${store.getState().meet.socketId}-video`
    wrapperElement.appendChild(videoElement)

    galleryContainer.appendChild(wrapperElement);
  }

};


const addStream = async (stream,connUserSocketId,participant) => {
  console.log("stream-->",stream)
  console.log("store-->",store)
  const videoElement = document.createElement("video");
  videoElement.autoplay = true;
  videoElement.srcObject = stream;
  videoElement.id = `${connUserSocketId}-video`;

  videoElement.onloadedmetadata = () => {
    videoElement.play();
  };

  const mainVideo = document.createElement("video")
  

  // videoElement.addEventListener("click", () => {
  //   if (videoElement.classList.contains("full_screen")) {
  //     videoElement.classList.remove("full_screen");
  //   } else {
  //     videoElement.classList.add("full_screen");
  //   }
  // });

  //videoElement.addEventListener("click",(e)=>toggleFullScreen(videoElement.id))

  //videoElement.addEventListener("click",e=>toggleFullScreen())

//check if user is the host
  //then display user's stream in the main div
  console.log("stream-->",stream)

  if(participant?.isRoomHost){
    const mainContainer = document.getElementById("VC_Live_video");
    mainContainer.appendChild(videoElement);
  }else{
    const galleryContainer = document.getElementById("VC_LCB_overflow");

    const wrapperElement = document.createElement("div")
    wrapperElement.className=`VC_LCB_video ${connUserSocketId}-video`
    wrapperElement.id=`${connUserSocketId}-video`

    wrapperElement.appendChild(videoElement)

    galleryContainer.appendChild(wrapperElement);
  }

};

const getAudioOnlyLabel = (identity = "") => {
  const labelContainer = document.createElement("div");
  labelContainer.classList.add("label_only_audio_container");

  const label = document.createElement("p");
  label.classList.add("label_only_audio_text");
  label.innerHTML = `Only audio ${identity}`;
  labelContainer.appendChild(label);
  return labelContainer;
};

////////////////////////////////// Buttons logic //////////////////////////////////

export const toggleMic = (isMuted) => {
  localStream.getAudioTracks()[0].enabled = isMuted ? true : false;
};

export const toggleCamera = (isDisabled) => {
  localStream.getVideoTracks()[0].enabled = isDisabled ? true : false;
};

export const toggleScreenShare = (
  isScreenSharingActive,
  screenSharingStream = null
) => {
  if (isScreenSharingActive) {
    switchVideoTracks(localStream);
  } else {
    switchVideoTracks(screenSharingStream);
  }
};

const switchVideoTracks = (stream) => {
  for (let socket_id in peers) {
    for (let index in peers[socket_id].streams[0].getTracks()) {
      for (let index2 in stream.getTracks()) {
        if (
          peers[socket_id].streams[0].getTracks()[index].kind ===
          stream.getTracks()[index2].kind
        ) {
          peers[socket_id].replaceTrack(
            peers[socket_id].streams[0].getTracks()[index],
            stream.getTracks()[index2],
            peers[socket_id].streams[0]
          );
          break;
        }
      }
    }
  }
};

////////////////////////////////// Messages /////////////////////////////////////
const appendNewMessage = (messageData) => {
  //storeDispatch({type:meetActions.SET_MESSAGES,payload:[...messages, messageData]});
  store.dispatch(setMessages(messageData))
};

export const sendMessageUsingDataChannel = (messageContent) => {
  // append this message locally
  const identity = store.identity;

  const localMessageData = {
    content: messageContent,
    identity,
    messageCreatedByMe: true,
  };

  appendNewMessage(localMessageData);

  const messageData = {
    content: messageContent,
    identity,
  };

  const stringifiedMessageData = JSON.stringify(messageData);
  for (let socketId in peers) {
    peers[socketId].send(stringifiedMessageData);
  }
};
