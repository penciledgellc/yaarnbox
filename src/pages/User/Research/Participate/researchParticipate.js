import React, { useState } from "react";
// import "../ResearchHome/ResearchParticipate.css";
import "./researchParticipate.css";
import BreadCrumb from "../../../../components/Breadcrumb/Breadcrumb2";
import check from "../../../../assets/Checkmark.png";
import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useProjectsContext } from "../../../../context/ProjectsContext";
import { UserContext, yaarnBoxMaxToken } from "../../../../context/UserContext";
import { useContext } from "react";
import { getAllProjects, getPolls, getProjectById, getQuestionnaires, getSurveys, getTrivias, submitPoll, submitQuestionnaire, submitSurvey, submitTrivia } from "../../../../services/userService";
import { toast } from "react-toastify";
import { LoadingSpinner } from "../../../../components/LoadingSpinner/Spinner";
import ViewSurvey from "../../../dashboard/projects/view_quan_items/survey_view/ViewSurvey";
import ViewPolls from "../../../dashboard/projects/view_quan_items/polls_view/ViewPolls";
import ViewTrivias from "../../../dashboard/projects/view_quan_items/trivia_view/ViewTrivias";
import ViewQuestionnaires from "../../../dashboard/projects/view_quan_items/questionnaires_view/ViewQuestionnaires";
// import "../../Research/ResearchParticipate.css";
// import { useDeferredValue } from "react";

const ParticipateResearch = () => {

    const [id, setId] = useState(0);
    const routes = ["Survey","Poll","Trivia","Questionaire"];
    const [currentData, setCurrentData] = useState({});
    const [params, setParams] = useSearchParams();
    const {projects, setProjects} = useProjectsContext();
    const [dataLoading, setDataLoading] = useState(false);
    const { userTokenDetails } = useContext(UserContext);
    const [ projectData, setProjectData ] = useState({
        surveys: [],
        trivias: [],
        polls: [],
        questionnnaires: [],
    })
    const [ surveyDataLoading, setSurveyDataLoading ] = useState(false);
    const [ pollDataLoading, setPollDataLoading ] = useState(false);
    const [ triviaDataLoading, setTriviaDataLoading ] = useState(false);
    const [ questionnaireDataLoading, setQuestionnaireDataLoading ] = useState(false);

    const handleClicked = (val) => {
        setId(val);
    }

    useEffect(() => {
        const participantProjectId = params.get('id');
        
        if (!participantProjectId) return

        setDataLoading(true);

        const token = localStorage.getItem(yaarnBoxMaxToken);
        if (!token) return setDataLoading(false);

        getProjectById(token, userTokenDetails.accountType ? userTokenDetails.accountType  : "", participantProjectId).then(res => {
            setCurrentData(res.data);
            setDataLoading(false);
        }).catch(err => {
            console.log(err);
            toast.error(err.response.data ? err.response.data : err.message);
            setDataLoading(false);
        })

    }, [])

    useEffect(() => {
        const clientProjectId = params.get('projectId');
        
        if (!clientProjectId) return;

        const token = localStorage.getItem(yaarnBoxMaxToken);
        if (!token) return
        
        setSurveyDataLoading(true);
        setPollDataLoading(true);
        setTriviaDataLoading(true);
        setQuestionnaireDataLoading(true);

        getPolls(token, userTokenDetails.accountType === "participant" ? "participants" : "", clientProjectId).then(res => {
            setProjectData((prevData) => { return { ...prevData, polls : res.data } });
            setPollDataLoading(false);
        }).catch(err => {
            console.log(err);
            setPollDataLoading(false);
            toast.error(err.response.data ? err.response.data : err.message);
        })

        getTrivias(token, userTokenDetails.accountType === "participant" ? "participants" : "", clientProjectId).then(res => {
            setProjectData((prevData) => { return { ...prevData, trivias : res.data } });
            setTriviaDataLoading(false);
        }).catch(err => {
            console.log(err);
            setTriviaDataLoading(false);
            toast.error(err.response.data ? err.response.data : err.message);
        })

        getQuestionnaires(token, userTokenDetails.accountType === "participant" ? "participants" : "", clientProjectId).then(res => {
            setProjectData((prevData) => { return { ...prevData, questionnnaires : res.data } });
            setQuestionnaireDataLoading(false);
        }).catch(err => {
            console.log(err);
            setQuestionnaireDataLoading(false);
            toast.error(err.response.data ? err.response.data : err.message);
        })

        getSurveys(token, userTokenDetails.accountType === "participant" ? "participants" : "", clientProjectId).then(res => {
            setProjectData((prevData) => { return { ...prevData, surveys : res.data } });
            setSurveyDataLoading(false);
        }).catch(err => {
            console.log(err);
            setSurveyDataLoading(false);
            toast.error(err.response.data ? err.response.data : err.message);
        })

    }, [params]);

    const handleSubmitBtnClick = (currentQuanData, dataToPost, quantitativeItemType) => {
        if (!dataToPost) return
        const token = localStorage.getItem(yaarnBoxMaxToken);

        if (!token) return

        switch (quantitativeItemType) {
            case "surveys":
                let updatedSurveyData = projectData.surveys.map(data => {
                    if (data._id === currentQuanData._id) return { ...data, answered: true }
                    return data
                })
                submitSurvey(token, "participants", currentQuanData.refToClientSurveyQuestions, dataToPost).then(res => {
                    setProjectData((prevData) => { return { ...prevData, surveys : updatedSurveyData } })
                    toast.success(res.data);
                }).catch(err => {
                    console.log(err)
                    toast.error(err.response.data ? err.response.data : err.message)
                })
                break;
            case "polls":
                let updatedPollData = projectData.polls.map(data => {
                    if (data._id === currentQuanData._id) return { ...data, answered: true }
                    return data
                })
                submitPoll(token, "participants", currentQuanData.refToClientPollQuestions, { pollOptionId: dataToPost }).then(res => {
                    setProjectData((prevData) => { return { ...prevData, polls : updatedPollData } })
                    toast.success(res.data);
                }).catch(err => {
                    console.log(err)
                    toast.error(err.response.data ? err.response.data : err.message)
                })
                break;
            case "trivias":
                let updatedTriviaData = projectData.trivias.map(data => {
                    if (data._id === currentQuanData._id) return { ...data, answered: true }
                    return data
                })
                submitTrivia(token, "participants", currentQuanData.refToClientTriviaQuestions, { answers: dataToPost }).then(res => {
                    setProjectData((prevData) => { return { ...prevData, trivias : updatedTriviaData } })
                    toast.success(res.data);
                }).catch(err => {
                    console.log(err)
                    toast.error(err.response.data ? err.response.data : err.message)
                })
                break;
            case "questionnaires":
                let updatedQuestionnaireData = projectData.questionnnaires.map(data => {
                    if (data._id === currentQuanData._id) return { ...data, answered: true }
                    return data
                })
                submitQuestionnaire(token, "participants", currentQuanData.refToClientQuestionnaireQuestions, dataToPost).then(res => {
                    setProjectData((prevData) => { return { ...prevData, questionnnaires : updatedQuestionnaireData } })
                    toast.success(res.data);
                }).catch(err => {
                    console.log(err)
                    toast.error(err.response.data ? err.response.data : err.message)
                })
                break;
            default:
                console.log("invalid selection")
                break;
        }
    }

    return (
        <div className="research participant">
            <div className="research_wrapper">
                <div className="research_content">
                    <div className="projects_breadcrumb">
                        <BreadCrumb lists={["Research"]} />
                    </div>
                    <h1>{currentData.title}</h1>
                    <span className="research_big" style={{marginTop: "5px"}}>
                        Participate in the ongoing research
                    </span>
                    <div className="researches">
                        {
                            dataLoading ? <LoadingSpinner width={'6rem'} height={'6rem'} /> :
                        
                            <div className="researches_content">
                                <div className="research_field">
                                    <span className="researches_top">
                                        <span className="research_big">Research Goal</span>
                                        <span>
                                            <svg width="25" height="25" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M14.5 0C6.49263 0 0 6.49263 0 14.5C0 22.5074 6.49263 29 14.5 29C22.5074 29 29 22.5074 29 14.5C29 6.49263 22.5074 0 14.5 0ZM14.5 26.5402C7.85201 26.5402 2.45982 21.148 2.45982 14.5C2.45982 7.85201 7.85201 2.45982 14.5 2.45982C21.148 2.45982 26.5402 7.85201 26.5402 14.5C26.5402 21.148 21.148 26.5402 14.5 26.5402Z" fill="#b9b9b9"/>
                                            <path d="M20.1549 18.5976L15.5395 15.2606V7.25002C15.5395 7.10761 15.423 6.99109 15.2806 6.99109H13.7238C13.5814 6.99109 13.4648 7.10761 13.4648 7.25002V16.1636C13.4648 16.2478 13.5037 16.3255 13.5717 16.374L18.925 20.2774C19.0415 20.3615 19.2033 20.3356 19.2875 20.2223L20.2132 18.9601C20.2973 18.8403 20.2714 18.6785 20.1549 18.5976Z" fill="#b9b9b9"/>
                                            </svg>
                                            <span className="research_big">Time left : 2hrs</span>
                                        </span>
                                    </span>
                                    <div className="research_field_box">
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
                                <div className="research_field" style={{marginTop: "30px"}}>
                                    <div className="researches_participate_top">
                                        {routes.map((val, idx) => (
                                            <div className="RP_top_routes" key={idx}
                                            onClick={() => handleClicked(idx)}
                                            style={{
                                                background: idx==id ? "#DDE9F6" : "#F9F9F9", 
                                                color: idx==id ? "#0076F7" : "#7D8083"
                                            }}>
                                                {val}
                                            </div>
                                        ))}
                                    </div>
                                    {
                                        // showFinishIllustration ? <div className="research_tools_div">
                                        //     <div className="research_tool_img">
                                        //         <img src={check} />
                                        //         <span>{routes[id]} completed</span>
                                        //     </div>
                                        // </div> :
                                        id === 0 ? <ViewSurvey participantView={true} data={projectData.surveys} dataLoading={surveyDataLoading} handleSubmitBtnClick={(currentData, dataToPost) => handleSubmitBtnClick(currentData, dataToPost, "surveys")} /> :
                                        id === 1 ? <ViewPolls participantView={true} data={projectData.polls} dataLoading={pollDataLoading} handleSubmitBtnClick={(currentData, dataToPost) => handleSubmitBtnClick(currentData, dataToPost, "polls")} /> :
                                        id === 2 ? <ViewTrivias participantView={true} data={projectData.trivias} dataLoading={triviaDataLoading} handleSubmitBtnClick={(currentData, dataToPost) => handleSubmitBtnClick(currentData, dataToPost, "trivias")} /> :
                                        id === 3 ? <ViewQuestionnaires participantView={true} data={projectData.questionnnaires} dataLoading={questionnaireDataLoading} handleSubmitBtnClick={(currentData, dataToPost) => handleSubmitBtnClick(currentData, dataToPost, "questionnaires")} /> :
                                        <></>
                                    }
                                    
                                </div>
                            </div>
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ParticipateResearch;