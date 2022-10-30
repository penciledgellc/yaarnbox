import React, { useState, useRef } from "react";
import "./create_project.css";
import "../projects.css";
import Breadcrumb from "../../../../../components/Breadcrumb/Breadcrumb";
import ProgressSidebar from "../../../../../layout/progress_sidebar/progress_sidebar";
import { Routes, Route, Link, useNavigate, useSearchParams } from "react-router-dom";
import Button from "../../../../../components/Button/Button";
import CreatePage1 from "./createPages/Page1";
import CreatePage2 from "./createPages/Page2";
import CreatePage3 from "./createPages/Page3";
import CreateForm from "./createPages/Page4";
import CreateInvite from "./createPages/Invite";
import CreateSuccess from "./createPages/Success";
import { LoadingSpinner } from "../../../../../components/LoadingSpinner/Spinner";
import { createNewPoll, createNewProject, createNewQuestionnaire, createNewSurvey, createNewTrivia }
 from "../../../../../services/userService";
import { yaarnBoxMaxToken } from "../../../../../context/UserContext";
import { toast } from "react-toastify";
import FormTemplate from "./createPages/formTemplate";
import { useProjectsContext } from "../../../../../context/ProjectsContext";
import NewForm from "./createPages/newForm/newForm";
import data from "../View/data";
import { useEffect } from "react";


const CreateProject = () => {
    
    const path = window.location.pathname;
    const navigate = useNavigate();
    const [ requestLoading, setLoading ] = useState(false);
    const { setProjects } = useProjectsContext();
    //createData is the entire data created
    //this is one you can send to backend after last route
    //last route being invite page
    const [createData, setCreateData] = useState({});
    const [nextRoute, setNextRoute] = useState("/client/dashboard/projects/create/3");
    const updateCreateData = (name, value) => {
        setCreateData({
            ...createData,
            [name]: value
        })
    }
    const [viewProgress, setViewProgress] = useState(true);
    const [ params, setParams ] = useSearchParams();
    const [ hideBottomNavBtns, setHideBottomNavBtns ] = useState(false);
    
    useEffect(() => {

        const projectId = params.get('projectId');
        const projectType = params.get('projectType');
        const researchType = params.get('researchType');

        if (projectId) setCreateData(prevData => { return { ...prevData, project_id: projectId }});
        if (researchType) setCreateData(prevData => { return { ...prevData, researchType: researchType }});
        
        if ((!projectId) || (!projectType)) return setHideBottomNavBtns(false);

        setHideBottomNavBtns(true);
        setViewProgress(false);
        setCreateData(prevData => { return {...prevData, project_id: projectId, projectType: projectType + "s" }});

    }, [params]);

    const toggleProgressView = () => {
        setViewProgress(!viewProgress);
    }
    const updateNextRoute = (val) => {
        setNextRoute(val);
    }

    const getBackwardLink = () => {
        if(path.includes("2")) return "/client/dashboard/projects/create/";
        else if(path.includes("3")) return "/client/dashboard/projects/create/2";
        else if(path.includes("form")) {
            let paths = path.split("/");
            if(paths[paths.length-1]==="form") return "/client/dashboard/projects/create/2";
            else return "/client/dashboard/projects/create/3";
        }
        else if(path.includes("invite")) return "/client/dashboard/projects/create/form";
        else if(path.includes("success")) return "/client/dashboard/projects/create/invite";
        else return "/client/dashboard/projects/";
    }
    const handleBack = () => {
        const backPath = getBackwardLink();
        if (requestLoading) return;
        if (backPath === "/client/dashboard/projects/create/") {
            setCreateData({});
            navigate("/client/dashboard/projects")
        }
        navigate(backPath);
    }
    const handleButtonClick = () => {
        let forwardPath  = nextRoute;

        if (hideBottomNavBtns) {
            forwardPath = "/client/dashboard/projects/create/invite";
        } else {
            forwardPath = nextRoute;
        }

        setLoading(true);
        
        const token = localStorage.getItem(yaarnBoxMaxToken);
        if (!token) return setLoading(false);

        switch (forwardPath) {
            case "/client/dashboard/projects/create/2":
                console.log(createData)
                if (!createData.researchType) {
                    toast.info("Please select a research type");
                    return setLoading(false);
                }

                if (!createData.date) {
                    toast.info("Please select a date for your project.");
                    return setLoading(false);
                }

                const newProject = {
                    title: createData.title,
                    researchType: createData.researchType,
                    goal: createData.goal,
                }

                if (createData.researchType === "qualitative") {    
                    
                    if (!createData.duration) {
                        toast.info("Please select a duration");
                        return setLoading(false);
                    }
                    
                    newProject.startDate = createData.date.split("-").reverse().join("-");;
                    newProject.duration = createData.duration.value;
                    
                    createNewProject(newProject, token).then(res => {
                        updateCreateData("project_id", res.data._id);
                        toast.success("Project successfully created!");
                        setLoading(false);
                        setProjects(prevProjects => { return [ res.data, ...prevProjects ]});
                        
                        navigate("/client/dashboard/projects/create/invite", {state:{projectId:res.data._id}});
                    }).catch(err => {
                        toast.error(err.response.data);
                        setLoading(false);
                    })
                    return
                }
                
                newProject.startDate = createData.date.start_date.split("-").reverse().join("-");
                newProject.endDate = createData.date.end_date.split("-").reverse().join("-");
                
                createNewProject(newProject, token).then(res => {
                    updateCreateData("project_id", res.data._id);
                    localStorage.setItem("project_id", res.data._id)
                    toast.success("Project successfully created!");
                    setLoading(false);
                    setProjects(prevProjects => { return [ res.data, ...prevProjects ]});
                    
                    navigate(forwardPath);
                }).catch(err => {
                    toast.error(err.response.data);
                    setLoading(false);
                })

                return

            case "/client/dashboard/projects/create/3":
                // toast.info("Still currently in development");
                setLoading(false);
                return

            case "/client/dashboard/projects/create/form":
                setLoading(false);

                if (!createData.sourceSelected) return toast.info("Please select a data source.");

                return navigate(forwardPath);
            
            case "/client/dashboard/projects/create/invite":
                if (!createData.projectType) {
                    const savedProjectType = localStorage.getItem("projectType");
                    if (!savedProjectType){
                        setLoading(false);
                        toast.error("No research selected.");
                        return navigate(-1);
                    }
                    updateCreateData("projectType", savedProjectType);
                }

                if (!createData.project_id) {
                    const savedProjectId = localStorage.getItem("project_id");
                    if (!savedProjectId){
                        setLoading(false);
                        toast.info("No project selected.");
                        return navigate("/client/dashboard/projects/create");
                    }
                    updateCreateData("project_id", savedProjectId);
                }

                const formData = createData.formData;
                const headers = formData.map(elem => Array.from(elem.childNodes).filter(node => node.nodeName === "H1")).flat();
                const options = formData.map(elem => Array.from(elem.childNodes).filter(node => node.nodeName === "DIV")).flat();
                const radioOptions = options.map(option => Array.from(option.childNodes)).flat().map(childNode => Array.from(childNode.childNodes)).flat().filter(node => node.type === "radio");
                const labelElems = formData.map(elem => Array.from(elem.childNodes).find(elem => elem.nodeName === "LABEL")).flat().map(elem => elem !== undefined ? elem : "");
                const textElems = formData.filter(elem => elem.classList[1] === "text");
                const textAreaElems = formData.filter(elem => elem.classList[1] === "textarea");
                const ratingElems = formData.filter(elem => elem.classList[1] === "range");
                const checkboxElems = formData.filter(elem => elem.classList[1] === "checkbox");
                const newRadioElems = formData.filter(elem => elem.classList[1] === "radio");
                const fileUploadElems = formData.filter(elem => elem.classList[1] === "file");
                const numberElems = formData.filter(elem => elem.classList[1] === "number");
                const singleGridElems = formData.filter(elem => elem.classList[1] === "single_grid");
                const multiGridElems = formData.filter(elem => elem.classList[1] === "multi_grid");
                // console.log(numberElems)
                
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
                
                if (headers.length === 0) {
                    setLoading(false);
                    if (createData.projectType === "polls") return toast.info("Please add a title for your poll by adding a 'Heading' element.");
                    if (createData.projectType === "surveys") return toast.info("Please add a title for your survey by adding a 'Heading' element.");
                    if (createData.projectType === "questionnaire") return toast.info("Please add a title for your questionnaire by adding a 'Heading' element.");
                    
                    return toast.info("Please add a title for your trivia by adding a 'Heading' element")
                }

                if (headers.length > 1) {
                    setLoading(false);
                    if (createData.projectType === "polls") return toast.info("You can only have one 'Heading' element per poll.");
                    if (createData.projectType === "surveys") return toast.info("You can only have one 'Heading' element per survey.");
                    if (createData.projectType === "questionnaire") return toast.info("You can only have one 'Heading' element per questionnaire.");
                    
                    return toast.info("You can only have one 'Heading' element per trivia.");
                }
                
                if (!createData.formData) {
                    setLoading(false);
                    return toast.info("Please create a form before proceeding");
                }

                if (createData.projectType === "surveys" || createData.projectType === "questionnaire") {
                    const allQuestions = [];
                    let questionFormat = {};

                    const checkForChildElem = (parentField, whenToShowChildValue) => {
                        let childQuestionFormat = {};

                        const isChildQuestionTextArea = textAreaElems.map(elem => Array.from(elem.childNodes)).flat().filter(elem => elem.nodeName === "TEXTAREA" && elem.dataset.parentField === parentField && elem);
                        const isChildQuestionText = textElems.map(elem => Array.from(elem.childNodes)).flat().filter(elem => elem.type === "text" && elem.dataset.parentField === parentField && elem);
                        const isChildQuestionRating = ratingElems.map(elem => Array.from(elem.childNodes)).flat().filter(elem => elem.type === "range" && elem.dataset.parentField === parentField && elem);
                        const isChildQuestionRadio = newRadioElems.map(elem => Array.from(elem.childNodes)).flat().filter(elem => elem.type === "hidden" && elem.dataset.parentField === parentField && elem);
                        const isChildQuestionCheckbox = checkboxElems.map(elem => Array.from(elem.childNodes)).flat().filter(elem => elem.type === "hidden" && elem.dataset.parentField === parentField && elem);
                        const isChildQuestionSingleGrid = singleGridElems.map(elem => Array.from(elem.childNodes)).flat().filter(elem => elem.type === "hidden" && elem.dataset.parentField === parentField && elem);
                        const isChildQuestionMultiGrid = multiGridElems.map(elem => Array.from(elem.childNodes)).flat().filter(elem => elem.type === "hidden" && elem.dataset.parentField === parentField && elem);
                        const childQuestionFormats = [];

                        if (isChildQuestionText.length !== 0) {
                            isChildQuestionText.forEach((childQuestion, index) => {
                                const question = Array.from(isChildQuestionText[index].parentElement.childNodes)[0].innerText;
                                childQuestionFormat.text = question;
                                childQuestionFormat.type = "singleOpen";
                                if (whenToShowChildValue === "answered") childQuestionFormat.whenToShow = true;
                                if (whenToShowChildValue === "not answered") childQuestionFormat.whenToShow = false;

                                childQuestionFormats.push(childQuestionFormat);
                                childQuestionFormat = {};
                            })
                        }
                        if (isChildQuestionTextArea.length !== 0) {
                            isChildQuestionTextArea.forEach((childQuestion, index) => {
                                const question = Array.from(isChildQuestionTextArea[0].parentElement.childNodes)[0].innerText;
                                childQuestionFormat.text = question;
                                childQuestionFormat.type = "multipleOpen";
                                if (whenToShowChildValue === "answered") childQuestionFormat.whenToShow = true;
                                if (whenToShowChildValue === "not answered") childQuestionFormat.whenToShow = false;
                                
                                childQuestionFormats.push(childQuestionFormat);
                                childQuestionFormat = {};
                            })
                        }
                        if (isChildQuestionRating.length !== 0) {
                            isChildQuestionRating.forEach((childQuestion, index) => {
                                const question = Array.from(isChildQuestionRating[index].parentElement.childNodes)[0].innerText;
                                childQuestionFormat.text = question;
                                childQuestionFormat.type = "rating";
                                if (whenToShowChildValue === "answered") childQuestionFormat.whenToShow = true;
                                if (whenToShowChildValue === "not answered") childQuestionFormat.whenToShow = false;

                                childQuestionFormats.push(childQuestionFormat);
                                childQuestionFormat = {};
                            })
                        }
                        if (isChildQuestionRadio.length !== 0) {
                            isChildQuestionRadio.forEach((childQuestion, index) => {
                                const radioItems = Array.from(isChildQuestionRadio[index].parentElement.childNodes);
                                const question = radioItems[1].innerText;
                                const options = Array.from(radioItems[2].childNodes).map(item => Array.from(item.childNodes)).flat().filter(item => item.type === "radio").map(item => item.value);
                                
                                if (radioItems[0].dataset.showParentOptions === "true") childQuestionFormat.showParentOptions = true;
                                if (radioItems[0].dataset.showParentOptions === "false") childQuestionFormat.showParentOptions = false;

                                childQuestionFormat.text = question;
                                childQuestionFormat.type = "singleChoice";
                                childQuestionFormat.options = options;
                                if (whenToShowChildValue === "answered") childQuestionFormat.whenToShow = true;
                                if (whenToShowChildValue === "not answered") childQuestionFormat.whenToShow = false;
                                
                                childQuestionFormats.push(childQuestionFormat);
                                childQuestionFormat = {};
                            })
                        }
                        if (isChildQuestionCheckbox.length !== 0) {
                            isChildQuestionCheckbox.forEach((childQuestion, index) => {
                                const checkboxItems = Array.from(isChildQuestionCheckbox[index].parentElement.childNodes);
                                const question = checkboxItems[1].innerText;
                                const options = Array.from(checkboxItems[2].childNodes).map(item => Array.from(item.childNodes)).flat().filter(item => item.type === "checkbox").map(item => item.value);
                                childQuestionFormat.text = question;
                                childQuestionFormat.type = "multipleChoice";
                                childQuestionFormat.options = options;
                                if (whenToShowChildValue === "answered") childQuestionFormat.whenToShow = true;
                                if (whenToShowChildValue === "not answered") childQuestionFormat.whenToShow = false;
                                
                                childQuestionFormats.push(childQuestionFormat);
                                childQuestionFormat = {};
                            })
                        }
                        if (isChildQuestionSingleGrid.length !== 0) {
                            isChildQuestionSingleGrid.forEach((childQuestion, index) => {
                                const gridItems = Array.from(isChildQuestionSingleGrid[index].parentElement.childNodes);
                                const question = gridItems[1].innerText;
                                const tableHeadings = Array.from(gridItems[3].childNodes).map(item => Array.from(item.childNodes)).flat().filter(elem => elem.nodeName === "THEAD").map(item => Array.from(item.childNodes)).flat().map(item => Array.from(item.cells)).flat().filter(headElem => headElem.scope === "col").map(elem => elem.textContent);
                                const tableRows = Array.from(gridItems[3].childNodes).map(item => Array.from(item.childNodes)).flat().filter(elem => elem.nodeName === "TBODY").map(item => Array.from(item.childNodes)).flat().map(item => item.textContent);
                                childQuestionFormat.text = question;
                                childQuestionFormat.type = "singleGrid";
                                childQuestionFormat.columns = tableHeadings;
                                childQuestionFormat.rows = tableRows;
                                if (whenToShowChildValue === "answered") childQuestionFormat.whenToShow = true;
                                if (whenToShowChildValue === "not answered") childQuestionFormat.whenToShow = false;
                                
                                childQuestionFormats.push(childQuestionFormat);
                                childQuestionFormat = {};
                            })
                        }
                        if (isChildQuestionMultiGrid.length !== 0) {
                            isChildQuestionMultiGrid.forEach((childQuestion, index) => {
                                const gridItems = Array.from(isChildQuestionMultiGrid[index].parentElement.childNodes);
                                const question = gridItems[1].innerText;
                                const tableHeadings = Array.from(gridItems[3].childNodes).map(item => Array.from(item.childNodes)).flat().filter(elem => elem.nodeName === "THEAD").map(item => Array.from(item.childNodes)).flat().map(item => Array.from(item.cells)).flat().filter(headElem => headElem.scope === "col").map(elem => elem.textContent);
                                const tableRows = Array.from(gridItems[3].childNodes).map(item => Array.from(item.childNodes)).flat().filter(elem => elem.nodeName === "TBODY").map(item => Array.from(item.childNodes)).flat().map(item => item.textContent);
                                childQuestionFormat.text = question;
                                childQuestionFormat.type = "multiGrid";
                                childQuestionFormat.columns = tableHeadings;
                                childQuestionFormat.rows = tableRows;
                                if (whenToShowChildValue === "answered") childQuestionFormat.whenToShow = true;
                                if (whenToShowChildValue === "not answered") childQuestionFormat.whenToShow = false;
                                
                                childQuestionFormats.push(childQuestionFormat);
                                childQuestionFormat = {};
                            })
                        }
                        return childQuestionFormats;
                    }

                    textAreaElems.forEach(elem => {
                        let elemNodes = Array.from(elem.childNodes);

                        const question = elemNodes.filter(node => node.nodeName === "LABEL")[0].innerText;
                        const textarea = elemNodes.filter(node => node.nodeName === "TEXTAREA")[0]
                        const hasChildQuestion = textarea.dataset.hasChild;
                        const isChildQuestion = textarea.dataset.isChild;
                        const field = textarea.dataset.field;
                        const showChildValue = textarea.dataset.showChildValue;
                        if (isChildQuestion === "true") return;

                        questionFormat.text = question;
                        questionFormat.type = "multipleOpen";

                        if (hasChildQuestion === "true") {
                            questionFormat.hasChildQuestion = true;
                            const foundChildQuestions = checkForChildElem(field, showChildValue);
                            questionFormat.childQuestions = foundChildQuestions;
                        };
                        
                        allQuestions.push(questionFormat);
                        questionFormat = {};
                    });

                    textElems.forEach(elem => {
                        let elemNodes = Array.from(elem.childNodes);
                        const question = elemNodes.filter(node => node.nodeName === "LABEL")[0].innerText;
                        const textInput = elemNodes.filter(node => node.type === "text")[0];
                        const hasChildQuestion = textInput.dataset.hasChild;
                        const isChildQuestion = textInput.dataset.isChild;
                        const field = textInput.dataset.field;
                        const showChildValue = textInput.dataset.showChildValue;

                        if (isChildQuestion === "true") return;

                        questionFormat.text = question;
                        questionFormat.type = "singleOpen";

                        if (hasChildQuestion === "true") {
                            questionFormat.hasChildQuestion = true;
                            const foundChildQuestions = checkForChildElem(field, showChildValue);
                            questionFormat.childQuestions = foundChildQuestions;
                        };
                        
                        allQuestions.push(questionFormat);
                        questionFormat = {};
                    });

                    ratingElems.forEach(elem => {
                        let elemNodes = Array.from(elem.childNodes);
                        const question = elemNodes.filter(node => node.nodeName === "LABEL")[0].innerText;
                        const ratingInput = elemNodes.filter(node => node.type === "range")[0];
                        const hasChildQuestion = ratingInput.dataset.hasChild;
                        const isChildQuestion = ratingInput.dataset.isChild;
                        const field = ratingInput.dataset.field;
                        const showChildValue = ratingInput.dataset.showChildValue;

                        if (isChildQuestion === "true") return;

                        questionFormat.text = question;
                        questionFormat.type = "rating";

                        if (hasChildQuestion === "true") {
                            questionFormat.hasChildQuestion = true;
                            const foundChildQuestions = checkForChildElem(field, showChildValue);
                            questionFormat.childQuestions = foundChildQuestions;
                        };
                        
                        allQuestions.push(questionFormat);
                        questionFormat = {};
                    });

                    newRadioElems.forEach(elem => {
                        let elemNodes = Array.from(elem.childNodes);
                        const question = elemNodes.filter(node => node.nodeName === "LABEL")[0].innerText;
                        const hiddenInput = elemNodes.filter(node => node.type === "hidden")[0];
                        const hasChildQuestion = hiddenInput.dataset.hasChild;
                        const isChildQuestion = hiddenInput.dataset.isChild;
                        const field = hiddenInput.dataset.field;
                        const showChildValue = hiddenInput.dataset.showChildValue;
                        const options = elemNodes.filter(node => node.tagName === "DIV").map(item => Array.from(item.childNodes)).flat().map(item => Array.from(item.childNodes)).flat().filter(item => item.type === "radio").map(item => item.value);
                        
                        if (isChildQuestion === "true") return;

                        questionFormat.text = question;
                        questionFormat.type = "singleChoice";
                        questionFormat.options = options;

                        if (hasChildQuestion === "true") {
                            questionFormat.hasChildQuestion = true;
                            const foundChildQuestions = checkForChildElem(field, showChildValue);
                            questionFormat.childQuestions = foundChildQuestions;
                        };
                        
                        allQuestions.push(questionFormat);
                        questionFormat = {};
                    })

                    checkboxElems.forEach(elem => {
                        let elemNodes = Array.from(elem.childNodes);
                        const question = elemNodes.filter(node => node.nodeName === "LABEL")[0].innerText;
                        const hiddenInput = elemNodes.filter(node => node.type === "hidden")[0];
                        const hasChildQuestion = hiddenInput.dataset.hasChild;
                        const isChildQuestion = hiddenInput.dataset.isChild;
                        const field = hiddenInput.dataset.field;
                        const showChildValue = hiddenInput.dataset.showChildValue;
                        const options = elemNodes.filter(node => node.tagName === "DIV").map(item => Array.from(item.childNodes)).flat().map(item => Array.from(item.childNodes)).flat().filter(item => item.type === "checkbox").map(item => item.value);
                        
                        if (isChildQuestion === "true") return;

                        questionFormat.text = question;
                        questionFormat.type = "multipleChoice";
                        questionFormat.options = options;

                        if (hasChildQuestion === "true") {
                            questionFormat.hasChildQuestion = true;
                            const foundChildQuestions = checkForChildElem(field, showChildValue);
                            questionFormat.childQuestions = foundChildQuestions;
                        };
                        
                        allQuestions.push(questionFormat);
                        questionFormat = {};
                    });

                    fileUploadElems.forEach(elem => {
                        let elemNodes = Array.from(elem.childNodes);
                        const question = elemNodes.filter(node => node.nodeName === "P")[0].innerText;
                        const fileInput = elemNodes.filter(node => node.type === "file")[0];
                        
                        if (fileInput.accept !== "") {
                            if (fileInput.accept.includes("image")) questionFormat.uploadType = "image";
                            if (fileInput.accept.includes("audio")) questionFormat.uploadType = "audio";
                            if (fileInput.accept.includes("video")) questionFormat.uploadType = "video";
                        }
                        
                        questionFormat.text = question;
                        questionFormat.type = "upload";
                        
                        allQuestions.push(questionFormat);
                        questionFormat = {};
                    });

                    numberElems.forEach(elem => {
                        let elemNodes = Array.from(elem.childNodes);
                        const question = elemNodes.filter(node => node.nodeName === "LABEL")[0].innerText;
                        const numberInput = elemNodes.filter(node => node.type === "number")[0];
                        const hasChildQuestion = numberInput.dataset.hasChild;
                        const isChildQuestion = numberInput.dataset.isChild;
                        const field = numberInput.dataset.field;
                        const showChildValue = numberInput.dataset.showChildValue;

                        if (isChildQuestion === "true") return;

                        questionFormat.text = question;
                        questionFormat.type = "number";

                        if (hasChildQuestion === "true") {
                            questionFormat.hasChildQuestion = true;
                            const foundChildQuestions = checkForChildElem(field, showChildValue);
                            questionFormat.childQuestions = foundChildQuestions;
                        };
                        
                        allQuestions.push(questionFormat);
                        questionFormat = {};
                    });

                    singleGridElems.forEach(elem => {
                        let elemNodes = Array.from(elem.childNodes);
                        const question = elemNodes.filter(node => node.nodeName === "LABEL")[0].innerText;
                        const hiddenInput = elemNodes.filter(node => node.type === "hidden")[0];
                        const hasChildQuestion = hiddenInput.dataset.hasChild;
                        const isChildQuestion = hiddenInput.dataset.isChild;
                        const field = hiddenInput.dataset.field;
                        const showChildValue = hiddenInput.dataset.showChildValue;
                        const tableHtml = elemNodes.filter(node => node.nodeName === "DIV").map(item => Array.from(item.childNodes)).flat().map(item => Array.from(item.childNodes)).flat();
                        const tableHeadings = tableHtml.filter(elem => elem.nodeName === "THEAD").map(item => Array.from(item.childNodes)).flat().map(item => Array.from(item.cells)).flat().filter(headElem => headElem.scope === "col").map(elem => elem.textContent);
                        const tableRows = tableHtml.filter(elem => elem.nodeName === "TBODY").map(item => Array.from(item.childNodes)).flat().map(item => item.textContent);
                        
                        if (isChildQuestion === "true") return;

                        questionFormat.text = question;
                        questionFormat.type = "singleGrid";
                        questionFormat.columns = tableHeadings;
                        questionFormat.rows = tableRows;
                        
                        if (hasChildQuestion === "true") {
                            questionFormat.hasChildQuestion = true;
                            const foundChildQuestions = checkForChildElem(field, showChildValue);
                            questionFormat.childQuestions = foundChildQuestions;
                        };
                        
                        allQuestions.push(questionFormat);
                        questionFormat = {};
                    })
                    
                    multiGridElems.forEach(elem => {
                        let elemNodes = Array.from(elem.childNodes);
                        const question = elemNodes.filter(node => node.nodeName === "LABEL")[0].innerText;
                        const hiddenInput = elemNodes.filter(node => node.type === "hidden")[0];
                        const hasChildQuestion = hiddenInput.dataset.hasChild;
                        const isChildQuestion = hiddenInput.dataset.isChild;
                        const field = hiddenInput.dataset.field;
                        const showChildValue = hiddenInput.dataset.showChildValue;
                        const tableHtml = elemNodes.filter(node => node.nodeName === "DIV").map(item => Array.from(item.childNodes)).flat().map(item => Array.from(item.childNodes)).flat();
                        const tableHeadings = tableHtml.filter(elem => elem.nodeName === "THEAD").map(item => Array.from(item.childNodes)).flat().map(item => Array.from(item.cells)).flat().filter(headElem => headElem.scope === "col").map(elem => elem.textContent);
                        const tableRows = tableHtml.filter(elem => elem.nodeName === "TBODY").map(item => Array.from(item.childNodes)).flat().map(item => item.textContent);
                        
                        if (isChildQuestion === "true") return;

                        questionFormat.text = question;
                        questionFormat.type = "multiGrid";
                        questionFormat.columns = tableHeadings;
                        questionFormat.rows = tableRows;
                        
                        if (hasChildQuestion === "true") {
                            questionFormat.hasChildQuestion = true;
                            const foundChildQuestions = checkForChildElem(field, showChildValue);
                            questionFormat.childQuestions = foundChildQuestions;
                        };
                        
                        allQuestions.push(questionFormat);
                        questionFormat = {};
                    })

                    const data = {
                        title: headers[0].innerText,
                        questions: allQuestions,
                        ownerType: "client"
                    }

                    console.log(data)

                    if (createData.projectType === "surveys") {
                        createNewSurvey(data, token, createData.project_id).then(res => {
                            console.log(res.data);
                            updateCreateData("newQuanItemId", res.data._id);
                            setLoading(false);
                            toast.success("Successfully created survey!");
                            navigate(forwardPath);
                        }).catch(err => {
                            toast.error(err.response.data ? err.response.data : err.message);
                            setLoading(false);
                        })
                        return
                    }

                    // questionnaires
                    createNewQuestionnaire(data, token, createData.project_id).then(res => {
                        console.log(res.data);
                        updateCreateData("newQuanItemId", res.data._id);
                        setLoading(false);
                        toast.success("Successfully created questionnaire!");
                        navigate(forwardPath);
                    }).catch(err => {
                        toast.error(err.response.data ? err.response.data : err.message);
                        setLoading(false);
                    })
                    return
                }

                if (createData.projectType === "trivias" || createData.projectType === "polls") {

                    if (createData.projectType === "polls") {

                        const newPoll = {
                            title: headers[0].innerText,
                            pollChoices: radioOptions.map(option => ({ pollOption: option.value })),
                            ownerType: "client"
                        }
                        createNewPoll(newPoll, token, createData.project_id).then(res => {
                            console.log(res);
                            updateCreateData("newQuanItemId", res.data._id);
                            setLoading(false);
                            toast.success("Successfully created poll!");
                            navigate(forwardPath);
                        }).catch(err => {
                            toast.error(err.response.data ? err.response.data : err.message);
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
                        ownerType: "client"
                    }
                    console.log(newTrivia)

                    createNewTrivia(newTrivia, token, createData.project_id).then(res => {
                        console.log(res);
                        updateCreateData("newQuanItemId", res.data._id);
                        setLoading(false);
                        toast.success("Successfully created trivia!");
                        navigate(forwardPath);
                    }).catch(err => {
                        toast.error(err.response.data ? err.response.data : err.message);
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
        <div className={`create_projects ${viewProgress?"":"block"}`}>
            <div className={`create_projects_wrapper${viewProgress?"":"_full"}`}>
                <div className="create_projects_content">
                    <Breadcrumb clicked={"new"} />
                    <h1>
                        {
                            hideBottomNavBtns ? `Create a ${params.get('projectType')}` :
                            createData ? createData.projectType === "polls" ? 'Create a poll': 
                            createData.projectType === "trivias" ? 'Create a trivia':
                            createData.projectType === "questionnaires" ? 'Create a questionnaire':
                            createData.projectType === "surveys" ? 'Create a survey':
                            'Create a project' : 'Create a project'
                        }
                    </h1>
                    <span className="big">
                        {
                            hideBottomNavBtns ? `Every great research starts with a ${params.get('projectType')}, drag and drop toolbar items to get started` :
                            createData ? createData.projectType === "polls" ? 'Every great research starts with a polls, drag and drop toolbar items to get started': 
                            createData.projectType === "trivias" ? 'Every great research starts with a trivias, drag and drop toolbar items to get started':
                            createData.projectType === "questionnaires" ? 'Every great research starts with a questionnaires, drag and drop toolbar items to get started':
                            createData.projectType === "surveys" ? 'Every great research starts with a survey, drag and drop toolbar items to get started':
                            'Every research work is called a project, enter specific details to get started' : 'Every research work is called a project, enter specific details to get started'
                        }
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
                            {/* <Route 
                                path="/invite/:projectId" 
                                element={
                                    <CreateInvite 
                                    createData={createData} 
                                    />
                                } 
                            /> */}

                            <Route
                                 path="/invite" 
                                element={
                                    <CreateInvite 
                                    createData={createData} 
                                    setCreateData={setCreateData}
                                    />
                                } 
                            />

                            <Route 
                                path="/success" 
                                element={
                                    <CreateSuccess 
                                    createData={createData}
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
                                hideBottomNavBtns ? <div className="create_projects_base_content">
                                    <div className="create_projects_base_button">
                                        <Button 
                                        text={requestLoading ? <LoadingSpinner /> : "Save"} 
                                        handleButtonClick={handleButtonClick}
                                        disabled={requestLoading}
                                        />
                                    </div>
                                </div> :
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
            <div 
            className={viewProgress ? "PSD_toggler_full" : "PSD_toggler"}
            onClick={() => setViewProgress(!viewProgress)}>
                <svg width="25" height="20" viewBox="0 0 25 20" fill="none" 
                xmlns="http://www.w3.org/2000/svg">
                    <rect width="20" height="2" fill="white"/>
                    <rect y="8" width="20" height="2" fill="white"/>
                    <rect y="16" width="20" height="2" fill="white"/>
                </svg>
            </div>
            {viewProgress &&
                <ProgressSidebar viewProgress={viewProgress} />
            }
        </div>
    )
}

export default CreateProject;