import { useContext } from "react";
import { useState } from "react";
import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { UserContext, yaarnBoxMaxToken } from "../../context/UserContext";
import Header from "../../layout/header/header";
import { getAllProjects, getQuanItemForExternalParticipantUser, submitQuanItemForExternalParticipantUser } from "../../services/userService";
import ExternalViewPolls from "./screens/poll_view/ExternalViewPolls";
import ExternalViewQuestionnaire from "./screens/questionnaire_view/ExternalViewQuestionnaires";
import ExternalViewSurvey from "./screens/survey_view/ExternalViewSurvey";
import ExternalViewTrivias from "./screens/trivia_view/ExternalViewTrivias";

const ExternalParticipantScreen = () => {
    const params = useParams();
    const navigate = useNavigate();
    const [ quanType, setQuanType ] = useState(null);
    const [ quanItemDataLoading, setQuanItemDataLoading ] = useState(true);
    const [ quanItemData, setQuanItemData ] = useState({});
    const { userTokenDetails } = useContext(UserContext)

    const validQuanOptions = ["survey", "trivia", "questionnaire", "poll"];

    useEffect(() => {

        const passedProjectId = params["projectId"];
        const passedQuanType = params["quanType"];
        const researchItemId = params["researchItemId"];
        const token = localStorage.getItem(yaarnBoxMaxToken);

        if (!passedProjectId || !passedQuanType || !researchItemId) return navigate("/");

        if (!validQuanOptions.includes(passedQuanType)) return navigate("/");
        
        if (userTokenDetails && token){
            if (userTokenDetails.accountType === "participant") {
                getAllProjects(token, "participants").then(res => {
                    const allParticipantProjects = res.data;
                    const foundProject = allParticipantProjects.find(project => project.project === passedProjectId);
                    
                    if (!foundProject) return navigate(`/user-dashboard/research/`);

                    return navigate(`/user-dashboard/research/quantitative/?id=${foundProject._id}&projectId=${passedProjectId}`);
                }).catch(err => {
                    console.log(err);
                    return navigate(`/user-dashboard/research/`);
                })
            }
        }

        setQuanType(passedQuanType);

        getQuanItemForExternalParticipantUser(passedProjectId, passedQuanType, researchItemId).then(res => {
            setQuanItemData(res.data)
            setQuanItemDataLoading(false);
        }).catch(err => {
            console.log(err);
            toast.error(err.response ? err.response.data: err.message);
            setQuanItemDataLoading(false);
            navigate("/");
        })
        
    }, [params])

    const handleSubmitQuanResearch = async (data, dataToPost, externalUserEmail) => {
        if(userTokenDetails && userTokenDetails.accountType === "client") return toast.info(`You can only submit this ${quanType} as a participant.`)

        dataToPost.email = externalUserEmail;
        
        if (quanType === "poll") dataToPost.pollId = data._id;

        try {
            const response = await (await submitQuanItemForExternalParticipantUser(quanType, data._id, dataToPost)).data;
            toast.success(response);
        } catch (error) {
            console.log(error);
            toast.error(error.response ? error.response.data: error.message);
        }
    }

    return <>
        <Header nonLoggedInUserView={true}></Header>
        {
            !quanType ? <></> :

            quanType === "survey" ? <>
                <ExternalViewSurvey dataLoading={quanItemDataLoading} data={quanItemData} handleSubmitBtnClick={handleSubmitQuanResearch} />
            </> : 
            
            quanType === "questionnaire" ? <>
                <ExternalViewQuestionnaire dataLoading={quanItemDataLoading} data={quanItemData} handleSubmitBtnClick={handleSubmitQuanResearch} />
            </> :
            
            quanType === "poll" ? <>
                <ExternalViewPolls dataLoading={quanItemDataLoading} data={quanItemData} handleSubmitBtnClick={handleSubmitQuanResearch} />
            </> :

            quanType === "trivia" ? <>
                <ExternalViewTrivias dataLoading={quanItemDataLoading} data={quanItemData} handleSubmitBtnClick={handleSubmitQuanResearch} />
            </> :

            <></>
        }

    </>
}

export default ExternalParticipantScreen;
