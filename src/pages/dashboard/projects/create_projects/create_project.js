import React, { useState, useRef } from "react";
import "./create_project.css";
import Breadcrumb from "../../../../components/Breadcrumb/Breadcrumb";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import Button from "../../../../components/Button/Button";
import CreatePage1 from "./createPages/Page1";
import CreatePage2 from "./createPages/Page2";
import CreatePage3 from "./createPages/Page3";
import CreateForm from "./createPages/Page4";
import CreateInvite from "./createPages/Invite";
import CreateSuccess from "./createPages/Success";
import { LoadingSpinner } from "../../../../components/LoadingSpinner/Spinner";
import { createNewPoll, createNewProject, createNewTrivia } from "../../../../services/userService";
import { yaarnBoxMaxToken } from "../../../../context/UserContext";
import { toast } from "react-toastify";
import FormTemplate from "./createPages/formTemplate";
import { useProjectsContext } from "../../../../context/ProjectsContext";
import NewForm from "./createPages/newForm/newForm";


const CreateProject = ({ viewProgress }) => {
    
    const path = window.location.pathname;
    const navigate = useNavigate();
    const [ requestLoading, setLoading ] = useState(false);
    const { setProjects } = useProjectsContext();
    //createData is the entire data created
    //this is one you can send to backend after last route
    //last route being invite page
    const [createData, setCreateData] = useState({});
    const [nextRoute, setNextRoute] = useState("/dashboard/projects/create/3");
    const updateCreateData = (name, value) => {
        setCreateData({
            ...createData,
            [name]: value
        })
    }
    const updateNextRoute = (val) => {
        setNextRoute(val);
    }

    const getBackwardLink = () => {
        if(path.includes("2")) return "/dashboard/projects/create/";
        else if(path.includes("3")) return "/dashboard/projects/create/2";
        else if(path.includes("form")) {
            let paths = path.split("/");
            if(paths[paths.length-1]==="form") return "/dashboard/projects/create/2";
            else return "/dashboard/projects/create/3";
        }
        else if(path.includes("invite")) return "/dashboard/projects/create/form";
        else if(path.includes("success")) return "/dashboard/projects/create/invite";
        else return "/dashboard/projects/";
    }
    const handleBack = () => {
        const backPath = getBackwardLink();
        if (requestLoading) return;
        if (backPath === "/dashboard/projects/create/") {
            setCreateData({});
            navigate("/dashboard/projects")
        }
        navigate(backPath);
    }
    const handleButtonClick = () => {
        const forwardPath = nextRoute;
        
        setLoading(true);
        
        const token = localStorage.getItem(yaarnBoxMaxToken);
        if (!token) return setLoading(false);

        switch (forwardPath) {
            case "/dashboard/projects/create/2":
                if (!createData.researchType) {
                    toast.info("Please select a research type");
                    return setLoading(false);
                }
                if (createData.researchType === "qualitative") {
                    toast.info("Still currently in development");
                    return setLoading(false);
                }
                const newProject = {
                    title: createData.title,
                    researchType: createData.researchType,
                    goal: createData.goal,
                    startDate: createData.date && createData.date.start_date.split("-").reverse().join("-"),
                    endDate: createData.date && createData.date.end_date.split("-").reverse().join("-"),
                }

                createNewProject(newProject, token).then(res => {
                    updateCreateData("project_id", res.data._id);
                    toast.success("Project successfully created!");
                    setLoading(false);
                    setProjects(prevProjects => { return [ ...prevProjects, res.data ]});
                    
                    navigate(forwardPath);
                }).catch(err => {
                    toast.error(err.response.data);
                    setLoading(false);
                })

                return

            case "/dashboard/projects/create/3":
                toast.info("Still currently in development");
                setLoading(false);
                return

            case "/dashboard/projects/create/form":
                setLoading(false);

                if (!createData.sourceSelected) return toast.info("Please select a data source.");

                return navigate(forwardPath);
            
            case "/dashboard/projects/create/invite":
                if (!createData.projectType) {
                    setLoading(false);
                    toast.error("No research selected.");
                    return navigate(-1);
                }

                if (createData.projectType === "trivias" || createData.projectType === "polls") {
                    if (!createData.project_id) {
                        setLoading(false);
                        toast.info("No project selected.");
                        return navigate("/dashboard/projects/create");
                    }

                    const formData = createData.formData;
                    
                    if (!createData.formData) {
                        setLoading(false);
                        return toast.info("Please create a form before proceeding");
                    }

                    const headers = formData.map(elem => Array.from(elem.childNodes).filter(node => node.nodeName === "H1")).flat();
                    const paragraphs = formData.map(elem => Array.from(elem.childNodes).filter(node => node.nodeName === "P")).flat();
                    const options = formData.map(elem => Array.from(elem.childNodes).filter(node => node.nodeName === "DIV")).flat();
                    const radioOptions = options.map(option => Array.from(option.childNodes)).flat().map(childNode => Array.from(childNode.childNodes)).flat().filter(node => node.type === "radio");
                    const labelElems = formData.map(elem => Array.from(elem.childNodes).find(elem => elem.nodeName === "LABEL")).flat().map(elem => elem !== undefined ? elem : "");
                    
                    function getIndexes(arr, val) {
                        var indexes = [], i;
                        for(i = 0; i < arr.length; i++) {
                            if (arr[i] !== val)
                            indexes.push(i);
                        }
                        return indexes;
                    }

                    const foundIndexes = getIndexes(labelElems, "")
                    const formElemWithLabels = formData.filter((elem, index) => foundIndexes.includes(index));
                    
                    if(headers.length === 0) {
                        setLoading(false);
                        if (createData.projectType === "polls") return toast.info("Please add a title for your poll by adding a 'Heading' element.");
                        return toast.info("Please add a title for your trivia by adding a 'Heading' element")
                    }

                    if (headers.length > 1) {
                        setLoading(false);
                        if (createData.projectType === "polls") return toast.info("You can only have one 'Heading' element per poll.");
                        return toast.info("You can only have one 'Heading' element per trivia.");
                    }

                    if (createData.projectType === "polls") {

                        const newPoll = {
                            title: headers[0].innerText,
                            pollChoices: radioOptions.map(option => ({ pollOption: option.value })),
                        }
                        createNewPoll(newPoll, token, createData.project_id).then(res => {
                            console.log(res);
                            setLoading(false);
                            toast.success("Successfully created poll!");
                            navigate(forwardPath);
                        }).catch(err => {
                            toast.error(err.response.data);
                            setLoading(false);
                        })
                        return
                    }

                    const title = headers[0].innerText;
                    const questions = [];
                    const answers = [];

                    formElemWithLabels.forEach(elem => {
                        let elemNodes = Array.from(elem.childNodes);

                        let questionFormat = {};
                        questionFormat.options = [];
                        const question = elemNodes.filter(node => node.nodeName === "LABEL")[0].innerText;
                        questionFormat.text = question;

                        const options = elemNodes.filter(node => node.nodeName === "DIV").map(option => Array.from(option.childNodes)).flat().map(child => Array.from(child.childNodes)).flat().filter(elem => elem.type === "radio");
                        const questionOptions = options.map(option => option.value);
                        const questionAnswer = options.filter(option => option.checked).map(option => option.value);
                        
                        if (questionAnswer[0]) answers.push(questionAnswer[0]);
                        
                        questionOptions.forEach(option => questionFormat.options.push(option));
                        questions.push(questionFormat);
                    })

                    if (questions.length !== answers.length) {
                        setLoading(false);
                        return toast.info("Please select an answer for each question simply by selecting an option");
                    }
                    
                    const newTrivia = {
                        title: title,
                        questions: questions,
                        answers: answers,
                    }
                    console.log(newTrivia)

                    createNewTrivia(newTrivia, token, createData.project_id).then(res => {
                        console.log(res);
                        setLoading(false);
                        toast.success("Successfully created trivia!");
                        navigate(forwardPath);
                    }).catch(err => {
                        toast.error(err.response.data);
                        setLoading(false);
                    })
                }
                
                setLoading(false);
                return

            default:
                setLoading(false)
                navigate(forwardPath);
        }
    }
    
    return (
        <div className={viewProgress ? "create_projects" : "create_projects_full"}>
            <div className="create_projects_wrapper">
                <div className="create_projects_content">
                    <Breadcrumb clicked={"new"} />
                    <h1>Create a project</h1>
                    <span className="big">
                    Every research work is called a project, enter specific details to get started 
                    </span>
                    <div className="report_container">
                        <Routes>
                            <Route 
                                path="/" 
                                element={
                                    <CreatePage1 
                                    updateCreateData={updateCreateData}
                                    updateNextRoute={updateNextRoute} 
                                    />
                                } 
                            />
                            <Route 
                                path="/2" 
                                element={
                                    <CreatePage2 
                                    updateCreateData={updateCreateData} 
                                    updateNextRoute={updateNextRoute} 
                                    />
                                } 
                            />
                            <Route 
                                path="/3" 
                                element={
                                    <CreatePage3 
                                    updateCreateData={updateCreateData} 
                                    updateNextRoute={updateNextRoute} 
                                    />
                                } 
                            />
                            <Route 
                                path="/form" 
                                element={
                                    <NewForm 
                                    updateCreateData={updateCreateData}
                                    updateNextRoute={updateNextRoute}  
                                    createData={createData}
                                    />
                                } 
                            />
                            <Route 
                                path="/customer-survey-form" 
                                element={
                                    <FormTemplate 
                                    updateCreateData={updateCreateData}
                                    updateNextRoute={updateNextRoute} 
                                    type={"customer-survey-form"} 
                                    />
                                } 
                            />
                            <Route 
                                path="/yaarnbox-max-poll-form" 
                                element={
                                    <FormTemplate 
                                    updateCreateData={updateCreateData}
                                    updateNextRoute={updateNextRoute}  
                                    type={"yaarnbox-max-poll-form"}
                                    />
                                } 
                            />
                            <Route
                                path="/scratchTriviaForm"
                                element={<NewForm
                                    formType={"trivia"}
                                    updateCreateData={updateCreateData}
                                    updateNextRoute={updateNextRoute}
                                />} 
                            />
                            <Route
                                path="/scratchPollForm"
                                element={<NewForm 
                                    formType={"polls"}
                                    updateCreateData={updateCreateData}
                                    updateNextRoute={updateNextRoute}
                                />} 
                            />
                            <Route 
                                path="/yaarnbox-max-questionaire-form" 
                                element={
                                    <FormTemplate 
                                    updateCreateData={updateCreateData}
                                    updateNextRoute={updateNextRoute} 
                                    type={"yaarnbox-max-questionaire-form"} 
                                    />
                                } 
                            />
                            <Route 
                                path="/yaarnbox-max-trivia-form" 
                                element={
                                    <FormTemplate 
                                    updateCreateData={updateCreateData}
                                    updateNextRoute={updateNextRoute} 
                                    type={"yaarnbox-max-trivia-form"} 
                                    />
                                } 
                            />
                            <Route 
                                path="/invite" 
                                element={
                                    <CreateInvite 
                                    createData={createData} 
                                    />
                                } 
                            />
                            <Route 
                                path="/success" 
                                element={
                                    <CreateSuccess 
                                    updateCreateData={updateCreateData} 
                                    updateNextRoute={updateNextRoute} 
                                    />
                                } 
                            />
                        </Routes>
                    </div>
                    <div className="create_projects_base">
                        {!path.includes("invite") &&
                            (!path.includes("success") ?
                                <div className="create_projects_base_content">
                                    <div className="create_projects_back">
                                        <svg width="50" height="50" viewBox="0 0 66 66" fill="none" 
                                        xmlns="http://www.w3.org/2000/svg" 
                                        onClick={() => handleBack()}>
                                            <path d="M33 0.999997C50.6747 0.999996 65 15.3253 65 33C65 50.6747 50.6747 65 33 65C15.3253 65 1 50.6747 1 33C1 15.3253 15.3253 0.999999 33 0.999997Z" 
                                            stroke="#2C75D3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                            <path d="M18.7778 33L47.2223 33" stroke="#2C75D3" strokeWidth="2" strokeLinecap="round" 
                                            strokeLinejoin="round"/>
                                            <path d="M29.4445 44.1514L18.7778 33.4847L29.4445 22.8181" stroke="#2C75D3" 
                                            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                        </svg>
                                    </div>
                                    <div className="create_projects_base_button">
                                        <Button 
                                        text={requestLoading ? <LoadingSpinner /> : "Save & go next"} 
                                        handleButtonClick={handleButtonClick}
                                        disabled={requestLoading}
                                        />
                                    </div>
                                </div> :
                                <div className="create_projects_base_content">
                                    <div className="create_projects_base_button">
                                        <Button 
                                        text={requestLoading ? <LoadingSpinner /> : "Proceed to Overview"} 
                                        handleButtonClick={handleButtonClick}
                                        disabled={requestLoading}
                                        />
                                    </div>
                                </div>
                            )
                        }
                    </div>
                </div>
            </div>
            {/* // <div className="create_projects_PS">
            //     <ProgressSidebar />
            // </div> */}
        </div>
    )
}

export default CreateProject;