
export const Actions = Object.freeze({
  SET_IS_ROOM_HOST: "SET_IS_ROOM_HOST",
  SET_CONNECT_ONLY_WITH_AUDIO: "SET_CONNECT_ONLY_WITH_AUDIO",
  SET_IDENTITY: "SET_IDENTITY",
  SET_ROOM_ID: "SET_ROOM_ID",
  SET_SHOW_OVERLAY: "SET_SHOW_OVERLAY",
  SET_PARTICIPANTS: "SET_PARTICIPANTS",
  SET_MESSAGES: "SET_MESSAGES",
  SET_ACTIVE_CONVERSATION: 'SET_ACTIVE_CONVERSATION',
  SET_DIRECT_CHAT_HISTORY: 'SET_DIRECT_CHAT_HISTORY',
  SET_SOCKET_ID: 'SET_SOCKET_ID',
  SET_MUTE_MIC:'SET_MUTE_MIC',
  'SET_MUTE_CAMERA':'SET_MUTE_CAMERA',
  'SET_IS_RECORDING': 'SET_IS_RECORDING',
  'GET_STATE':'GET_STATE',
  'SET_SHOW_GALLERY':'SET_SHOW_GALLERY',
  'SET_ROOM_INFO':'SET_ROOM_INFO',
  'SET_ICE_SERVERS':'SET_ICE_SERVERS',
  'HOST_MUTE_ALL': 'HOST_MUTE_ALL',
  'SET_GROUP_MESSAGES':'SET_GROUP_MESSAGES'
})

const initState = {
  identity: "",
  isRoomHost: false,
  isRecording: false,
  connectOnlyWithAudio: false,
  roomId: null,
  showOverlay: true,
  participants: [],
  messages: [],
  activeConversation: {},
  directChatHistory: [],
  socketId: null,
  showGallery:true,
  projectTitle:"",
  moderator:"",
  iceServers:[],
  muteAll:false
};

export function meetReducer(state=initState,action){
  switch(action.type){
  case Actions.SET_IS_ROOM_HOST:
      return{
          ...state,
          isRoomHost:action.payload
      }
  case Actions.SET_PARTICIPANTS:
      return {
          ...state,
          participants:action.payload 
      }
  case Actions.SET_SOCKET_ID:
      return {
          ...state,
          socketId:action.payload
      }
  case Actions.SET_IS_RECORDING:
      return {
          ...state,
          isRecording:action.payload
      }
  case Actions.SET_ROOM_ID:
      return {
          ...state,
          roomId:action.payload
      }
  
  case Actions.SET_IDENTITY:
      return {
          ...state,
          identity:action.payload
      }
  case Actions.SET_MESSAGES:
      console.log(action.payload)
      return {
          ...state,
          messages:[...state.messages,action.payload]
      }
  case Actions.SET_GROUP_MESSAGES:
    return {
      ...state,
      messages:action.payload
    }
  case Actions.SET_ACTIVE_CONVERSATION:
      return{
          ...state,
          activeConversation:action.payload
      }
  case Actions.SET_DIRECT_CHAT_HISTORY:
      return {
          ...state,
          directChatHistory:[...state.directChatHistory, action.payload]
      }
  case Actions.SET_SHOW_GALLERY:
    return {
      ...state,
      showGallery:action.payload
    }
case Actions.SET_ROOM_INFO:
  return {
    ...state,
projectTitle:action.payload.title,
moderator:action.payload.moderator,
roomId:action.payload.roomId,
participants:action.payload.connectedUsers
  }
  
  case Actions.SET_ICE_SERVERS:
    return{
      ...state,
      iceServers:action.payload
    }

    case Actions.HOST_MUTE_ALL:
      return {
        ...state,
        muteAll:action.payload
      }
  default:
      return state;
  }
  }


  export const setIsRoomHost = (isRoomHost) => {
    return {
      type: Actions.SET_IS_ROOM_HOST,
      payload:isRoomHost,
    };
  };

  export const setIsRecording = (isRecording) => {
    return {
      type: Actions.SET_IS_RECORDING,
      payload:isRecording,
    };
  };
  
  export const setConnectOnlyWithAudio = (onlyWithAudio) => {
    return {
      type: Actions.SET_CONNECT_ONLY_WITH_AUDIO,
      payload:onlyWithAudio,
    };
  };
  
  export const setIdentity = (identity) => {
    return {
      type: Actions.SET_IDENTITY,
      payload:identity,
    };
  };
  
  export const setRoomId = (roomId) => {
    return {
      type: Actions.SET_ROOM_ID,
      payload:roomId,
    };
  };
  
  export const setShowOverlay = (showOverlay) => {
    return {
      type: Actions.SET_SHOW_OVERLAY,
      payload:showOverlay,
    };
  };
  
  export const setParticipants = (participants) => {
    return {
      type: Actions.SET_PARTICIPANTS,
      payload:participants,
    };
  };
  
  export const setMessages = (messages) => {
    console.log("group-messages",messages)
    return {
      type: Actions.SET_MESSAGES,
      payload:messages,
    };
  };
  
  export const setActiveConversation = (activeConversation) => {
    return {
      type: Actions.SET_ACTIVE_CONVERSATION,
      payload:activeConversation
    }
  }
  
  export const setDirectChatHistory = (directChatHistory) => {
    return {
      type: Actions.SET_DIRECT_CHAT_HISTORY,
      payload:directChatHistory
    }
  }
  
  export const setSocketId = (socketId) => {
    return {
      type: Actions.SET_SOCKET_ID,
      payload:socketId
    }
  }
  
  export const setShowGallery = (showGallery) => ({type:Actions.SET_SHOW_GALLERY, payload:showGallery})

  export const setRoomInfo = (data) => ({type:Actions.SET_ROOM_INFO,payload:data})

export const setIceServers = data => ({type:Actions.SET_ICE_SERVERS,payload:data})

export const setHostMuteAll = (data) => ({type:Actions.HOST_MUTE_ALL,payload:data})

export const setGroupMessages = data => ({type:Actions.SET_GROUP_MESSAGES,payload:data})