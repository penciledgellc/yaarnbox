import React, { useEffect } from "react";
import "./user_dashboard_home.css";
import manSearching from "../../../assets/man_and_woman.png";
import "../Index.css";
import { Link, useParams } from "react-router-dom";
import ProjectsComponent from "../../../components/projects_component/ProjectsComponent";
import LineChart from "../../../components/LineChart";
import { useContext } from "react";
import { UserContext, yaarnBoxMaxToken } from "../../../context/UserContext";
import { getAllProjects, getParticipantEarningsHistory, participantJoinProject } from "../../../services/userService";
import { useProjectsContext } from "../../../context/ProjectsContext";
import data from "../Research/ViewResearch/data"
import { useState } from "react";
import { toast } from "react-toastify";
import { LoadingSpinner } from "../../../components/LoadingSpinner/Spinner";
import manSearching2 from "../../../assets/searching.png";

const UserDashboardHome = ({ full }) => {
    const val = ["morning","afternoon","evening","night"];
    const getGreeting = () => {
        const hr = new Date().getHours();
        if(hr < 12) return 0;
        else if(hr >= 12 && hr < 17) return 1;
        else if(hr >= 17 && hr < 21) return 2;
        else return 3;
    }
    const greeting = val[getGreeting()];
    const { user, userTokenDetails } = useContext(UserContext);
    const { projects, setProjects } = useProjectsContext();
    const [ loading, setLoading ] = useState(false);
    const Data = data.slice(0, 6);
    const { projectId } = useParams();
    const [ walletHistoryLoading, setWalletHistoryLoading ] = useState(false);
    const [ walletHistoryData, setWalletHistoryData ] = useState(null);
    
    const Bardata = {
        labels: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
        data: [18,22,16,24,2,12,17,3,5,10,8,9],
        label: "Earnings"
    }

    useEffect(() => {
        if (!projectId) return
        
        const token = localStorage.getItem(yaarnBoxMaxToken);
        if (!token) return;

        participantJoinProject(token, projectId).then(res => {
            toast.success("Successfully joined project!");
            setProjects(prevProjects => { return [ res.data, ...prevProjects ]});
        }).catch(err => {
            console.log(err)
            setLoading(false);
            toast.error(err.response.data ? err.response.data : err.message);
        });
        
    }, [])

    useEffect(() => {
        const token = localStorage.getItem(yaarnBoxMaxToken);

        if (!token) return;

        setLoading(true);
        setWalletHistoryLoading(true);

        getAllProjects(token, userTokenDetails.accountType === "participant" ? "participants" : "").then(res => {
            setProjects(res.data);
            setLoading(false);
        }).catch(err => {
            console.log(err)
            setLoading(false);
            toast.error(err.response.data ? err.response.data : err.message);
        })

        getParticipantEarningsHistory(token).then(res => {
            // console.log(res.data);
            setWalletHistoryLoading(false);
            if (res.data.message) return
            setWalletHistoryData(res.data);
        }).catch(err => {
            console.log(err);
            setWalletHistoryLoading(false);
            toast.error(err.response.data ? err.response.data : err.message);
        })
    }, [])

    return (
        <div className={full ? "user_dash_home" : "user_dash_home_full"}>
            <div className="user_dash_home_wrapper">
                <div className="user_dash_home_content">
                    <h1>Hi, {user.user?user.user.name:""} 👋🏼</h1>
                    <span className="big" style={{marginTop: "15px", color: "#8E8E8E"}}>
                        Good {greeting}, Welcome to Yaarnbox Max
                    </span>
                    <div className="user_dash_home_nocontent">
                        <div className="user_dash_main_contents">
                            {
                                loading ? <LoadingSpinner width={"6rem"} height={"6rem"} /> :
                                
                                projects.length === 0 ?
                                <div className="home_nocontent">
                                    <img src={manSearching} />
                                    <span>No Research</span>
                                </div> :

                                projects.length > 0 && 
                                <div className="user_dash_home_withcontents">
                                    <div className="withcontents_top">
                                        <span className="big">My Research invitations</span>
                                        <Link to="/user-dashboard/research" className="light_thin"
                                        style={{textDecoration: "none"}}>See all</Link>
                                    </div>
                                    <div className="WT_scroll">
                                        <ul className="withcontents_main">
                                            {projects.slice(0, 6).map((val, idx) => (
                                                <li key={idx}>
                                                    <ProjectsComponent 
                                                    data={val} type={"user"} 
                                                    link={`/user-dashboard/research/${val.researchType==="quantitative"?`quantitative/?id=${val._id}&projectId=${val.project}`:
                                                    `join-meeting?meetId=${val.room}`}`}
                                                    />
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    {/* <div className="withcontents_base"></div> */}
                                </div>
                            }
                        </div>
                        <div className="user_dash_main_contents">
                            {projects && 
                                <div className="user_dash_home_charts">
                                    <div className="user_dash_home_charts_top">
                                        <span className="big">My Earning</span>
                                        <Link to="/user-dashboard/wallet" className="light_thin"
                                        style={{textDecoration: "none"}}>
                                            Go to wallet
                                        </Link>
                                    </div>
                                    <div className="user_dash_home_charts_main">
                                        <div className="user_dash_chart_top">
                                            <div className="total_earnings">
                                                <span style={{color: "#0B1354"}}>{user.user ? user.user.points ? user.user.points: 0: 0}</span>
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <circle cx="12" cy="12" r="12" fill="#BDBDBD"/>
                                                    <rect x="10" y="9.33337" width="3.99999" height="10.6666" rx="2" fill="white"/>
                                                    <rect x="10" y="4" width="3.99999" height="3.99999" rx="2" fill="white"/>
                                                </svg>
                                                {/* <span style={{marginLeft: "15px"}}>inf</span> */}
                                            </div>
                                            <span className="earning_small">
                                                Total points earned
                                            </span>
                                        </div>
                                        {
                                            walletHistoryLoading ? <LoadingSpinner width={"6rem"} height={"6rem"} /> :
                                            !walletHistoryData ? <div className="user_dash_no_earnings">
                                                <img src={manSearching2} alt="no earnings illustration"/>
                                                <p>You have not yet earned any points this year.</p>
                                            </div> :
                                            <div className="user_dash_chart">
                                                <LineChart type="line" data={walletHistoryData} />
                                            </div>
                                        }
                                    </div>
                                </div>
                            }
                        </div>
                        {/* <div className="user_dash_main_contents"></div> */}
                    </div> 
                </div>
            </div>
        </div>
    )
}

export default UserDashboardHome;