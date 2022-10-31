import React, { useState, useContext, useRef, useEffect } from "react";
import BreadCrumb from "../../../../../components/Breadcrumb/Breadcrumb2";
import { Routes, Route, Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import image2 from "../../../../../assets/Ellipse 5.png";
import "../projects_view/Projects.css";
import "./View.css";
import data from "./data";
import BarChart from "../../../../../components/BarChart";
import DoughnutChart from "../../../../../components/Doughnuts";
import CustomPolls from "../../../../../components/Polls/Polls";
import ParticipantsLists from "./ViewRoutes/ParticipantsLists";
import { useProjectsContext } from "../../../../../context/ProjectsContext";
import { UserContext, yaarnBoxMaxToken } from "../../../../../context/UserContext";
import { getAllProjects, getPolls, getSurveys, getTrivias, getClientAnalytics } from "../../../../../services/userService";
import { toast } from "react-toastify";
import { LoadingSpinner } from "../../../../../components/LoadingSpinner/Spinner";
import ViewPolls from "../view_quan_items/polls_view/ViewPolls";
import ViewSurvey from "../view_quan_items/survey_view/ViewSurvey";
import ViewTrivias from "../view_quan_items/trivia_view/ViewTrivias";
import moment from "moment";

const Views = () => {

    const [selectedInsights, setSelectedInsights] = useState("polls");
    const loadArr = (arr) => {
        const updatedData = [];
        const inc = window.innerWidth <= 770 ? 1 : 2;
        for (var i = 0; i < arr.length; i += inc) updatedData.push(arr.slice(i, i + inc));
        return updatedData;
    }
    const initial = loadArr(data[selectedInsights]);
    const [currentInsight, setCurrentInsight] = useState([]);
    const [currentIdx, setCurrentIdx] = useState(0);
    const images = new Array(30).fill({
        img: image2,
        name: "Yaarnbox Participant"
    });

    const updater = (arr, inc) => {
        const updatedData = [];
        if (!arr) {
            for (var i = 0; i < [].length; i += inc) updatedData.push([].slice(i, i + inc));
            return setCurrentInsight(updatedData);
        }
        for (var i = 0; i < arr.length; i += inc) updatedData.push(arr.slice(i, i + inc));
        setCurrentInsight(updatedData);
    }
    const handleResize = () => {
        function updateDataOnResize(inputData, dataKey) {
            if (window.innerWidth <= 770) updater(inputData[dataKey], 1);
            else updater(inputData[dataKey], 2);
        }
        if (!analyticsData) return

        return

        if (selectedInsights === "polls") return updateDataOnResize(analyticsData, "pollData")
        if (selectedInsights === "surveys") return updateDataOnResize(analyticsData, "surveyData")
        if (selectedInsights === "trivias") return updateDataOnResize(analyticsData, "triviaData")
    }
    useEffect(() => {
        window.addEventListener("resize", handleResize);
        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    const handleSelectedInsight = (val) => {
        setSelectedInsights(val);
        setCurrentIdx(0);

        function updateDataShown(inputData, dataKey) {
            if (window.innerWidth <= 770) updater(inputData[dataKey], 1);
            else updater(inputData[dataKey], 2);
        }

        if (!analyticsData) return

        if (val === "polls") return updateDataShown(analyticsData, "pollData")
        if (val === "surveys") return updateDataShown(analyticsData, "surveyData")
        if (val === "trivias") return updateDataShown(analyticsData, "triviaData")
    }

    const handleLeftSlide = () => {
        const newIdx = Math.max(0, currentIdx - 1);
        setCurrentIdx(newIdx);
        const ele = document.getElementById(`${selectedInsights}-${newIdx}`);
        if (ele) ele.scrollIntoView({ behavior: "smooth" });
    }

    const handleRightSlide = () => {
        const newIdx = Math.min(currentInsight.length - 1, currentIdx + 1)
        setCurrentIdx(newIdx);
        const ele = document.getElementById(`${selectedInsights}-${newIdx}`);
        if (ele) ele.scrollIntoView({ behavior: "smooth" });
    }
    const [params, setParams] = useSearchParams();
    const { projects, setProjects } = useProjectsContext();
    const navigate = useNavigate();
    const [currentData, setCurrentData] = useState({});
    const [dataLoading, setDataLoading] = useState(false);
    const [linkToQuanItem, setLinkToQuanItem] = useState(null);
    const [viewQuanItemActive, setViewQuanItem] = useState(null);
    const [quanItemData, setQuanItemData] = useState([]);
    const { userTokenDetails } = useContext(UserContext);
    const [quanDataLoading, setQuanDataLoading] = useState(false);
    const [analyticsDataLoading, setAnalyticsDataLoading] = useState(false);
    const [analyticsData, setAnalyticsData] = useState({});

    const handleLinkToQuanItemClick = (e) => {
        e.preventDefault();

        if (!linkToQuanItem) return
        console.log(linkToQuanItem)
        navigate(linkToQuanItem);
    }

    useEffect(() => {
        localStorage.removeItem("projectType");
        localStorage.removeItem("project_id");
        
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

    useEffect(() => {
        const currentProjectId = params.get('id');
        const view = params.get('view');

        const token = localStorage.getItem(yaarnBoxMaxToken);
        if (!token) return setViewQuanItem(false)

        if (currentProjectId) {
            setAnalyticsDataLoading(true);

            getClientAnalytics(token, "clients", currentProjectId).then(res => {
                console.log("analytic data ->", res.data)
                setAnalyticsData(res.data);
                setAnalyticsDataLoading(false);

                if (selectedInsights === "polls") return setCurrentInsight(loadArr(res.data["pollData"]))
                if (selectedInsights === "surveys") return setCurrentInsight(loadArr(res.data["surveyData"]))
                if (selectedInsights === "trivias") return setCurrentInsight(loadArr(res.data["triviaData"]))
            }).catch(err => {
                setAnalyticsDataLoading(false);
                toast.error(err.response.data ? err.response.data : err.message);
            })
        }

        if ((!currentProjectId) || (!view)) return setViewQuanItem(false);

        setSelectedInsights(view);
        setQuanDataLoading(true);

        switch (view) {
            case "polls":
                getPolls(token, "clients", currentProjectId).then(res => {
                    console.log('poll data ->', res.data);
                    setQuanItemData(res.data);
                    setQuanDataLoading(false);
                }).catch(err => {
                    console.log(err);
                    setQuanDataLoading(false);
                    toast.error(err.response.data ? err.response.data : err.message);
                })
                break;
            case "surveys":
                getSurveys(token, "clients", currentProjectId).then(res => {
                    console.log('survey data ->', res.data);
                    setQuanItemData(res.data);
                    setQuanDataLoading(false);
                }).catch(err => {
                    console.log(err);
                    setQuanDataLoading(false);
                    toast.error(err.response.data ? err.response.data : err.message);
                })
                break;
            case "trivias":
                getTrivias(token, "clients", currentProjectId).then(res => {
                    console.log('trivia data ->', res.data);
                    setQuanItemData(res.data);
                    setQuanDataLoading(false);
                }).catch(err => {
                    console.log(err);
                    setQuanDataLoading(false);
                    toast.error(err.response.data ? err.response.data : err.message);
                })
                break;
            default:
                console.log("invalid selection");
                setQuanDataLoading(false);
                break;
        }
        setViewQuanItem(true);

    }, [params])

    useEffect(() => {
        const currentProjectId = params.get('id');

        if (!currentProjectId) return;
        const foundProject = projects.find(project => project._id === currentProjectId);

        if (!foundProject) return;

        setCurrentData(foundProject);

        if (selectedInsights === "polls") return setLinkToQuanItem(`/client/dashboard/projects/quantitative-view/?id=${currentProjectId}&view=polls`)
        if (selectedInsights === "surveys") return setLinkToQuanItem(`/client/dashboard/projects/quantitative-view/?id=${currentProjectId}&view=surveys`)
        if (selectedInsights === "trivias") return setLinkToQuanItem(`/client/dashboard/projects/quantitative-view/?id=${currentProjectId}&view=trivias`)

    }, [params, projects, selectedInsights]);

    return (
        <div className="projects_view_full">
            <div className="projects_view_wrapper">
                <div className="projects_view_content">
                    <div className="projects_breadcrumb">
                        <BreadCrumb lists={["Projects"]} />
                    </div>
                    <h1 className="big_h1">{currentData.title}</h1>
                    <span className="big_span">
                        {!viewQuanItemActive ? 'See how your research is doing' : `See how your ${selectedInsights} will look like`}
                    </span>
                    <div className="projects_views">
                        {
                            dataLoading ? <LoadingSpinner width={"6rem"} height={"6rem"} /> :

                                viewQuanItemActive ? <>
                                    {
                                        linkToQuanItem && linkToQuanItem.split("&view=")[1] === "polls" ?
                                            <ViewPolls data={quanItemData} dataLoading={quanDataLoading} projectId={params.get('id')} endDate={currentData.endDate} /> :

                                            linkToQuanItem && linkToQuanItem.split("&view=")[1] === "surveys" ?
                                                <ViewSurvey data={quanItemData} dataLoading={quanDataLoading} projectId={params.get('id')} endDate={currentData.endDate} /> :

                                                linkToQuanItem && linkToQuanItem.split("&view=")[1] === "trivias" ?
                                                    <ViewTrivias data={quanItemData} dataLoading={quanDataLoading} projectId={params.get('id')} endDate={currentData.endDate} /> :

                                                    <>Item not found</>
                                    }
                                </> :
                                    <div className="projects_views_content">
                                        <div className="PV_field">
                                            <span className="Projects_views_top">
                                                <span>Research Objective</span>
                                                <span>
                                                    <svg width="25" height="25" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M14.5 0C6.49263 0 0 6.49263 0 14.5C0 22.5074 6.49263 29 14.5 29C22.5074 29 29 22.5074 29 14.5C29 6.49263 22.5074 0 14.5 0ZM14.5 26.5402C7.85201 26.5402 2.45982 21.148 2.45982 14.5C2.45982 7.85201 7.85201 2.45982 14.5 2.45982C21.148 2.45982 26.5402 7.85201 26.5402 14.5C26.5402 21.148 21.148 26.5402 14.5 26.5402Z" fill="#b9b9b9" />
                                                        <path d="M20.1549 18.5976L15.5395 15.2606V7.25002C15.5395 7.10761 15.423 6.99109 15.2806 6.99109H13.7238C13.5814 6.99109 13.4648 7.10761 13.4648 7.25002V16.1636C13.4648 16.2478 13.5037 16.3255 13.5717 16.374L18.925 20.2774C19.0415 20.3615 19.2033 20.3356 19.2875 20.2223L20.2132 18.9601C20.2973 18.8403 20.2714 18.6785 20.1549 18.5976Z" fill="#b9b9b9" />
                                                    </svg>
                                                    <span>Time left : 
                                                        {
                                                            moment(currentData.endDate).diff(moment(new Date()), "days") > 0 ?
                                                            moment(currentData.endDate).diff(moment(new Date()), "days") + "days" :
                                                            moment(currentData.endDate).diff(moment(new Date()), "hours") > 0 ?
                                                            moment(currentData.endDate).diff(moment(new Date()), "hours") + "hours" :
                                                            moment(currentData.endDate).diff(moment(new Date()), "minutes") > 0 ?
                                                            moment(currentData.endDate).diff(moment(new Date()), "minutes") + "minutes" :
                                                            moment(currentData.endDate).diff(moment(new Date()), "seconds") > 0 ?
                                                            moment(currentData.endDate).diff(moment(new Date()), "seconds") + "seconds" :
                                                            "Time up"
                                                        }
                                                    </span>
                                                </span>
                                            </span>
                                            <div className="PV_field_box">
                                                {/* <span> */}
                                                {
                                                    !currentData.goal ? <></> :
                                                        currentData.goal.includes("<") ?
                                                            <div dangerouslySetInnerHTML={{ __html: currentData.goal }}></div> :
                                                            <>{currentData.goal}</>
                                                }
                                                {/* </span> */}
                                            </div>
                                        </div>
                                        <div className="PV_field">
                                            <div className="data__Insight__Title__Item">
                                                <span>Participants</span>
                                                {/* <Link to={`/client/dashboard/projects/create/invite?projectId=${currentData._id}&researchType=quantitative`}
                                                    className="PV_links"
                                                    style={{ textDecoration: "none" }}
                                                >
                                                    <>Invite participant</>
                                                </Link> */}
                                            </div>
                                            <div className="PV_field_box">
                                                <div className="Participants_pics">
                                                    {currentData?.projectParticipants?.slice(0, 15).map((val, idx) => (
                                                        <img src={val?.participant?.image_url ? val?.participant?.image_url : image2} key={idx} />
                                                    ))}
                                                </div>
                                                <div className="Participants_div_base">
                                                    <span>{currentData.participantsCount > 15 ?  15` +` : currentData.participantsCount} participants</span>
                                                    {currentData?.projectParticipants?.length >= 1 && <Link to="participants"
                                                        className="PV_links"
                                                        style={{ textDecoration: "none" }}>
                                                        View all
                                                    </Link>}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="PV_field">
                                            <div className="data__Insight__Title__Item">
                                                <span>Data insight</span>
                                                <Link to="#"
                                                    className="PV_links"
                                                    style={{ textDecoration: "none" }}
                                                    onClick={handleLinkToQuanItemClick}
                                                >
                                                    <>View all {selectedInsights}</>
                                                </Link>
                                            </div>
                                            <div className="PV_field_box">
                                                {
                                                    analyticsDataLoading ? <LoadingSpinner width={"6rem"} height={"6rem"} /> :

                                                        <div className="Data_insight_data">
                                                            {currentIdx > 0 &&
                                                                <div className="absolute_left_slider"
                                                                    onClick={handleLeftSlide}
                                                                >
                                                                    {"<"}
                                                                </div>
                                                            }
                                                            <div className="Data_insight_charts">
                                                                {selectedInsights === "polls" &&
                                                                    <div id="polls" className="Polls">
                                                                        <div className="Display_charts"
                                                                            style={{ width: `calc(${currentInsight.length} * 100%)` }}>
                                                                            {currentInsight.map((Val, Idx) => (
                                                                                <div id={`polls-${Idx}`}
                                                                                    className="Display_chart" key={`chart${Idx}`}>
                                                                                    {Val.map((val, idx) => (
                                                                                        <div className="flex_charts" key={Idx + idx}>
                                                                                            <CustomPolls data={val} />
                                                                                        </div>
                                                                                    ))
                                                                                    }
                                                                                </div>
                                                                            ))}
                                                                        </div>
                                                                    </div>
                                                                }
                                                                {selectedInsights === "surveys" &&
                                                                    <div id="surveys" className="Surveys">
                                                                        <div className="Display_charts"
                                                                            style={{ width: `calc(${currentInsight.length} * 100%)` }}>
                                                                            {React.Children.toArray(currentInsight.map((Val, Idx) => {
                                                                                return <>
                                                                                    {React.Children.toArray(Val.map((val, idx) => {
                                                                                        return <>
                                                                                            {
                                                                                                !val.chartData ? <></> :
                                                                                                    val.chartData.length === 0 ? <></> :

                                                                                                        React.Children.toArray(val.chartData.map(dataItem => {

                                                                                                            if (dataItem.textType) return <></>

                                                                                                            return <div id={`surveys-${Idx}`} className="Display_chart">
                                                                                                                <div className="flex_charts">
                                                                                                                    <BarChart data={dataItem} />
                                                                                                                </div>
                                                                                                            </div>
                                                                                                        }))
                                                                                            }
                                                                                        </>
                                                                                    }))}
                                                                                </>
                                                                            }))}
                                                                        </div>
                                                                    </div>
                                                                }
                                                                {selectedInsights === "trivias" &&
                                                                    <div id="trivias" className="Trivias">
                                                                        <div className="Display_charts"
                                                                            style={{ width: `calc(${currentInsight.length} * 100%)` }}>
                                                                            {currentInsight.map((Val, Idx) => (
                                                                                <div id={`trivias-${Idx}`}
                                                                                    className="Display_chart" key={`chart${Idx}`}>
                                                                                    {/* <BarChart data={Val} /> */}
                                                                                    {Val.map((val, idx) => (
                                                                                        <div className="flex_charts" key={Idx + idx}>
                                                                                            <DoughnutChart data={val} />
                                                                                        </div>
                                                                                    ))}
                                                                                </div>
                                                                            ))}
                                                                        </div>
                                                                    </div>
                                                                }
                                                            </div>
                                                            {currentIdx < currentInsight.length - 1 &&
                                                                <div className="absolute_right_slider"
                                                                    onClick={handleRightSlide}
                                                                >
                                                                    {">"}
                                                                </div>
                                                            }
                                                        </div>
                                                }
                                                <div className="Data_insight">
                                                    <div className="Data_insight_left">
                                                        <span
                                                            onClick={() => handleSelectedInsight("polls")}
                                                            className={`Data_insight_span-1${selectedInsights === "polls"}`}>
                                                            Polls
                                                        </span>
                                                        <span
                                                            onClick={() => handleSelectedInsight("surveys")}
                                                            className={`Data_insight_span${selectedInsights === "surveys"}`}>
                                                            Survey
                                                        </span>
                                                        <span
                                                            onClick={() => handleSelectedInsight("trivias")}
                                                            className={`Data_insight_span${selectedInsights === "trivias"}`}>
                                                            Trivias
                                                        </span>
                                                    </div>
                                                    <Link to={`/client/dashboard/analytics?projectId=${currentData._id}`}
                                                        // onClick={(e) => e.preventDefault()} 
                                                        className="PV_links"
                                                        style={{ textDecoration: "none" }}>
                                                        Analyse data
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                        }

                    </div>
                </div>
                <Routes>
                    <Route
                        path="participants"
                        element={<ParticipantsLists data={currentData?.projectParticipants ? currentData?.projectParticipants : []} />}
                    />
                </Routes>
            </div>
        </div>

    )
}

export default Views;