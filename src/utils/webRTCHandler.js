// import store from "../store/store";
import ReactDOMServer from "react-dom/server";
import * as wss from "./wss";
import MediaStreamRecorder from 'msr-labs';
import Peer from "simple-peer";
import { fetchTURNCredentials, getTurnIceServers } from "./turn";
import { meetActions,meet } from "../context/MeetContext";
import store from "../store";
import { setMessages,setParticipants } from "../store/meeting"
import { checkUserRoom } from "../services/userService";
import { toast } from "react-toastify";
import {saveAs} from "file-saver";
import SVGs from "../assets/SVGs";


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

export let localStream;

 export const toggleFullScreen = async (id) => await document.getElementById(id).requestFullscreen()

export const getLocalPreviewAndInitRoomConnection = async (
  isRoomHost,
  roomId = null,
  userId,
  userDetails,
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
      showLocalVideoPreview(localStream, userDetails);

      const mediaRecorder = new MediaRecorder(stream);  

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
  //const turnIceServers = store.getState().meet.iceServers
 const turnIceServers = getTurnIceServers()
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
  console.log("prepare-new-peer-->")
  console.log("peers before-->",peers)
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

  console.log("peers after-->",peers)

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

  console.log("data-disconnection-->",data)
  const participant = store.getState().meet.participants.find(user=>user.socketId===socketId)
  const videoContainer = document.getElementById(participant.isRoomHost?"VC_Live_video":`${socketId}-container`);
  const videoEl = document.getElementById(`${socketId}-video`);

  const siblingContainer = document.getElementById(`${socketId}-sibling-container`)
  const siblingElementMic = document.getElementById(`${socketId}-mic-container`)
  const siblingElementName = document.getElementById(`${socketId}-name-container`)

  console.log("videoContainer-->",videoContainer)
  console.log("videoEl-->",videoEl)

  if (videoContainer && videoEl) {
   
    const tracks = videoEl.srcObject.getTracks();

    tracks.forEach((t) => t.stop());

    videoEl.srcObject = null;
   videoEl.remove()
  // videoContainer.removeChild(videoEl);

  //  videoContainer.parentNode.removeChild(videoContainer);
videoContainer.remove()

    if (peers[socketId]) {
      peers[socketId].destroy();
    }
    delete peers[socketId];
  }else{
    console.log("elements not found")
  }

  if (siblingContainer && siblingElementMic && siblingElementName) {
    siblingContainer.remove()
    siblingElementMic.remove()
    siblingElementName.remove()
  } else {
    console.log("elements not found")
  }



  store.dispatch(setParticipants(connectedUsers))
};

////////////////////////////////// UI Videos //////////////////////////////////
const showLocalVideoPreview = (stream, user) => {
  const videoElement = document.createElement("video");
  videoElement.autoplay = true;
  videoElement.muted = true;
  videoElement.srcObject = stream;
  videoElement.id = `${store.getState().meet.socketId}-video`;
  videoElement.style.pointerEvents="none";

  videoElement.onloadedmetadata = () => {
    videoElement.play();
  };

  // console.log('stream participant', user);

  const avatarElement = document.createElement("div")
  avatarElement.id = `${store.getState().meet.socketId}-avatar`
  avatarElement.innerHTML = `${user.name}`
 
  const siblingElementName = document.createElement('div')
  siblingElementName.className = 'VC_LCB_video_base_name'
  siblingElementName.id = `${store.getState().meet.socketId}-name-container`
  siblingElementName.innerHTML = `${user ? user.name : ''}`

  const siblingElementMic = document.createElement('div')
  siblingElementMic.className = 'VC_LCB_video_base_icon'
  siblingElementMic.id = `${store.getState().meet.socketId}-mic-container`
  siblingElementMic.innerHTML = `${stream.getAudioTracks()[0].enabled ? ReactDOMServer.renderToStaticMarkup(SVGs.microphoneBlue) : ReactDOMServer.renderToStaticMarkup(SVGs.microphoneWhiteSlash)}`

  const siblingContainer = document.createElement("div")
  siblingContainer.className = 'VC_LCB_video_base'
  siblingContainer.id = `${store.getState().meet.socketId}-sibling-container`

  siblingContainer.appendChild(siblingElementName)
  siblingContainer.appendChild(siblingElementMic)
//  const toggleIcon = document.getElementById("full_video_toggler")
  

//  toggleIcon.addEventListener("click", () => {
//   console.log('toggle was clicked!  ')
//    if (videoElement.classList.contains("VC_Live_video_full")) {
//      videoElement.classList.remove("VC_Live_video_full")
//      videoElement.classList.add("VC_Live_video");
//    } else {
//      videoElement.classList.add("VC_Live_video");
//    }
//  });

  //check if user is the host
  //then display user's stream in the main div
  if(store.getState().meet.isRoomHost){
    const mainContainer = document.getElementById("VC_Live_video");
    mainContainer.appendChild(videoElement);
    mainContainer.appendChild(siblingContainer)

  }else{
    const galleryContainer = document.getElementById("VC_LCB_overflow");

    const wrapperElement = document.createElement("div")
    wrapperElement.className=`VC_LCB_video`;
    wrapperElement.id=`${store.getState().meet.socketId}-container`
    wrapperElement.appendChild(videoElement)

    galleryContainer.appendChild(wrapperElement);
    wrapperElement.appendChild(siblingContainer)
  }

};

let recorder =null;
let strFile = null;
let webcamblob =null;
let multiStreamRecorder = null;



export const recordVideo = (roomId) => {
if(!localStream) return;
// console.log('localstream-->', localStream);
let streamsToRecord = [...streams, localStream]
// recorder = new MediaRecorder(localStream)

multiStreamRecorder = new MediaStreamRecorder.MultiStreamRecorder(streamsToRecord)
// console.log('multiStreamRecorder-->', multiStreamRecorder);
// console.log('recorder-->', recorder);
// console.log('streams-->', streamsToRecord);
let chunks =[];

// recorder.ondataavailable = e => {
//   console.log("record-available-->",e.data)
//   if (e.data.size > 0) {
//     chunks.push(e.data);
//   }
// }

multiStreamRecorder.ondataavailable = e => {
  console.log("multi-record-available-->",e)
  if (e.size > 0) {
    chunks.push(e);
  }
}

// recorder.onstop = (e) => {
//   console.log("record-onstop-->",e)
//   // const blob = new Blob(chunks, {
//   //   type: 'video/webm'
//   // })

//   const blob = new Blob(chunks, { 'type' : 'audio/ogg; codecs=opus' });
//   chunks = [];
//   webcamblob = blob;
//   const blobUrl = URL.createObjectURL(blob);
 
//   strFile = blobUrl;
  
//   saveAs(blobUrl,"video.mp4")
//  }

 multiStreamRecorder.onstop = (e) => {
  // console.log("multi-record-onstop-->",e)
  // const blob = new Blob(chunks, {
  //   type: 'video/webm'
  // })
  wss.toggleRecord({roomId, isRecording: false})
  const blob = new Blob(chunks, { 'type' : 'video/webm' });
  chunks = [];
  webcamblob = blob;
  const blobUrl = URL.createObjectURL(blob);
 
  strFile = blobUrl;
  
  saveAs(blobUrl,"multi-video.mp4")
 }

// recorder.start(200);
multiStreamRecorder.start(200)
wss.toggleRecord({roomId, isRecording: true})
}

export function stopRecording() {
  // const data = new MediaRecorder()
  // data.stop()              
//  recorder.stream.getTracks().forEach(track => track.stop());
// console.log(multiStreamRecorder);
// recorder.stop()
multiStreamRecorder.stop()
 }




//end of call

const addStream = async (stream,connUserSocketId,participant) => {
  console.log("stream-->",stream)
  console.log("store-->",store)
  const videoElement = document.createElement("video");
  videoElement.autoplay = true;
  videoElement.srcObject = stream;
  videoElement.id = `${connUserSocketId}-video`;
  videoElement.style.pointerEvents="none";

  videoElement.onloadedmetadata = () => {
    videoElement.play();
  };


  const avatarElement = document.createElement("div")
  avatarElement.id = `${connUserSocketId}-avatar`
  avatarElement.innerHTML = `${participant.user.name}`
  // console.log('stream participant', participant);

  const siblingElementName = document.createElement('div')
  siblingElementName.className = 'VC_LCB_video_base_name'
  siblingElementName.id = `${connUserSocketId}-name-container`
  siblingElementName.innerHTML = `${participant ? participant.user.name : ''}`

  const siblingElementMic = document.createElement('div')
  siblingElementMic.className = 'VC_LCB_video_base_icon'
  siblingElementMic.id = `${connUserSocketId}-mic-container`
  siblingElementMic.innerHTML = `${stream.getAudioTracks()[0].enabled ? ReactDOMServer.renderToStaticMarkup(SVGs.microphoneBlue) : ReactDOMServer.renderToStaticMarkup(SVGs.microphoneWhiteSlash)}`

  const siblingContainer = document.createElement("div")
  siblingContainer.className = 'VC_LCB_video_base'
  siblingContainer.id = `${connUserSocketId}-sibling-container`

  siblingContainer.appendChild(siblingElementName)
  siblingContainer.appendChild(siblingElementMic)

  //check if user is the host
  //then display user's stream in the main div
  console.log("stream-->",stream)

  if(participant?.isRoomHost){
    const mainContainer = document.getElementById("VC_Live_video");
    mainContainer.appendChild(videoElement);
    mainContainer.appendChild(siblingContainer)
  }else{
    const galleryContainer = document.getElementById("VC_LCB_overflow");

    const wrapperElement = document.createElement("div")
    wrapperElement.className=`VC_LCB_video`
    wrapperElement.id=`${connUserSocketId}-container`

    wrapperElement.appendChild(videoElement)

    galleryContainer.appendChild(wrapperElement);

    wrapperElement.appendChild(siblingContainer)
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

export const disconnectUser = (endCall) => {
  wss.disconnectUser(endCall)
}

////////////////////////////////// Buttons logic //////////////////////////////////

export const toggleMic = (socketId, isMuted, roomId) => {
  // const muteAll = store.getState().meet.muteAll
  // if(muteAll) return;
  console.log("toggle mic called")
  localStream.getAudioTracks()[0].enabled = isMuted ? true : false;
  const siblingElementMic = document.getElementById(`${socketId}-mic-container`)
  siblingElementMic.innerHTML = `${isMuted ? ReactDOMServer.renderToStaticMarkup(SVGs.microphoneBlue) : ReactDOMServer.renderToStaticMarkup(SVGs.microphoneWhiteSlash)}`
  wss.toggleMute({socketId, isMuted, roomId})
};


export const toggleCamera = (socketId,isDisabled, roomId) => {
  localStream.getVideoTracks()[0].enabled = isDisabled ? true : false;
  wss.toggleVideo({socketId, isDisabled, roomId})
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
