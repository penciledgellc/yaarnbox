import React, { useEffect, useState, useContext } from "react";
import VCTop from "./VC_Top/VC_Top";
import "./VC.css";
// import Data from "./VC_data";
import VCSide from "./VC_Side/VC_Side";
import VCLive from "./VC_Main/VCLive";
import * as webRTCHandler from "../../../utils/webRTCHandler";
import { UserContext } from "../../../context/UserContext";
import { useSelector,useDispatch } from "react-redux";
import { useLocation } from "react-router-dom";
import { connectWithSocketIOServer, endSession } from "../../../utils/wss";
import { toast } from "react-toastify";
import { getRoomGroupMessages } from "../../../services/userService";
import {setMessages} from "../../../store/meeting";



export  function roomDuration(duration){
    const toMilliseconds = (hrs,min,sec) => (hrs*60*60+min*60+sec)*1000;
    switch (duration) {
        case "5mins":
            return {milSecs:toMilliseconds(0,5,0),
                data:{hours:0,minutes:5,seconds:0}
            }
        case "30 mins":
            return {milSecs:toMilliseconds(0,30,0),
                data:{hours:0,minutes:30,seconds:0}
            }
    case "45mins":
    return  {milSecs:toMilliseconds(0,45,0),
        data:{hours:0,minutes:45,seconds:0}
    }
    case "1hr":
        return {milSecs:toMilliseconds(1,0,0),
            data:{hours:1,minutes:0,seconds:0}        }
    case "3hrs":
    return {milSecs:toMilliseconds(3,0,0),
        data:{hours:3,minutes:0,seconds:0}        
    }
    case "4hrs":
        return {milSecs:toMilliseconds(4,0,0),
            data:{hours:4,minutes:0,seconds:0}        
        }
        default:
            return 1000;
    }
    
}

const VC = () => {
    const { isRoomHost, roomId, participants: meetParticipants,messages} = useSelector(state => state.meet)
    const { state } = useLocation()
    const dispatch = useDispatch()
    // const [participants, setParticipants] = useState(Data.participants);
    // const [gcMessages, setGcMessages] = useState(Data.GC);
    const [showSide, setShowSide] = useState(false);

    const updateParticipants = () => {
        // const updatedArray = 
    }
    const showSideView = () => {
        setShowSide(true);
    }
    const hideSideView = () => {
        setShowSide(false);
    }

    const { user, userTokenDetails } = useContext(UserContext)


    const getLocalInitConn = async () => {
        if (userTokenDetails?.accountType === "participant") {
            await webRTCHandler.getLocalPreviewAndInitRoomConnection(isRoomHost, roomId, userTokenDetails.id, user.user)
        } else if (userTokenDetails?.accountType === "client") {
            // if(!state.projectId || !state.title) return navigate("/dashboard/projects") 
            //    else{
            await webRTCHandler.getLocalPreviewAndInitRoomConnection(isRoomHost, roomId, userTokenDetails.id, user.user, state.projectId, state.title)
            //    }
        }

    }

    useEffect(() => {
        getLocalInitConn()
    }, [])

//     useEffect(()=>{
//         if(userTokenDetails?.token&&roomId&&messages.length===0){
// getRoomGroupMessages(userTokenDetails?.token,userTokenDetails?.accountType,roomId).then(res=>{
//     console.log(res)
// }).catch(err=>console.log(err))
// }
//     },[])




    // useEffect(() => {
    //     window.addEventListener("load", () => {
    //         console.log("Page got refreshed!")
    //             window.location.href = state.redirectUrl;
    //     })
    // }, [])

   

    useEffect(()=>{
        console.log("VC.js rendered!!")
        setInterval(()=>{
if(roomId&&isRoomHost&&state?.duration){
endSession(roomId,state?.duration)
window.location.href = state.redirectUrl
console.log("session is over")
toast.info("Session is over!");
}
        },roomDuration(state?.duration).milSecs)
    },[roomId,isRoomHost,state?.duration])
  
//   useEffect(()=>{
//   console.log("App.js mounted")
// if(userTokenDetails?.token&&roomId&&messages?.length===0){
//   console.log("get room messages fetcher ran")
//   getRoomGroupMessages(userTokenDetails.token,userTokenDetails.accountType,roomId).then(res=>{
//     console.log(res)
// dispatch(setMessages(res.data))
//   }).catch(err=>console.log(err))
// }
//   })

    return (
        <div className="VC">
            <VCTop />
            <div className="VC_mid">
                <VCLive
                    showSide={showSide}
                    showSideView={showSideView}
                />
                <VCSide
                    hideSideView={hideSideView}
                    showSide={showSide}
                />
            </div>
        </div>
    )
}

export default VC;