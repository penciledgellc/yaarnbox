import React, { useContext, useEffect, useState } from "react";
import "./joinMeeting.css";
import { useLocation, useNavigate } from "react-router-dom";
import BreadCrumb from "../../../components/Breadcrumb/Breadcrumb2";
import { MeetingContext, meetActions } from "../../../context/MeetContext";
import { checkRoom, checkRoomStatus, joinRoomMeeting } from "../../../services/userService";
import { UserContext } from "../../../context/UserContext";
import { useDispatch } from "react-redux";
import { setIsRoomHost, setRoomId as setStoreRoomId } from "../../../store/meeting";
import { getRoomDetails } from "../../../services/userService";
import { toast } from "react-toastify";

const JoinMeeting = () => {
    const { search } = useLocation();
    const navigate = useNavigate();
    const [currentData, setCurrentData] = useState({});
    const { userTokenDetails } = useContext(UserContext)
    const [room, setRoom] = useState({
        _id: "",
        goal: "",
        title: "",
        duration:""
    })
    const [roomId, setRoomId] = useState('')
    const dispatch = useDispatch()



    // useEffect(() => {
    //     if ((!location.state) || (!location.state.currentProject)) return navigate("/dashboard/projects");

    //     setCurrentData(location.state.currentProject);
    //     console.log(location.state)

    //     if(userTokenDetails?.token){
    //         checkRoom(location.state.currentProject._id,userTokenDetails?.token).then(res=>{
    //             console.log(res)
    //             setRoom(res.data)
    //         }).catch(err=>{
    //             console.log(err)
    //         })
    //     }
    // }, [location]);

    const meetId = new URLSearchParams(search).get("meetId");
    useEffect(() => {
        if (userTokenDetails?.token) {
            getRoomDetails(userTokenDetails?.token, meetId).then(res => {
                console.log(res)
                setRoom({
                    _id: "",
                    goal: res.data.project.goal,
                    title: res.data.project.title,
                    duration:res.data.project.duration
                })
            }).catch(err => {
                console.log(err)
            })
        }
    }, [])

   async function handleStartSession() {
        if (!meetId) return toast.error("Room not found!")
        try{
            if(userTokenDetails?.token){
            const {data} = await checkRoomStatus(meetId,userTokenDetails.token,userTokenDetails.accountType)
            if(!data.inSession) return toast.info('Room is not in session!')
            if(data.done) return toast.info('The Session is over!')
            else{
            dispatch(setIsRoomHost(false))
            dispatch(setStoreRoomId(meetId))
             return navigate("/user-dashboard/research/meeting",{state:{
                redirectUrl:`/user-dashboard/research/join-meeting?meetId=${meetId}`,
                duration:room.duration
            }})}}
        }catch(ex){
toast.error('Something went wrong!')
        }
       

    }

    // function joinRoomHandler(){
    //     meetDispatch({
    //         type:meetActions.SET_IS_ROOM_HOST,
    //         payload:true
    //     }) 
    // }



    return (
        <div className="joinMeeting">
            <div className="joinMeeting_wrapper">
                <div className="joinMeeting_content">
                    <div className="projects_breadcrumb">
                        <BreadCrumb lists={["Research"]} />
                    </div>
                    <h1>{room.title || ""}</h1>
                    <span className="joinMeeting_big" style={{ marginTop: "5px" }}>
                        Join this room by entering the room id
                    </span>
                    <div className="joinMeetinges">
                        <div className="joinMeetinges_content">
                            <div className="joinMeeting_field">
                                <span className="joinMeetinges_top">
                                    <span className="joinMeeting_big"> Research Goal</span>

                                    {/* <span> {room.goal}</span> */}
                                    <span>
                                        <svg width="25" height="25" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M14.5 0C6.49263 0 0 6.49263 0 14.5C0 22.5074 6.49263 29 14.5 29C22.5074 29 29 22.5074 29 14.5C29 6.49263 22.5074 0 14.5 0ZM14.5 26.5402C7.85201 26.5402 2.45982 21.148 2.45982 14.5C2.45982 7.85201 7.85201 2.45982 14.5 2.45982C21.148 2.45982 26.5402 7.85201 26.5402 14.5C26.5402 21.148 21.148 26.5402 14.5 26.5402Z" fill="#b9b9b9" />
                                            <path d="M20.1549 18.5976L15.5395 15.2606V7.25002C15.5395 7.10761 15.423 6.99109 15.2806 6.99109H13.7238C13.5814 6.99109 13.4648 7.10761 13.4648 7.25002V16.1636C13.4648 16.2478 13.5037 16.3255 13.5717 16.374L18.925 20.2774C19.0415 20.3615 19.2033 20.3356 19.2875 20.2223L20.2132 18.9601C20.2973 18.8403 20.2714 18.6785 20.1549 18.5976Z" fill="#b9b9b9" />
                                        </svg>
                                        <span className="joinMeeting_big">Time left : {room.duration}</span>
                                    </span>
                                </span>
                                <div className="joinMeeting_field_box">
                                    {/* <span> */}
                                    {
                                        !room.goal ? <></> :
                                            room.goal.includes("<") ?
                                                <div dangerouslySetInnerHTML={{ __html: room.goal }}></div> :
                                                <>{room.goal}</>
                                    }
                                    {/* </span> */}
                                </div>
                            </div>
                            <div className="joinMeeting_field">
                                <div className="Live_sessions" style={{ marginTop: "20px" }}>
                                    <span className="joinMeeting_big">Live Sessions</span>
                                    <div className="LS_div">
                                        <div className="LS_div_top">
                                            <div className="session_div">
                                                {!room.title && <span className="joinMeeting_big">
                                                    No active session
                                                </span>}
                                                {/* {!room._id&&<div className="session_button"
                                                 onClick={handleStartSession}>
                                                 Join Meeting</div>} */}
{/* 
                                                {room.title && <input type="text" className="session_input"
                                                    value={roomId}
                                                    onChange={e => setRoomId(e.target.value)} />} */}
                                                {room.title &&
                                                    <button className="session_button" style={{ width: "100%" }} onClick={handleStartSession}>Join Meeting</button>
                                                }

                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default JoinMeeting;