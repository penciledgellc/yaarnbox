import React, { useEffect, useState, useContext } from "react";
import VCTop from "./VC_Top/VC_Top";
import "./VC.css";
// import Data from "./VC_data";
import VCSide from "./VC_Side/VC_Side";
import VCLive from "./VC_Main/VCLive";
import * as webRTCHandler from "../../../utils/webRTCHandler";
import { UserContext } from "../../../context/UserContext";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { connectWithSocketIOServer } from "../../../utils/wss";

const VC = () => {
    const { isRoomHost, roomId, participants: meetParticipants } = useSelector(state => state.meet)
    const { state } = useLocation()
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

    const { userTokenDetails } = useContext(UserContext)

    const getLocalInitConn = async () => {
        if (userTokenDetails?.accountType === "participant") {
            await webRTCHandler.getLocalPreviewAndInitRoomConnection(isRoomHost, roomId, userTokenDetails.id)
        } else if (userTokenDetails?.accountType === "client") {
            // if(!state.projectId || !state.title) return navigate("/dashboard/projects") 
            //    else{
            await webRTCHandler.getLocalPreviewAndInitRoomConnection(isRoomHost, roomId, userTokenDetails.id, state.projectId, state.title)
            //    }
        }

    }

    useEffect(() => {
        getLocalInitConn()
    }, [])




    useEffect(() => {
        window.addEventListener("load", () => {
            console.log("Page got refreshed!")
            if (state?.redirectUrl) {
                window.location.href = state.redirectUrl;
            } else {
                if (userTokenDetails?.accountType === "client") {
                    window.location.href = "/client/dashboard/projects"
                } else  if (userTokenDetails?.accountType === "participant"){
                    window.location.href = "/user-dashboard/research"
                }
            }

        })
    }, [userTokenDetails?.accountType,state?.redirectUrl])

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