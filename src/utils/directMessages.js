import { meetActions } from "../context/MeetContext";

export const appendNewMessageToChatHistory = (data,store,storeDispatch) => { 
  console.log(data)
  const { isAuthor, receiverSocketId, authorSocketId } = data;

  if (isAuthor) {
    appendMessageToChatHistory(receiverSocketId, data,store,storeDispatch);
  } else {
    appendMessageToChatHistory(authorSocketId, data,store,storeDispatch);
  }
};

const appendMessageToChatHistory = (userSocketId, data,store,storeDispatch) => {
  const chatHistory = [...store.directChatHistory];

  const userChatHistory = chatHistory.find((h) => h.socketId === userSocketId);

  if (userChatHistory) {
    const newDirectMessage = {
      isAuthor: data.isAuthor,
      messageContent: data.messageContent,
      identity: data.identity,
    };

    const newUserChatHistory = {
      ...userChatHistory,
      chatHistory: [...userChatHistory.chatHistory, newDirectMessage],
    };

    const newChatHistory = [
      ...chatHistory.filter((h) => h.socketId !== userSocketId),
      newUserChatHistory,
    ];

    // store.dispatch(setDirectChatHistory(newChatHistory));
    storeDispatch({
        type:meetActions.SET_DIRECT_CHAT_HISTORY,
        payload:newChatHistory
    })
  } else {
    const newUserChatHistory = {
      socketId: userSocketId,
      chatHistory: [
        {
          isAuthor: data.isAuthor,
          messageContent: data.messageContent,
          identity: data.identity,
        },
      ],
    };

    const newChatHistory = [...chatHistory, newUserChatHistory];

    // store.dispatch(setDirectChatHistory(newChatHistory));
    storeDispatch({
        type:meetActions.SET_DIRECT_CHAT_HISTORY,
        payload:newChatHistory
    })
  }
};
