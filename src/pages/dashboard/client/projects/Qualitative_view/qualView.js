import React, { useContext, useEffect, useState } from "react";
import "./qualView.css";
import BreadCrumb from "../../../../../components/Breadcrumb/Breadcrumb2";
import { Link, Routes, Route, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { MeetingContext, meetActions } from "../../../../../context/MeetContext";
import { checkRoom, generateAnalyticalData, getAllProjects, getGroupMessages } from "../../../../../services/userService"
import { UserContext, yaarnBoxMaxToken } from "../../../../../context/UserContext";
import { useDispatch } from "react-redux";
import { setIsRoomHost } from "../../../../../store/meeting";
import { useProjectsContext } from "../../../../../context/ProjectsContext";
import { toast } from "react-toastify";
import image2 from "../../../../../assets/Ellipse 5.png";
import ParticipantsLists from "../View/ViewRoutes/ParticipantsLists"
import moment from "moment";
import { checkRoomStatus,getRoomGroupMessages } from "../../../../../services/userService";
import {setMessages} from "../../../../../store/meeting"

const QualView = () => {
    const [params, setParams] = useSearchParams();
    const navigate = useNavigate();
    const [currentData, setCurrentData] = useState({});
    const { projects, setProjects } = useProjectsContext();
    const [dataLoading, setDataLoading] = useState(false);
    const { pathname } = useLocation()

    useEffect(() => {
        if (projects.length > 1) return

        setDataLoading(true);

        const token = localStorage.getItem(yaarnBoxMaxToken);
        if (!token) return setDataLoading(false);

        getAllProjects(token, userTokenDetails.accountType === "client" ? "clients" : "").then(res => {
            setProjects(res.data);
            setDataLoading(false);
        }).catch(err => {
            console.log(err);
            toast.error(err.response.data);
            setDataLoading(false);
        })

    }, [])
    const { userTokenDetails } = useContext(UserContext)
    const [room, setRoom] = useState({
        participant: { _id: "",room:"" },
        participants: []
    })
    const [roomId, setRoomId] = useState('')
    const dispatch = useDispatch()

    useEffect(() => {
        const currentProjectId = params.get('id');

        if (!currentProjectId) return;
        const foundProject = projects.find(project => project._id === currentProjectId);

        if (!foundProject) return;

        setCurrentData(foundProject);
        console.log(foundProject)

        if (userTokenDetails?.token) {
            checkRoom(currentProjectId, userTokenDetails?.token).then(res => {
                console.log(res)
                setRoom({ participant: res.data.participant, participants: res.data.participants })
            }).catch(err => {
                console.log(err)
            })
        }
    }, [params, projects]);

    const meetId = "12345"
   async function handleStartSession() {
        try {
            if(!userTokenDetails?.token) return;
            const {data} = await checkRoomStatus(meetId,
                userTokenDetails.token,
                userTokenDetails.accountType,currentData._id)
                if(data.done) return toast.info('The Session is over!')
                // if (moment(currentData.startDate).diff(moment(new Date()), "seconds") < 0 || moment(currentData.startDate).diff(moment(new Date()), "seconds") === 0) return toast.info("Sorry, this project has ended");
                // if(room.participant.room){
                //     // getRoomGroupMessages(userTokenDetails?.token,"client",room.participant.room).then(res=>{
                //     //     console.log(res)
                //     //     dispatch(setMessages(res.data))
                //     // }).catch(err=>console.log(err))
                //     const response = await getRoomGroupMessages(userTokenDetails?.token,"client",room.participant.room) 
                //     console.log(response)
                //     dispatch(setMessages(response.data))
                // }
            dispatch(setIsRoomHost(true))
            return navigate("/meeting", {
                state: {
                    projectId: currentData._id,
                    title: currentData.title,
                    duration: currentData.duration,
                    redirectUrl: `${pathname}?id=${currentData._id}`
                }
            })
        } catch (err) {
            console.log(err)
            toast.error('Something went wrong!')
        }
    
    }

    // function joinRoomHandler(){
    //     meetDispatch({
    //         type:meetActions.SET_IS_ROOM_HOST,
    //         payload:true
    //     }) 
    // }

    console.log(pathname)

    const [dataType, setDataType] = useState("wordcloud");
    const [groupMessages, setGroupMessages] = useState([])
    const [imgCloudData, setImgCloudData] = useState('')
    const [imgHeatData, setImgHeatData] = useState('')
    const [showCloud, setShowCloud] = useState(false)
    const [showHeat, setShowHeat] = useState(false)
    // const [showCloudImage,setShowCloudImage]=useState('')
    // const [showheatImage,setShowheatImage]=useState('')

    useEffect(() => {
        if (userTokenDetails?.token && currentData._id) {
            getGroupMessages(userTokenDetails?.token, currentData._id).then(res => {
                console.log(res)
                setGroupMessages(res.data)
            }).catch(err => {
                console.log(err)
            })
        }

    }, [dataType, currentData?._id])



    function generateTextFile() {
        let copiedData = []
        groupMessages.map(message => {
            copiedData.push(`name:${message.name}\ncontent:${message.content}\n\n`)
        })
        var data = new Blob([copiedData.join('')], { type: "text/plain;charset=utf-8" });
        const file = new File([data], 'data.txt', {
            type: data.type,
        });
        return file
    }

    useEffect(() => {
        if (groupMessages.length > 0) {
            const formData = new FormData()
            const file = generateTextFile()
            formData.append("file", file)
            generateAnalyticalData("wordcloud", formData).then(res => {
                console.log(res)
                setImgCloudData(res.data.image)
            }).catch(err => {
                console.log(err)
            })

            generateAnalyticalData("heatmap", formData).then(res => {
                console.log(res)
                setImgHeatData(res.data.image)
            }).catch(err => {
                console.log(err)
            })
        }
    }, [groupMessages.length])


    const handleShowCloud = async () => {

        if (showHeat) {
            setShowHeat(false)
            if (imgCloudData.length > 0) {
                setShowCloud(!showCloud)
            }
        } else {
            if (imgCloudData.length > 0) {
                setShowCloud(!showCloud)
            }
        }
    }

    const handleShowHeat = async () => {
        if (showCloud) {
            setShowCloud(false)
            if (imgHeatData.length > 0) {
                setShowHeat(!showHeat)
            }
        } else {
            if (imgHeatData.length > 0) {
                setShowHeat(!showHeat)
            }
        }
    }

    return (
        <div className="qualview">
            <div className="qualview_wrapper">
                <div className="qualview_content">
                    <div className="projects_breadcrumb">
                        <BreadCrumb lists={["Projects"]} />
                    </div>
                    <h1>{currentData.title}</h1>
                    <span className="qualview_big" style={{ marginTop: "5px" }}>
                        See how your research is doing
                    </span>
                    <div className="qualviewes">
                        <div className="qualviewes_content">
                            <div className="qualview_field">
                                <span className="qualviewes_top">
                                    <span className="qualview_big">Research Objective</span>
                                    <span>
                                        <svg width="25" height="25" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M14.5 0C6.49263 0 0 6.49263 0 14.5C0 22.5074 6.49263 29 14.5 29C22.5074 29 29 22.5074 29 14.5C29 6.49263 22.5074 0 14.5 0ZM14.5 26.5402C7.85201 26.5402 2.45982 21.148 2.45982 14.5C2.45982 7.85201 7.85201 2.45982 14.5 2.45982C21.148 2.45982 26.5402 7.85201 26.5402 14.5C26.5402 21.148 21.148 26.5402 14.5 26.5402Z" fill="#b9b9b9" />
                                            <path d="M20.1549 18.5976L15.5395 15.2606V7.25002C15.5395 7.10761 15.423 6.99109 15.2806 6.99109H13.7238C13.5814 6.99109 13.4648 7.10761 13.4648 7.25002V16.1636C13.4648 16.2478 13.5037 16.3255 13.5717 16.374L18.925 20.2774C19.0415 20.3615 19.2033 20.3356 19.2875 20.2223L20.2132 18.9601C20.2973 18.8403 20.2714 18.6785 20.1549 18.5976Z" fill="#b9b9b9" />
                                        </svg>
                                        {/* <span className="qualview_big">Time left : 
                                            {
                                                moment(currentData.startDate).diff(moment(new Date()), "days") > 0 ?
                                                moment(currentData.startDate).diff(moment(new Date()), "days") + "days" :
                                                moment(currentData.startDate).diff(moment(new Date()), "hours") > 0 ?
                                                moment(currentData.startDate).diff(moment(new Date()), "hours") + "hours" :
                                                moment(currentData.startDate).diff(moment(new Date()), "minutes") > 0 ?
                                                moment(currentData.startDate).diff(moment(new Date()), "minutes") + "minutes" :
                                                moment(currentData.startDate).diff(moment(new Date()), "seconds") > 0 ?
                                                moment(currentData.startDate).diff(moment(new Date()), "seconds") + "seconds" :
                                                "Time up"
                                            }
                                        </span> */}
                                        <span className="qualview_big">Duration : {currentData?.duration}
                                      
                                        </span>
                                    </span>
                                </span>

                                <div className="qualview_field_box">
                                    {/* <span> */}
                                    {
                                        !currentData.goal ? <></> :
                                            currentData.goal.includes("<") ?
                                                <div dangerouslySetInnerHTML={{ __html: currentData.goal }}></div> :
                                                <>{currentData.goal}</>
                                    }
                                    {/* </span> */}
                                </div>

                                <div className="PV_field">
                                    <div className="data__Insight__Title__Item">
                                        <span>Participants</span>
                                        <Link to={`/client/dashboard/projects/create/invite?projectId=${currentData._id}&researchType=quantitative`}
                                            className="PV_links"
                                            style={{ textDecoration: "none" }}
                                        >
                                            <>Invite participant</>
                                        </Link>
                                    </div>
                                    <div className="PV_field_box">
                                        <div className="Participants_pics">
                                            {room.participants.slice(0, 15).map((val, idx) => (
                                                <img src={val?.participant?.image_url ? val?.participant?.image_url : image2} key={idx} />
                                            ))}
                                        </div>
                                        <div className="Participants_div_base">
                                            <span>{room.participants.length > 15 ? 15` +`  : room.participants.length} participants</span>
                                            {room.participants.length >= 1 && <Link to="participants"
                                                className="PV_links"
                                                style={{ textDecoration: "none" }}>
                                                View all
                                            </Link>}
                                        </div>
                                    </div>
                                </div>


                            </div>

                            <div>

                            </div>

                            <div className="qualview_field">
                                <div className="Live_sessions" style={{ marginTop: "20px" }}>
                                    <span className="qualview_big">Live Sessions</span>
                                    <div className="LS_div">
                                        {imgCloudData.length > 0 && showCloud ? <img src={`data:image/png;base64,${imgCloudData}`}
                                            style={{ width: "100%", height: "100%" }} id="analytical-image-cloud" /> : null}
                                        {imgHeatData.length > 0 && showHeat ? <img src={`data:image/png;base64,${imgHeatData}`}
                                            style={{ width: "100%", height: "100%" }} id="analytical-image-image" /> : null}
                                        {!showCloud && !showHeat && <div className="LS_div_top">
                                            <div className="session_div">
                                                {!room.participant._id && <span className="qualview_big">
                                                    No active session
                                                </span>}
                                                {!room.participant._id && <div className="session_button"
                                                    onClick={handleStartSession}>
                                                    Start Session Now</div>}

                                                {room.participant._id.length > 1 &&
                                                    <button className="roomId-join-btn" onClick={handleStartSession}>Join Room</button>
                                                }

                                            </div>
                                        </div>}

                                        <div className="LS_div_base">
                                            {/* <div className="LS_div_base_left">
                                                <span className="qualview_mid"
                                                style={{padding: "0px 10px 0px 0px",color:showCloud&&"#0076F7"}} 
                                                onClick={()=>handleShowCloud()}
                                                >
                                                    Word Cloud</span>
                                                <span className="qualview_mid"
                                                 onClick={()=> handleShowHeat()}
                                                 style={{color:showHeat&&"#0076F7"}}
                                                 >Heat map</span>
                                            </div> */}
                                            <div className="LS_div_base_right">
                                                {/* <span className="qualview_mid">Word Cloud</span> */}
                                                <Link style={{ textDecoration: "none", color: "#000" }} to={`/client/dashboard/analytics?projectId=${currentData._id}`}>
                                                    Analyse
                                                </Link>

                                                {/* <span className="qualview_mid"
                                                style={{padding: "0px"}} >Analyse</span> */}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
                <Routes>
                    <Route path="participants"
                        element={<ParticipantsLists data={room.participants} />}
                    />
                </Routes>
            </div>
        </div>
    )
}

export default QualView;