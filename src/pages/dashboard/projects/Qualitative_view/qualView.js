import React, { useContext, useEffect, useState } from "react";
import "./qualView.css";
import BreadCrumb from "../../../../components/Breadcrumb/Breadcrumb2";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useProjectsContext } from "../../../../context/ProjectsContext";
import { UserContext, yaarnBoxMaxToken } from "../../../../context/UserContext";
import { getAllProjects } from "../../../../services/userService";
import { toast } from "react-toastify";
import { LoadingSpinner } from "../../../../components/LoadingSpinner/Spinner";
import { MeetingContext,meetActions } from "../../../../context/MeetContext";
import { checkRoom } from "../../../../services/userService";
import { useDispatch } from "react-redux";
import { setIsRoomHost } from "../../../../store/meeting";

const QualView = () => {
    const [params, setParams] = useSearchParams();
    const navigate = useNavigate();
    const [currentData, setCurrentData] = useState({});
    const { projects, setProjects } = useProjectsContext();
    const [ dataLoading, setDataLoading ] = useState(false);
    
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
            toast.error(err.response.data ? err.response.data : err.message);
            setDataLoading(false);
        })

    }, [])
    const {userTokenDetails} = useContext(UserContext)
    const [room,setRoom] = useState({
        _id:""
    })
const [roomId,setRoomId] = useState('')
const dispatch = useDispatch()

    useEffect(() => {
        const currentProjectId = params.get('id');
        
        if (!currentProjectId) return;
        const foundProject = projects.find(project => project._id === currentProjectId);

        if (!foundProject) return;
        
        setCurrentData(foundProject);
        console.log(foundProject)

        if(userTokenDetails?.token){
            checkRoom(foundProject._id,userTokenDetails?.token).then(res=>{
                console.log(res)
                setRoom(res.data)
            }).catch(err=>{
                console.log(err)
            })
        }
    }, [params, projects]);

    function handleStartSession() {
    //     meetDispatch({
    //     type:meetActions.SET_IS_ROOM_HOST,
    //     payload:true
    // }) 
    dispatch(setIsRoomHost(true))

return navigate("/client/dashboard/projects/meeting",{state:{
    projectId:currentData._id,
    title:currentData.title,
}})
    }

    // function joinRoomHandler(){
    //     meetDispatch({
    //         type:meetActions.SET_IS_ROOM_HOST,
    //         payload:true
    //     }) 
    // }

    return (
        <div className="qualview">
            <div className="qualview_wrapper">
                <div className="qualview_content">
                    <div className="projects_breadcrumb">
                        <BreadCrumb lists={["Projects"]} />
                    </div>
                    <h1>{currentData.title}</h1>
                    <span className="qualview_big" style={{marginTop: "5px"}}>
                        See how your research is doing
                    </span>
                    <div className="qualviewes">
                        <div className="qualviewes_content">
                            <div className="qualview_field">
                                <span className="qualviewes_top">
                                    <span className="qualview_big">Research Goal</span>
                                    <span>
                                        <svg width="25" height="25" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M14.5 0C6.49263 0 0 6.49263 0 14.5C0 22.5074 6.49263 29 14.5 29C22.5074 29 29 22.5074 29 14.5C29 6.49263 22.5074 0 14.5 0ZM14.5 26.5402C7.85201 26.5402 2.45982 21.148 2.45982 14.5C2.45982 7.85201 7.85201 2.45982 14.5 2.45982C21.148 2.45982 26.5402 7.85201 26.5402 14.5C26.5402 21.148 21.148 26.5402 14.5 26.5402Z" fill="#b9b9b9"/>
                                        <path d="M20.1549 18.5976L15.5395 15.2606V7.25002C15.5395 7.10761 15.423 6.99109 15.2806 6.99109H13.7238C13.5814 6.99109 13.4648 7.10761 13.4648 7.25002V16.1636C13.4648 16.2478 13.5037 16.3255 13.5717 16.374L18.925 20.2774C19.0415 20.3615 19.2033 20.3356 19.2875 20.2223L20.2132 18.9601C20.2973 18.8403 20.2714 18.6785 20.1549 18.5976Z" fill="#b9b9b9"/>
                                        </svg>
                                        <span className="qualview_big">Time left : 2hrs</span>
                                    </span>
                                </span>
                                <div className="qualview_field_box">
                                    {/* <span> */}
                                    {
                                        !currentData.goal ? <></> :
                                        currentData.goal.includes("<") ? 
                                        <div dangerouslySetInnerHTML={{__html: currentData.goal}}></div> :
                                        <>{currentData.goal}</>
                                    }
                                    {/* </span> */}
                                </div>
                            </div>
                            <div className="qualview_field">
                                <div className="Live_sessions" style={{marginTop: "20px"}}>
                                    <span className="qualview_big">Live Sessions</span>
                                    <div className="LS_div">
                                        <div className="LS_div_top">
                                            <div className="session_div">
                                              {!room._id&&<span className="qualview_big">
                                                    No active session
                                                </span>}
                                                {!room._id&&<div className="session_button"
                                                 onClick={handleStartSession}>
                                                 Start Session Now</div>}

                                                 {room._id&&
                                                 <button className="session_button" onClick={handleStartSession}>Join Room</button>
                                                 }
                                                 
                                            </div>
                                        </div>
                                        <div className="LS_div_base">
                                            <div className="LS_div_base_left">
                                                <span className="qualview_mid"
                                                style={{padding: "0px 10px 0px 0px"}}>
                                                    Word Cloud</span>
                                                <span className="qualview_mid">Heat map</span>
                                            </div>
                                            <div className="LS_div_base_right">
                                                {/* <span className="qualview_mid">Word Cloud</span> */}
                                                <span className="qualview_mid"
                                                style={{padding: "0px"}}>Analyse</span>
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

export default QualView;