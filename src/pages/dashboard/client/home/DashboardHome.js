import React,{useContext, useEffect,useState} from "react";
import manSearching from "../../../../assets/searching.png";
import "./DashboardHome.css";
import "../../dashboard.css";
import { UserContext, yaarnBoxMaxToken } from "../../../../context/UserContext";
import ProjectsComponent from "../../../../components/projects_component/ProjectsComponent";
import BarChart from "../../../../components/BarChart";
import DoughnutChart from "../../../../components/Doughnuts";
import { useProjectsContext } from "../../../../context/ProjectsContext";
import { getAllProjects, getClientAnalytics } from "../../../../services/userService";
import { Link } from "react-router-dom";
import ClientDashboardLayout from "../../../../components/client/ClientDashboardLayout";
import { toast } from "react-toastify";
import { LoadingSpinner } from "../../../../components/LoadingSpinner/Spinner";
import manAndWomanSvg from "../../../../assets/man_and_woman_.svg";

const DashboardHome = ({ full }) => {
    const val = ["morning","afternoon","evening","night"];
    const getGreeting = () => {
        const hr = new Date().getHours();
        if(hr < 12) return 0;
        else if(hr >= 12 && hr < 17) return 1;
        else if(hr >= 17 && hr < 21) return 2;
        else return 3;
    }
    const greeting = val[getGreeting()];
    const {user} = useContext(UserContext)
    const { projects, setProjects } = useProjectsContext();
    const [ analyticsDataLoading , setAnalyticsDataLoading ] = useState(false);
    const [ analyticsData, setAnalyticsData ] = useState(null);
    const [ lastQuantitativeProject, setLastQuantitativeProject ] = useState("");
    
    // const Data = [
    //     {
    //         title: "Dano vs Peak",
    //         desc: "This research is for qualitative analysis of both brand..."
    //     },
    //     {
    //         title: "Dano vs Peak",
    //         desc: "This research is for qualitative analysis of both brand..."
    //     },
    //     {
    //         title: "Dano vs Peak",
    //         desc: "This research is for qualitative analysis of both brand..."
    //     }
    // ];
    const Doughnutdata = {
        labels: ["Dano", "Peak", "Others"],
        data: [5, 12, 19],
        label: "Stats"
    }
    const Bardata = {
        labels: ["Sun","Mon","Tue","Wed","Thur","Fri","Sat"],
        data: [18,22,16,24,20,12,17],
        label: "Activities"
    }

    useEffect(() => {
        const token = localStorage.getItem(yaarnBoxMaxToken);

        if (!token) return;
        
        getAllProjects(token, "clients").then(res => {
            setProjects(res.data);
        }).catch(err => {
            console.log(err)
        })
    }, [])

    useEffect(() => {
        const token = localStorage.getItem(yaarnBoxMaxToken);

        if (!token || projects.length < 1 || analyticsData) return;
        
        const quantitativeProjectData = projects.filter(project => project.researchType === "quantitative").sort((a, b) => new Date(a.created) - new Date(b.created));
        if (quantitativeProjectData.length === 0) return
        
        setAnalyticsDataLoading(true);
        setLastQuantitativeProject(quantitativeProjectData[0])
        // console.log(quantitativeProjectData[0])
        getClientAnalytics(token, "clients", quantitativeProjectData[0]._id).then(res => {
            // console.log(res.data)
            setAnalyticsDataLoading(false);
            const surveyAnalyticsDataInReverse = res.data.surveyData.reverse();
            if (surveyAnalyticsDataInReverse.length < 1) return
            
            const lastSurveyAnalyticData = surveyAnalyticsDataInReverse.find(item => item.chartData.find(dataItem => dataItem.datasets))
            if (!lastSurveyAnalyticData) return
            setAnalyticsData(lastSurveyAnalyticData);
        }).catch(err => {
            console.log(err);
            setAnalyticsDataLoading(false);
            toast.error(err.response.data ? err.response.data : err.message);
        })

    }, [projects, analyticsData])    


    return (
        <ClientDashboardLayout>
 <div className={full ? "dash_home" : "dash_home_full"}>
            <div className="dash_home_wrapper">
                <div className="dash_home_content">
                    <h1>Hi, {user.user?user.user.name:""} 👋🏼</h1>
                    <span className="big_span" style={{marginTop: "5px"}}>
                        Good {greeting}, see how your research is doing
                    </span>
                    <div className="dash_home_nocontent">
                        <div className="dash_main_contents">
                            {projects?.length === 0 && 
                                <div className="home_nocontent">
                                    <img src={manSearching} />
                                    {/* <span>No Projects ?</span> */}
                                </div>
                            }
                            {projects?.length > 0 && 
                                <div className="dash_home_withcontents">
                                    <div className="withcontents_top">
                                        <span className="big">My Research</span>
                                        <Link to={'/client/dashboard/projects'} className="light_thin">See all</Link>
                                    </div>
                                    <div className="WT_scroll">
                                        <ul className="withcontents_main">
                                            {projects.slice(0, 6).map((val, idx) => (
                                                <>
                                                <li key={idx}>
                                                    <ProjectsComponent data={val} link={`/client/dashboard/projects/${val.researchType}-view/?id=${val._id}`} />
                                                </li>
                                                </>
                                            ))}
                                        </ul>
                                    </div>
                                    {/* <div className="withcontents_base"></div> */}
                                </div>
                            }
                        </div>
                        <div className="dash_main_contents">
                            {projects?.length > 0 && 
                                <div className="dash_home_charts">
                                    <div className="dash_home_charts_top">
                                        <span className="big">Data Insights</span>
                                        <Link className="light_thin" to={"/client/dashboard/analytics"}>See all</Link>
                                    </div>
                                    {
                                        analyticsDataLoading ? <LoadingSpinner width={"6rem"} height={"6rem"} /> :
                                            !analyticsData ? <div className="dash_home_no_analytics">
                                                <img src={manAndWomanSvg} alt="no data illustration" />
                                                <p>No participants have submitted any data yet in <b>{lastQuantitativeProject.title}</b>.</p>
                                            </div> :
                                            <div className="dash_home_charts_main">
                                            <div className="charts_card">
                                            {/* style={{width: "300px", height: "300px", margin: "0px auto"}}> */}
                                                <>{analyticsData && <BarChart data={analyticsData} />}</>
                                            </div>
                                            <div className="charts_card">
                                            {/* style={{width: "300px", height: "300px", margin: "0px auto"}}> */}
                                                <>{analyticsData && <DoughnutChart data={analyticsData} />}</>
                                            </div>
                                        </div>
                                    }
                                </div>
                            }
                        </div>
                        <div className="dash_main_contents"></div>
                    </div> 
                </div>
            </div>
        </div>
        </ClientDashboardLayout>
       
    )
}

export default DashboardHome;