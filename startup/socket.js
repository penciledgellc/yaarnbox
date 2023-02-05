const Room = require("../models/room");
const { User: Client } = require("../models/client")
const { User: Participant } = require("../models/participant")
const RoomParticipants = require("../models/roomParticipants");
const { v4: uuidv4 } = require("uuid");
const { isUserAllowed, uploadMessagefile } = require("../utils/user");
const DirectMessage = require("../models/directMessage");
const GroupMessage = require("../models/groupMessage");
const { ParticipantProjects } = require("../models/participantProjects");
const { writeFile } = require("fs");
const upload = require("../middlewares/upload")
const path = require("path");
const { Project } = require("../models/project");
const moment = require('moment');
const Users = require("../models/user");
const Admin = require("../models/admin");
const { ParticipantEarningHistory } = require("../models/participantEarningHistory");

module.exports = async function (io) {

  // socket.io handlers

  async function getMessages(data, socketId) {
    const { userId, roomId } = data;
    const messages = await DirectMessage.find({ room: roomId, sender: userId })
    io.to(socketId).emit("get-messages", { chatHistory: messages })
  }

  const createNewRoomHandler = async (data, socket) => {
    console.log("host is creating new room");
    const { userId, title, projectId } = data
    console.log(data)
    const userAllowed = await isUserAllowed(userId)
    if (!userAllowed.status) socket.emit("server-message", userAllowed.message)
    // const roomId = 1234567;  

    const client = await Client.findOne({ user: userId }).populate("user", ["name", "isPaid", "paymentPlan"])
    if (!client) socket.emit("server-message", userAllowed.message)

    const checksRoom = await Room.findOne({ project: projectId })
    console.log(checksRoom)
    if (!checksRoom) {
      console.log("false was called")

      const room = await new Room({ owner: userId, title, dateCreated: Date.now(), project: projectId, inSession: true }).save()

      console.log("room-->", room)

      const roomParticipant = await new RoomParticipants({
        room: room._id,
        user: userAllowed.user._id,
        image: client.image_url,
        isRoomHost: true, socketId: socket.id, connected: true
      }).save()

      const roomParticipants = await RoomParticipants.find({ room: room._id, connected: true }).populate("user", ["name"])

      // join socket.io room
      const roomId = Object(room._id).toString()
      socket.join(roomId);

      socket.emit("room-update", { connectedUsers: roomParticipants, roomId, title, moderator: client.user.name });
    } else {

      console.log("true was called")

      const user = await RoomParticipants.findOne({ user: userId, room: checksRoom._id })

      if (user) {
        user.connected = true;
        user.socketId = socket.id;
        user.image = client.image_url;
        await user.save()
      } else {
        await new RoomParticipants({
          room: checksRoom._id,
          user: userAllowed.user._id,
          image: client.image_url,
          isRoomHost: true, socketId: socket.id, connected: true
        }).save()
      }

      checksRoom.inSession = true;
      await checksRoom.save()

      const roomParticipants = await RoomParticipants.find({ room: checksRoom._id, connected: true }).populate("user", ["name"])
      // join socket.io room
      const roomId = Object(checksRoom._id).toString()



      socket.join(roomId);

      const groupMessages = await GroupMessage.find({room:roomId})


if(groupMessages){
  socket.emit("group-room-messages",{groupMessages})
}

socket.emit("room-update", { connectedUsers: roomParticipants, roomId, title, moderator: client.user?.name });
  
    }
  };


  const joinRoomHandler = async (data, socket) => {
    const { roomId, userId } = data;
    console.log(data)

    const participant = await Participant.findOne({ user: userId })
    if (!participant) io.to(socket.id).emit("server-message", "User not found");

    const roomParticipant = await RoomParticipants.findOne({ user: userId, room: roomId })
    const room = await Room.findById(roomId).populate("owner", ["name"]).populate("project", ["goal"])


    const format = 'YYYY-MM-DD hh:mm'
    const today = moment(Date.now()).format(format)

    // if (room && !room.inSession){
    //  socket.emit("server-message", { message: "Room is not in session!" })}
    if (roomParticipant) {
      console.log("roomParticipant-->", roomParticipant)
      // await RoomParticipants.findOneAndUpdate({user:userId},{connected:true,socketId:socket.id},{new:true})
      roomParticipant.connected = true;
      roomParticipant.socketId = socket.id;
      roomParticipant.image = participant?.image_url;
      roomParticipant.joinedDates.push(today)
      await roomParticipant.save()
    } else {
      await new RoomParticipants({ room: roomId,
         user: userId, socketId: socket.id,
          connected: true, image: participant?.image_url , joinedDates:[today]}).save()
      await new ParticipantProjects({
        room: roomId,
        participant: participant._id,
        title: room.title,
        goal: room.project.goal,
        project: room.project._id,
        researchType: "qualitative",
      }).save()
      const project = await Project.findById(room?.project?._id);
      if (project) {
        console.log(project)
        project.participantsCount += 1;
        await project.save()
      }
    }

    const roomParticipants = await RoomParticipants.find({ room: roomId, connected: true }).populate("user", ["name"])


    // join socket.io room
    const parsedRoomId = Object(roomId).toString()
    socket.join(parsedRoomId);


    console.log("roomParticipantsU-->", roomParticipants)
    // emit to all users which are already in this room to prepare peer connection
    roomParticipants.forEach((user) => {
      if (user.socketId !== socket.id) {
        const data = {
          connUserSocketId: socket.id,
        };

        io.to(user.socketId).emit("conn-prepare", data);
        console.log("conn-prepare-->", data)
        console.log("clients--->", Object.keys(io.engine.clients))
      }
    });
    const groupMessages = await GroupMessage.find({room:roomId})

    if(groupMessages){
socket.emit("group-room-messages",{groupMessages})
    }


    io.to(parsedRoomId).emit("room-update", { connectedUsers: roomParticipants, roomId, title: room.title, moderator: room.owner?.name });

  };


  const disconnectHandler = async (data, socket) => {
    console.log("disconnected", socket.id)
    const { endCall } = data
    const roomParticipants = await RoomParticipants.find({})
    // find if user has been registered - if yes remove him from room and connected users array
    //const user = connectedUsers.find((user) => user.socketId === socket.id);
    const user = roomParticipants.find(user => user.socketId === socket.id)
    const format = 'YYYY-MM-DD hh:mm'
    const currentDateTime = moment(Date.now()).format(format)
    
    if(user?.isRoomHost){

    if(user?.isRoomHost && endCall){
      const room = await Room.findById(user.room)
      if(room){
        room.inSession=false;
        await room.save()
      }
    }
  }


    if (user) {
      if(!user.isRoomHost){
user.leavedDates.push(currentDateTime)
}
      console.log("leaving room. catch you later");
      user.connected = false;
      await user.save()

      // leave socket io room
      const roomId = Object(user.room).toString()

      socket.leave(roomId);

      if (endCall) {
        io.to(roomId).emit("end-call", { roomId })
      }
      // close the room if amount of the users which will stay in room will be 0
      if (roomParticipants?.length > 0) {

        const roomParticipants = await RoomParticipants.find({ room: user.room, connected: true }).populate("user", ["name"])

        console.log("remainingPartcicpants--->", roomParticipants)

        // emit to all users which are still in the room that user disconnected
        io.to(roomId).emit("user-disconnected", { socketId: socket.id, connectedUsers: roomParticipants });

      }

  };

}


  const signalingHandler = async (data, socket) => {
    const { connUserSocketId, signal } = data;
    const signalingData = { signal, connUserSocketId: socket.id };
    io.to(connUserSocketId).emit("conn-signal", signalingData);
  };

  // information from clients which are already in room that They have preapred for incoming connection
  const initializeConnectionHandler = (data, socket) => {
    const { connUserSocketId } = data;

    const initData = { connUserSocketId: socket.id };
    io.to(connUserSocketId).emit("conn-init", initData);
  };

  const directMessageHandler = async (data, socket) => {

    const { receiverId, receiverSocketId, content, room, senderId, senderSocketId, senderName, file } = data;
    const roomParticipant = await RoomParticipants.findOne({ room, socketId: receiverSocketId }).populate("user", ["name"])

    if (roomParticipant) {
      const date = new Date()

      const receiverDirectMessage = await new DirectMessage(!file ? {
        name: roomParticipant.user.name,
        receiver: receiverId,
        sender: senderId,
        room,
        content,
        isAuthor: false,
      } : {
        name: roomParticipant.user.name,
        receiver: receiverId,
        sender: senderId,
        room,
        file: file.url,
        file_id: file.id,
        content,
        isAuthor: false,
      }).save()
      const { isAuthor: isAuthor_1, content: content_1, name: name_1 } = receiverDirectMessage;
      socket.to(receiverSocketId).emit("direct-message",
        {
          chatHistory: {
            isAuthor: isAuthor_1,
            content: content_1,
            name: name_1,
            userSocketId: senderSocketId,
            time: `${date.getHours()}:${date.getMinutes()}`,
            file: file?.url ? file.url : ""
          }
        });

      const senderDirectMessage = await new DirectMessage(!file ? {
        name: senderName,
        receiver: receiverId,
        sender: senderId,
        room,
        content,
        isAuthor: true,
      } : {
        name: senderName,
        receiver: receiverId,
        sender: senderId,
        room,
        file: file.url,
        file_id: file.id,
        content,
        isAuthor: true,
      }).save()



      const { isAuthor: isAuthor_2, content: content_2, name: name_2 } = senderDirectMessage;
      socket.emit("direct-message", {
        chatHistory: {
          isAuthor: isAuthor_2, content: content_2,
          name: name_2, userSocketId: receiverSocketId,
          time: `${date.getHours()}:${date.getMinutes()}`, file: file?.url ? file.url : ""
        }
      });
    }
  };


  const groupMessageHandler = async (data, socket) => {
    const { content, room, user, file } = data;
    const roomParticipant = await RoomParticipants.findOne({ user, room }).populate("user", ["name"])
    if (roomParticipant) {
      const message = await new GroupMessage(!file ? { content, room, user, isAuthor: true, name: roomParticipant.user.name } : {
        content, room, user, isAuthor: true, name: roomParticipant.user.name,
        file: file.url,
        file_id: file.id
      }).save()
      // socket.emit("group-message", {messageHistory:message})
      const roomId = Object(room).toString()
      io.to(roomId).emit("group-message", { messageHistory: message });
      console.log("message--->", message)
    } else {
      console.log("user-not-found")
    }
  }

  const systemEndSessionHandler = async (data, socket) => {
    const { roomId,duration } = data;
    const super_admin = await Admin.findOne({email:'admin@penciledge.net'});
    const point_rate = super_admin.pointRate ? super_admin.pointRate : 5;

    //converts duration in hours to min
    function returnHrsOrMin(){
      const minutes = "minutes";
      const hours = "hours"
      const toMilliseconds = (hrs,min,sec) => (hrs*60*60+min*60+sec)*1000;
      switch (duration) {
        case "5mins":
          return {type:minutes,duration:5};
      case "30 mins":
          return {type:minutes,duration:30};
  case "45mins":
  return {type:minutes,duration:45};
  case "1hr":
      return {type:"hour",duration:120}
  case "3hrs":
  return {type:hours,duration:180}
  case "4hrs":
      return {type:hours,duration:240};
      default:
          return {type:hours,duration:300}
      }
    }
    const room = await Room.findById(roomId)
room.done = true;
await room.save()

    const participants = await RoomParticipants.find({ room: roomId,isRoomHost:false })
let timeSpent = 0;
    if(participants && participants.length >= 1){
      participants.forEach(async (user)=>{
        io.to(user.socketId).emit("end-session",{roomId})

        for (let index = 0; index < user.joinedDates.length; index++) {
          timeSpent += moment(user.leavedDates[index]).diff(moment(user.joinedDates[index]),"minutes")
          console.log("timeSpent",timeSpent);

          const candidate = await Users.findById(user.user);
          const half_duration = returnHrsOrMin().duration / 2 ;
          const full_duration = returnHrsOrMin().duration;

         

async function updateParticipantProject(points_earned){
  const participant_user = await Participant.findOne({user:candidate._id});
  const participantProject = await ParticipantProjects.findOne({room:roomId,participant:participant_user._id});
  if (participantProject) {
    await ParticipantEarningHistory.create({participant: participant_user._id, project: participantProject.project, rewardEarned: points_earned});
    
    participantProject.rewardsEarned = points_earned;
    await participantProject.save()
  }
  // await ParticipantProjects.findOneAndUpdate({room:roomId,participant:participant_user._id},{rewardsEarned:points_earned},{new:true})
}

//1 points equals 5 naira
if(full_duration === timeSpent && candidate){
  console.log("first reward ran");
  const points_earned = 2000 / point_rate;
  candidate.points += points_earned;
 await updateParticipantProject(points_earned)
  await candidate.save()
}

if(half_duration < timeSpent && candidate){
  console.log("second reward ran");
  const points_earned = 1200 / point_rate;
candidate.points += points_earned;
await updateParticipantProject(points_earned)
await candidate.save()
}
          if(half_duration > timeSpent && candidate){
            console.log("third reward ran");
            const points_earned = 500 / point_rate;
          candidate.points += points_earned;
          await updateParticipantProject(points_earned)
          await candidate.save()
          }

        
        }


      })
    
    }

  }



  const toggleMute = (data, socket) => {
    const { roomId, socketId, isMuted } = data
    console.log('server-mute', data);
    io.to(roomId).emit("toggle-mute", {socketId, isMuted})
  }

  const toggleRecord = (data, socket) => {
    const { roomId, isRecording } = data
    console.log('server-record', data);
    io.to(roomId).emit("toggle-record", {isRecording})
  }

  const socketIdHandler = async (data, socket) => {
    const roomParticipant = await RoomParticipants.findOne({ user: data.userId })
    if (roomParticipant) {
      roomParticipant.socketId = socket.id;
      await roomParticipant.save()
    }

    // const notifyUser = (data, socket) => {
    //   socket.to(userId).emit("notify-user", data)
    // }
  }

  const handleRecording = async (data,socket) => {
    const {room,message} = data;
    const participants = await RoomParticipants.find({room})

    if(participants && participants.length >= 1){
      participants.forEach(user=>{
        if(user.socketId !== socket.id){
          io.to(user.socketId).emit("server-message",{message})
        }
      })
    }
  }


  const hostMuteAll = async(data,socket) =>{
    const {roomId:room,muteAll} = data;
    console.log("muteAll",muteAll)
    const participants = await RoomParticipants.find({room,isRoomHost:false})
    if(participants && participants.length >= 1){
      participants.forEach(user=>{
        io.to(user.socketId).emit("host-mute-all",{muteAll})
      })
    }
  }


  io.on("connection", (socket) => {
    console.log(`user connected ${socket.id}`);

    socket.on("user-id", async (data) => {
      // await socketIdHandler(data,socket)
      const { userId, roomId } = data;
      const roomParticipant = await RoomParticipants.findOne({ user: userId, room: roomId })
      if (roomParticipant && roomParticipant.socketId !== socket.id) {
        roomParticipant.socketId = socket.id;
      //  roomParticipant.connected = true;
        await roomParticipant.save()
        const room = Object(roomId).toString()
        socket.join(room);
      }
    })

    socket.on("create-new-room", async (data) => {
      await createNewRoomHandler(data, socket);
    });

    socket.on("join-room", async (data) => {
      await joinRoomHandler(data, socket);
    });

    socket.on("leave-meeting", (data) => {
      disconnectHandler(data, socket);
    });

    socket.on("reconnect", (data) => {
      console.log("reconnect-->", data)
    })

    socket.on("conn-signal", (data) => {
      signalingHandler(data, socket);
    });

    socket.on("conn-init", (data) => {
      initializeConnectionHandler(data, socket);
    });

    socket.on("direct-message", async (data) => {
      console.log("direct-message-->", data)
      await directMessageHandler(data, socket);
    });


    socket.on("get-messages", async data => {
      await getMessages(data, socket.id)
    })

    socket.on("group-message", async (data) => {
      console.log("group-message-->", data)
      await groupMessageHandler(data, socket)
    })

    socket.on("system-end-session", async (data) => await systemEndSessionHandler(data, socket))
    
    socket.on("start-record", async(data)=> await handleRecording(data,socket))
    socket.on("stop-record", async(data)=> await handleRecording(data,socket))

    socket.on("mute-all-users",async(data)=>await hostMuteAll(data,socket))
  });


}
