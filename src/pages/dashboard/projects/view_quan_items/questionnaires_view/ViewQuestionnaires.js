import "../style.css";
import React from "react";
import manAndWomanSvg from "../../../../../assets/man_and_woman_.svg";
import { LoadingSpinner } from "../../../../../components/LoadingSpinner/Spinner";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useEffect } from "react";
import check from "../../../../../assets/Checkmark.png";
import { toast } from "react-toastify";
import { convertFileObjectToImageStr } from "../../../../../utils/imageHelper";
import $ from "jquery";
import { AiOutlineClose } from "react-icons/ai";

let previousTextPipingValues = [];
const randomShuffleNumber = Math.abs(Math.random() - 0.5);

const ViewQuestionnaires = ({ data, participantView, dataLoading, projectId, handleSubmitBtnClick }) => {

    const [ questions, setQuestions ] = useState([]);
    const [ answers, setAnswers ] = useState([]);
    const [ closeFormOptionRef, setCloseFormOptionRef ] = useState(null);
    const [ closeFormTriggered, setCloseFormTriggered ] = useState(false);
    const [ showCloseFormModal, setShowCloseFormModal ] = useState(false);
    const [ surveyToClose, setSurveyToClose ] = useState(null);
    const [ indexOfSurveyToClose, setIndexOfSurveyToClose ] = useState(-1);
    const [ allSurveysData, setAllSurveysData ] = useState([]);

    const handleChange = (e, itemIndexToUpdate, questionIndexToUpdate, value, currentItem) => {

        const currentSurveyAnswers = answers.slice();
        if (e.target.type === "checkbox") {
            let selectedAnswers;
            if (e.target.name.includes("multiGrid")) {
                selectedAnswers = Array.from(document.querySelectorAll(`input[name=${e.target.name}]:checked`)).map(checkbox => checkbox.value);
            } else {
                selectedAnswers = Array.from(document.querySelectorAll(`input[name=${e.target.name}]:checked`)).map(checkbox => checkbox.nextSibling && checkbox.nextSibling.data);
            }
            if (e.target.name.includes("singleGrid") || e.target.name.includes("multiGrid")) {
                const currentAnswer = currentSurveyAnswers[itemIndexToUpdate][questionIndexToUpdate];
                if (e.target.type === "checkbox") return currentSurveyAnswers[itemIndexToUpdate][questionIndexToUpdate] = selectedAnswers.join(", ")
                if (currentAnswer.length < 1) return currentSurveyAnswers[itemIndexToUpdate][questionIndexToUpdate] = selectedAnswers.join(", ");
                return currentSurveyAnswers[itemIndexToUpdate][questionIndexToUpdate] = currentAnswer.concat(`, ${selectedAnswers.join(", ")}`);
            }
            currentSurveyAnswers[itemIndexToUpdate][questionIndexToUpdate] = selectedAnswers.join(", ");
        } else{
            if (e.target.name.includes("singleGrid") || e.target.name.includes("multiGrid")) {
                const currentAnswer = currentSurveyAnswers[itemIndexToUpdate][questionIndexToUpdate];
                if (currentAnswer.length < 1) return currentSurveyAnswers[itemIndexToUpdate][questionIndexToUpdate] = value;
                return currentSurveyAnswers[itemIndexToUpdate][questionIndexToUpdate] = currentAnswer.concat(`, ${value}`);   
            }
            currentSurveyAnswers[itemIndexToUpdate][questionIndexToUpdate] = value;
        }

        setAnswers(currentSurveyAnswers);

        if (e.target.type === "range") e.target.style.setProperty(`--value`, `${e.target.valueAsNumber}`);

        if (e.target.type === "file") {
            if (e.target.files && e.target.files[0]){
                // if the file is more than 10mb
                if (e.target.files[0].size > 10485760) return toast.info("Please upload a file less than 10mb");

                let fileType = null;
                if (e.target.accept === "image/png, image/jpeg, image/jpg") fileType = "imageData";
                if (e.target.accept === ".mp4,video/*") fileType = "videoData";
                if (e.target.accept === ".mp3,audio/*") fileType = "audioData";

                if (fileType) {
                    let newAnswerObj = {
                        fileType: fileType,
                        file: e.target.files[0]
                    }
                    currentSurveyAnswers[itemIndexToUpdate][questionIndexToUpdate] = newAnswerObj;
                    setAnswers(currentSurveyAnswers);
                }

                if (!["image/png", "image/jpeg", "image/jpg"].includes(e.target.files[0].type)) return;
                
                convertFileObjectToImageStr(e.target.files[0]).then(res => {
                    const imgPreviewContainer = e.target.nextSibling;
                    imgPreviewContainer.style.display = "block";
                    imgPreviewContainer.lastChild.src = res;
                }).catch(err => {
                    console.log(err);
                })
            }
        }

        if (e.target.dataset.isParent !== "true") return
        if (e.target.dataset.showChildIfAnswered !== "true") return
        if (e.target.dataset.childIds === "null") return

        e.target.dataset.childIds.split(",").forEach((childId, currentChildIndex) => {
            const childQuestionElem = Array.from(document.getElementsByClassName(`child__Question ${childId}`))[0];
            if (childQuestionElem === undefined) return
            
            console.log("parent ->", e.target)
            console.log(`child number: ${currentChildIndex + 1} ->`, childQuestionElem)

            const insertChildAfterElem = () => {
                const allElementsWithPiping = Array.from($(document).find(`.child__Question.${childId}[data-has-text-piping=true]`));
                
                allElementsWithPiping.forEach(elem => {
                    const jqueryQuestionTextObj = $(elem).find(".mini__Title__Item")
                    const questionTextElem = Array.from(jqueryQuestionTextObj)[0]
                    const originalTextContent = jqueryQuestionTextObj.text();
                    
                    let modifiedTextContent = "";
                    const startIndexOfTextToReplace = originalTextContent.indexOf("$");
                    const endIndexOfTextToReplace = originalTextContent.indexOf("}");
                    
                    if (startIndexOfTextToReplace !== -1 && endIndexOfTextToReplace !== -1) {
                        if (e.target.type !== "checkbox") {
                            modifiedTextContent = originalTextContent.slice(0, startIndexOfTextToReplace) + value + originalTextContent.slice(endIndexOfTextToReplace + 1);
                        } else {
                            const checkBoxesContent = Array.from(document.querySelectorAll(`input[name=${e.target.name}]:checked`)).map(checkbox => checkbox.nextSibling && checkbox.nextSibling.data).join(",")
                            modifiedTextContent = originalTextContent.slice(0, startIndexOfTextToReplace) + checkBoxesContent + originalTextContent.slice(endIndexOfTextToReplace + 1);
                        }
                    }
                    const foundPreviousPipedValueForQuestion = previousTextPipingValues.findIndex(item => item.question === e.target.name);
                    if (foundPreviousPipedValueForQuestion !== -1) {
                        if (e.target.type !== "checkbox") {
                            modifiedTextContent = originalTextContent.replace(previousTextPipingValues[foundPreviousPipedValueForQuestion].value, e.target.value);
                        } else {
                            const checkBoxesContent = Array.from(document.querySelectorAll(`input[name=${e.target.name}]:checked`)).map(checkbox => checkbox.nextSibling && checkbox.nextSibling.data).join(",")
                            modifiedTextContent = originalTextContent.replace(previousTextPipingValues[foundPreviousPipedValueForQuestion].value, checkBoxesContent);
                        }
                    }

                    questionTextElem.innerText = modifiedTextContent;
                })
                
                if (e.target.type === "radio" || e.target.type === "checkbox") {
                    e.target.parentNode.parentNode.parentNode.insertBefore(childQuestionElem, e.target.parentNode.parentNode.parentNode.lastChild.nextSibling)
                    
                    if (e.target.type !== "radio") return childQuestionElem.style.display = "block";
                    
                    const optionIsCloseOption = e.target.dataset.isCloseOption;
                    
                    if (optionIsCloseOption && optionIsCloseOption === "true") {
                        setSurveyToClose(currentItem)
                        setIndexOfSurveyToClose(itemIndexToUpdate);
                        setCloseFormOptionRef(e.target);
                        return setCloseFormTriggered(true);
                    }

                    childQuestionElem.style.display = "block";
                    setSurveyToClose(null)
                    setIndexOfSurveyToClose(-1);
                    setCloseFormOptionRef(null);
                    setCloseFormTriggered(false);

                    return
                }
                e.target.parentNode.insertBefore(childQuestionElem, e.target.nextSibling)
                childQuestionElem.style.display = "block";
            }

            // checkbox question
            if (e.target.type === "checkbox") {
                const checkboxes = Array.from(document.querySelectorAll(`input[name=${e.target.name}]`));
                const activeCheckboxes = checkboxes.filter(checkbox => checkbox.checked);
                if (activeCheckboxes.length > 0 && childQuestionElem.dataset.showParentOptions === "true") {
                    const childSpanElem = Array.from(Array.from(childQuestionElem.children)[0].children)[0];
                    const currentRadioOptions = Array.from(document.querySelectorAll(`input[name=singleChoice-${e.target.dataset.childIds[currentChildIndex]}]`));
                    currentRadioOptions.forEach(elem => { elem.parentElement.remove() });
                    
                    activeCheckboxes.forEach(checkbox => {
                        let div = document.createElement("div");
                        let labelElem = document.createElement("label");
                        let newRadioOption = document.createElement("input");
                        
                        newRadioOption.name = `singleChoice-${e.target.dataset.childIds[currentChildIndex]}`;
                        newRadioOption.type = "radio";
                        newRadioOption.value = checkbox.nextSibling.textContent;
                        let currentItemIndex = itemIndexToUpdate;
                        let currentQuestions = questions.slice();
                        let currentQuestionIndex = currentQuestions[currentItemIndex].findIndex(question => question === e.target.dataset.childIds[currentChildIndex]);
                        newRadioOption.addEventListener("change", (evt) => handleChange(evt, currentItemIndex, currentQuestionIndex, evt.target.value, currentItem));
                        labelElem.innerText = checkbox.nextSibling.textContent;
                        
                        div.appendChild(newRadioOption);
                        div.appendChild(labelElem);
                        
                        childSpanElem.parentNode.insertBefore(div, childSpanElem.nextSibling);
                    })
                        
                    return insertChildAfterElem();
                }

                if (activeCheckboxes.length > 0 && childQuestionElem.dataset.showParentOptions === "false") return insertChildAfterElem();
                
                return childQuestionElem.style.display = "none";
            }

            // question not answered
            if (e.target.value === "") {
                if (e.target.dataset.showChildIfAnswered !== "true") return insertChildAfterElem();
                return childQuestionElem.style.display = "none";
            }
            if (!isNaN(e.target.value) && Number(e.target.value) === 0) {
                console.log("number")
                if(e.target.dataset.showChildIfAnswered !== "true") return insertChildAfterElem();
                return childQuestionElem.style.display = "none";
            }


            // question answered
            if (e.target.value !== "") {
                if (e.target.dataset.showChildIfAnswered === "true") return insertChildAfterElem();
                return childQuestionElem.style.display = "none";
            }
            if (!isNaN(e.target.value) && Number(e.target.value) > 0) {
                console.log("number")
                if(e.target.dataset.showChildIfAnswered === "true") return insertChildAfterElem();
                return childQuestionElem.style.display = "none";
            }
        })

        let newPipingInfo = {
            value: e.target.value,
            question: e.target.name,
        }
        
        if (e.target.type === "checkbox") newPipingInfo.value = Array.from(document.querySelectorAll(`input[name=${e.target.name}]:checked`)).map(checkbox => checkbox.nextSibling && checkbox.nextSibling.data).join(",")
        
        const foundPreviousPipedValueForQuestion = previousTextPipingValues.findIndex(item => item.question === e.target.name);
        
        if (foundPreviousPipedValueForQuestion === -1) return previousTextPipingValues.push(newPipingInfo);
        
        if (e.target.type === "checkbox") return previousTextPipingValues[foundPreviousPipedValueForQuestion].value = Array.from(document.querySelectorAll(`input[name=${e.target.name}]:checked`)).map(checkbox => checkbox.nextSibling && checkbox.nextSibling.data).join(",")
        
        previousTextPipingValues[foundPreviousPipedValueForQuestion].value = e.target.value;

    }

    useEffect(() => {

        let totalQuestions = data.map(item => item.questions.map(question => question._id));
        let totalAnswersCount = data.map(item => item.questions.map(question => ""));

        setAnswers(totalAnswersCount);
        setQuestions(totalQuestions);
        
        const shuffledData = data.map(item => {
            item.questions.map(question => {
                if (question.type === "singleChoice" || question.type === "multipleChoice") question.options = question.options.sort(() => randomShuffleNumber);
                return question
            })
            return item
        })

        setAllSurveysData(shuffledData)

    }, [data])

    useEffect(() => {

        if (!closeFormTriggered || !closeFormOptionRef) return setShowCloseFormModal(false);
        
        setShowCloseFormModal(true);

    }, [closeFormOptionRef, closeFormTriggered])

    const handleSubmitSurvey = (e, currentSurvey, currentSurveyIndexToSubmit, answersPassed) => {
        
        let surveyAnswersToSubmit;

        if (answersPassed) {
            surveyAnswersToSubmit = answersPassed;
        } else {
            surveyAnswersToSubmit = answers[currentSurveyIndexToSubmit];
        }

        const surveyQuestionsToSubmit = questions[currentSurveyIndexToSubmit];
        
        if (surveyAnswersToSubmit.every(answer => answer === "")) return toast.info("You have not yet answered any questions");
        
        if (e.target) e.target.disabled = true;
        if (e.tagName && e.childNodes) e.disabled = true;

        const fileUploadPresent = surveyAnswersToSubmit.find(item => typeof item === "object");
        const newFormData = new FormData();

        if (!fileUploadPresent) {
            surveyQuestionsToSubmit.forEach(question => newFormData.append("questions[]", question));
            surveyAnswersToSubmit.forEach(answer => newFormData.append("answers[]", answer));
        
            return handleSubmitBtnClick(currentSurvey, newFormData);
        }

        surveyQuestionsToSubmit.forEach(question => newFormData.append("questions[]", question));
        surveyAnswersToSubmit.forEach(item => {
            if (typeof item === "object") {
                newFormData.append("answers[]", JSON.stringify({ fileName: item.file.name }));
                return newFormData.append(`${item.fileType}[]`, item.file);
            }
            newFormData.append("answers[]", item)
        })

        handleSubmitBtnClick(currentSurvey, newFormData)
    }

    const handleConfirmCloseSurvey = () => {
        if (!closeFormOptionRef || !surveyToClose || indexOfSurveyToClose === -1) return
        
        closeFormOptionRef.checked = false;
        const currentSurveyIndex = indexOfSurveyToClose;
        
        const submitBtn = Array.from($(document).find(`.quan__Submit__Btn.${surveyToClose._id}`))[0];
        const surveyToCloseCurrentAnswers = answers[currentSurveyIndex];
        const updatedSurveyToCloseAnswers = surveyToCloseCurrentAnswers.map(answer => {
            if (answer === "") return "Participant did not continue";
            return answer;
        })

        setCloseFormOptionRef(null);
        setIndexOfSurveyToClose(-1);
        setSurveyToClose(null);
        setShowCloseFormModal(false);
        
        toast.success("Thank you for participating!");
        handleSubmitSurvey(submitBtn, surveyToClose, currentSurveyIndex, updatedSurveyToCloseAnswers)
    }

    const handleCancelCloseSurvey = () => {
        if (!closeFormOptionRef) return
        
        closeFormOptionRef.checked = false;
        setCloseFormOptionRef(null);
        setSurveyToClose(null);
        setIndexOfSurveyToClose(-1);
        setShowCloseFormModal(false);
    }

    return <>
        <div className="view_Quan__Data_Item view__All__Surveys__Container">
            
            <span className="page__Title">
                Questionnaires
                {
                    !participantView && <Link 
                        to={`/client/dashboard/projects/create/form?projectId=${projectId}&projectType=questionnaire`}
                        className="create__New__Quan__Link"
                    >
                        Create new questionnaire
                    </Link>
                }
            </span>
            
            {
                dataLoading ? <LoadingSpinner width={'6rem'} height={'6rem'} /> :

                !Array.isArray(allSurveysData) ? <>Invalid data</> :

                allSurveysData.length === 0 ? <>
                    <div className="view__Item__Container empty__Item">
                        <img src={manAndWomanSvg} alt="no research illustration" />
                        <span className="title__Item">{ participantView ? 'No questionnaires yet. Check back later' : 'Questionnaires you create will appear here' }</span> 
                    </div>    
                </> :

                React.Children.toArray(allSurveysData.map((item, itemIndex) => {
                    if (item.answered) return <div className="research_tools_div">
                        <div className="research_tool_img">
                            <img src={check} alt="questionnaire completed illustration" />
                            <span>Questionnaire completed</span>
                        </div>
                    </div>

                    return <>
                        <div className="view__Item__Container">
                            <span className="title__Item">Title: {item.title}</span>
                            <div className="active__Item">
                                {
                                    React.Children.toArray(item.questions && item.questions.map((question, questionIndex) => {
                                        if (question.isChildQuestion) return <div className={`active__Item__Container child__Question ${question._id}`} data-show-parent-options={question.showParentOptions ? true : false} data-has-text-piping={question.hasTextPiping ? true : false}>
                                            {/* <>child</> */}
                                            {
                                                question.type === "singleOpen" ? <>
                                                    <div className="form-item">
                                                        <label className="full__Width">
                                                            <span className="mini__Title__Item">{question.text}</span>
                                                            <input name={`singleOpen-${question._id}`} type={'text'} onChange={(e) => handleChange(e, itemIndex, questionIndex, e.target.value, item)} />
                                                        </label>
                                                    </div>
                                                </> :
                                                
                                                question.type === "multipleOpen" ? <>
                                                    <div className="form-item">
                                                        <label className="full__Width">
                                                            <span className="mini__Title__Item">{question.text}</span>
                                                            <textarea name={`multipleOpen-${question._id}`} onChange={(e) => handleChange(e, itemIndex, questionIndex, e.target.value, item)}></textarea>
                                                        </label>
                                                    </div>
                                                    
                                                </> :

                                                question.type === "singleChoice" ? <>
                                                    <div className="form-item">
                                                        <span className="mini__Title__Item">{question.text}</span>
                                                        {
                                                            question.showParentOptions ? <></> :
                                                            React.Children.toArray(question.options.map(option => {
                                                                return <label>
                                                                    <input name={`singleChoice-${question._id}`} type={'radio'} value={typeof option === "object" ? option.optionText : option} onChange={(e) => handleChange(e, itemIndex, questionIndex, typeof option === "object" ? option.optionText : option, item)} data-is-close-option={typeof option === "object" && option.isCloseOption ? true : false}  />
                                                                    {typeof option === "object" ? option.optionText : option}
                                                                </label> 
                                                            }))
                                                        }
                                                    </div>
                                                    
                                                </> :
                                                
                                                question.type === "multipleChoice" ? <>
                                                    <div className="form-item">
                                                        <span className="mini__Title__Item">{question.text}</span>
                                                        {
                                                            React.Children.toArray(question.options.map(option => {
                                                                return <label>
                                                                    <input name={`multipleChoice-${question._id}`} type={'checkbox'} value={option} onChange={(e) => handleChange(e, itemIndex, questionIndex, option, item)} />
                                                                    {option}
                                                                </label>
                                                            }))
                                                        }
                                                    </div>
                                                    
                                                </>:
                                                
                                                question.type === "rating" ? <>
                                                    <div className="form-item">
                                                        <label className="full__Width">
                                                            <span className="mini__Title__Item">{question.text}</span>
                                                            <input name={`rating_${question._id}`} className="rating" onChange={(e) => handleChange(e, itemIndex, questionIndex, e.target.value, item)} type={'range'} />
                                                        </label> 
                                                    </div>
                                                    
                                                </>:

                                                question.type === "singleGrid" ? <>
                                                <div className="form-item">
                                                    <label className="full__Width">
                                                        <span className="mini__Title__Item">{question.text}</span>
                                                        <div className="form-group table-responsive">
                                                            <table className="table table-bordered table-hover">
                                                                <thead className="thead-primary">
                                                                    <tr>
                                                                        <th></th>
                                                                        {
                                                                            React.Children.toArray(question.columns.map(column => {
                                                                                return <th scope="col"><p>{column}</p></th>
                                                                            }))
                                                                        }
                                                                    </tr>
                                                                </thead>
                                                                <tbody>
                                                                    {
                                                                        React.Children.toArray(question.rows.map((row, rowIndex) => {
                                                                            return <tr>
                                                                                <th className="thead-primary" scope="row">
                                                                                    <p>{row}</p>
                                                                                </th>
                                                                                <>
                                                                                    {
                                                                                        React.Children.toArray(question.columns.map(column => {
                                                                                            return <td className="align_Vert_Middle">
                                                                                                <div className="table_Cell">
                                                                                                    <input type={"radio"} value={column} name={`singleGrid-${rowIndex}`} onChange={(e) => handleChange(e, itemIndex, questionIndex, e.target.value, item)} />
                                                                                                </div>
                                                                                            </td>
                                                                                        }))
                                                                                    }
                                                                                </>
                                                                            </tr>
                                                                        }))
                                                                    }
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </label>
                                                </div>
                                                </> :

                                                question.type === "multiGrid" ? <>
                                                <div className="form-item">
                                                    <label className="full__Width">
                                                        <span className="mini__Title__Item">{question.text}</span>
                                                        <div className="form-group table-responsive">
                                                            <table className="table table-bordered table-hover">
                                                                <thead className="thead-primary">
                                                                    <tr>
                                                                        <th></th>
                                                                        {
                                                                            React.Children.toArray(question.columns.map(column => {
                                                                                return <th scope="col"><p>{column}</p></th>
                                                                            }))
                                                                        }
                                                                    </tr>
                                                                </thead>
                                                                <tbody>
                                                                    {
                                                                        React.Children.toArray(question.rows.map((row, rowIndex) => {
                                                                            return <tr>
                                                                                <th className="thead-primary" scope="row">
                                                                                    <p>{row}</p>
                                                                                </th>
                                                                                <>
                                                                                    {
                                                                                        React.Children.toArray(question.columns.map(column => {
                                                                                            return <td className="align_Vert_Middle">
                                                                                                <div className="table_Cell">
                                                                                                    <input type={"checkbox"} value={column} name={`multiGrid-${question._id}`} onChange={(e) => handleChange(e, itemIndex, questionIndex, e.target.value, item)} />
                                                                                                </div>
                                                                                            </td>
                                                                                        }))
                                                                                    }
                                                                                </>
                                                                            </tr>
                                                                        }))
                                                                    }
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </label>
                                                </div>
                                                </> :
                                                
                                                <></>
                                            }
                                        </div>

                                        return <>
                                            <div className="active__Item__Container">
                                                {
                                                    question.type === "singleOpen" ? <>
                                                        <div className="form-item">
                                                            <label className="full__Width">
                                                                <span className="mini__Title__Item">{question.text}</span>
                                                                <input name={`single-open-${question._id}`} type={'text'} onChange={(e) => handleChange(e, itemIndex, questionIndex, e.target.value, item)}  data-is-parent={`${question.hasChildQuestion ? true : false}`} data-show-child-if-answered={`${question.showChildIfAnswered ? true : false}`} data-child-ids={question.hasChildQuestion ? question.childQuestionIds : null} />
                                                            </label>
                                                        </div>
                                                    </> :
                                                    
                                                    question.type === "multipleOpen" ? <>
                                                        <div className="form-item">
                                                            <label className="full__Width">
                                                                <span className="mini__Title__Item">{question.text}</span>
                                                                <textarea name={`multiple-open-${question._id}`} onChange={(e) => handleChange(e, itemIndex, questionIndex, e.target.value, item)} data-is-parent={`${question.hasChildQuestion ? true : false}`} data-show-child-if-answered={`${question.showChildIfAnswered ? true : false}`} data-child-ids={question.hasChildQuestion ? question.childQuestionIds : null} ></textarea>
                                                            </label>
                                                        </div>
                                                        
                                                    </> :

                                                    question.type === "singleChoice" ? <>
                                                        <div className="form-item">
                                                            <span className="mini__Title__Item">{question.text}</span>
                                                            {
                                                                React.Children.toArray(question.options.map(option => {
                                                                    return <div>
                                                                        <label>
                                                                            <input name={`single-choice-${question._id}`} type={'radio'} onChange={(e) => handleChange(e, itemIndex, questionIndex, typeof option === "object" ? option.optionText : option, item)} data-is-parent={`${question.hasChildQuestion ? true : false}`} data-show-child-if-answered={`${question.showChildIfAnswered ? true : false}`} data-child-ids={question.hasChildQuestion ? question.childQuestionIds : null} data-is-close-option={typeof option === "object" && option.isCloseOption ? true : false} value={typeof option === "object" ? option.optionText : option} />
                                                                            {typeof option === "object" ? option.optionText : option}
                                                                        </label>
                                                                    </div> 
                                                                }))
                                                            }
                                                        </div>
                                                        
                                                    </> :
                                                    
                                                    question.type === "multipleChoice" ? <>
                                                        <div className="form-item">
                                                            <span className="mini__Title__Item">{question.text}</span>
                                                            {
                                                                React.Children.toArray(question.options.map(option => {
                                                                    return <div>
                                                                        <label>
                                                                            <input name={`multiple-choice-${question._id}`} type={'checkbox'} onChange={(e) => handleChange(e, itemIndex, questionIndex, option, item)}  data-is-parent={`${question.hasChildQuestion ? true : false}`} data-show-child-if-answered={`${question.showChildIfAnswered ? true : false}`} data-child-ids={question.hasChildQuestion ? question.childQuestionIds : null} />
                                                                            {option}
                                                                        </label>
                                                                    </div>
                                                                }))
                                                            }
                                                        </div>
                                                        
                                                    </>:
                                                    
                                                    question.type === "rating" ? <>
                                                        <div className="form-item">
                                                            <label className="full__Width">
                                                                <span className="mini__Title__Item">{question.text}</span>
                                                                <input name={`rating-${question._id}`} className="rating" type={'range'} max={'5'} step={'0.5'} value={'0'} onChange={(e) => handleChange(e, itemIndex, questionIndex, e.target.value, item)} data-is-parent={`${question.hasChildQuestion ? true : false}`} data-show-child-if-answered={`${question.showChildIfAnswered ? true : false}`} data-child-ids={question.hasChildQuestion ? question.childQuestionIds : null} />
                                                            </label> 
                                                        </div>
                                                        
                                                    </>:

                                                    question.type === "upload" ? <>
                                                    <div className="form-item">
                                                        <label className="full__Width">
                                                            <span className="mini__Title__Item">{question.text}</span>
                                                            <input type={'file'} accept={question.uploadType ? question.uploadType === "image" ? "image/png, image/jpeg, image/jpg" : question.uploadType === "audio" ? ".mp3,audio/*" : question.uploadType === "video" ? ".mp4,video/*" : "" : ""} onChange={(e) => handleChange(e, itemIndex, questionIndex, e.target.value, item)} data-is-parent={`${question.hasChildQuestion ? true : false}`} data-show-child-if-answered={`${question.showChildIfAnswered ? true : false}`} data-child-ids={question.hasChildQuestion ? question.childQuestionIds : null} />

                                                            <div className="form_img_container">
                                                                <span className="mini__Title__Item">Your uploaded image:</span>
                                                                <img src="" alt="question answer" />
                                                            </div>
                                                        </label> 
                                                    </div>

                                                    </>:

                                                    question.type === "number" ? <>
                                                    <div className="form-item">
                                                        <label className="full__Width">
                                                            <span className="mini__Title__Item">{question.text}</span>
                                                            <input name={`number-${question._id}`} type={'number'} onChange={(e) => handleChange(e, itemIndex, questionIndex, e.target.value, item)} data-is-parent={`${question.hasChildQuestion ? true : false}`} data-show-child-if-answered={`${question.showChildIfAnswered ? true : false}`} data-child-ids={question.hasChildQuestion ? question.childQuestionIds : null} />
                                                        </label> 
                                                    </div> 
                                                    
                                                    </>:

                                                    question.type === "singleGrid" ? <>
                                                    <div className="form-item">
                                                        <label className="full__Width">
                                                            <span className="mini__Title__Item">{question.text}</span>
                                                            <div className="form-group table-responsive">
                                                                <table className="table table-bordered table-hover">
                                                                    <thead className="thead-primary">
                                                                        <tr>
                                                                            <th></th>
                                                                            {
                                                                                React.Children.toArray(question.columns.map(column => {
                                                                                    return <th scope="col"><p>{column}</p></th>
                                                                                }))
                                                                            }
                                                                        </tr>
                                                                    </thead>
                                                                    <tbody>
                                                                        {
                                                                            React.Children.toArray(question.rows.map((row, rowIndex) => {
                                                                                return <tr>
                                                                                    <th className="thead-primary" scope="row">
                                                                                        <p>{row}</p>
                                                                                    </th>
                                                                                    <>
                                                                                        {
                                                                                            React.Children.toArray(question.columns.map(column => {
                                                                                                return <td className="align_Vert_Middle">
                                                                                                    <div className="table_Cell">
                                                                                                        <input type={"radio"} value={column} name={`singleGrid-${rowIndex}`} onChange={(e) => handleChange(e, itemIndex, questionIndex, e.target.value, item)} data-is-parent={`${question.hasChildQuestion ? true : false}`} data-show-child-if-answered={`${question.showChildIfAnswered ? true : false}`} data-child-ids={question.hasChildQuestion ? question.childQuestionIds : null} />
                                                                                                    </div>
                                                                                                </td>
                                                                                            }))
                                                                                        }
                                                                                    </>
                                                                                </tr>
                                                                            }))
                                                                        }
                                                                    </tbody>
                                                                </table>
                                                            </div>
                                                        </label>
                                                    </div>
                                                    </> :    

                                                    question.type === "multiGrid" ? <>
                                                    <div className="form-item">
                                                        <label className="full__Width">
                                                            <span className="mini__Title__Item">{question.text}</span>
                                                            <div className="form-group table-responsive">
                                                                <table className="table table-bordered table-hover">
                                                                    <thead className="thead-primary">
                                                                        <tr>
                                                                            <th></th>
                                                                            {
                                                                                React.Children.toArray(question.columns.map(column => {
                                                                                    return <th scope="col"><p>{column}</p></th>
                                                                                }))
                                                                            }
                                                                        </tr>
                                                                    </thead>
                                                                    <tbody>
                                                                        {
                                                                            React.Children.toArray(question.rows.map((row, rowIndex) => {
                                                                                return <tr>
                                                                                    <th className="thead-primary" scope="row">
                                                                                        <p>{row}</p>
                                                                                    </th>
                                                                                    <>
                                                                                        {
                                                                                            React.Children.toArray(question.columns.map(column => {
                                                                                                return <td className="align_Vert_Middle">
                                                                                                    <div className="table_Cell">
                                                                                                        <input type={"checkbox"} value={column} name={`multiGrid-${question._id}`} onChange={(e) => handleChange(e, itemIndex, questionIndex, e.target.value, item)} data-is-parent={`${question.hasChildQuestion ? true : false}`} data-show-child-if-answered={`${question.showChildIfAnswered ? true : false}`} data-child-ids={question.hasChildQuestion ? question.childQuestionIds : null} />
                                                                                                    </div>
                                                                                                </td>
                                                                                            }))
                                                                                        }
                                                                                    </>
                                                                                </tr>
                                                                            }))
                                                                        }
                                                                    </tbody>
                                                                </table>
                                                            </div>
                                                        </label>
                                                    </div>
                                                    </> :    
                                                    
                                                    <></>
                                                }
                                            </div>
                                        </>
                                    }))
                                }
                            </div>
                            { participantView && <button className={`quan__Submit__Btn ${item._id}`} type="submit" onClick={(e) => handleSubmitSurvey(e, item, itemIndex)}>Submit Survey</button> }
                        </div>
                    </>
                }))
            }
            { 
                showCloseFormModal && <div className="scratch___Options__Overlay">
                    <div className="scratch__Options__Container">
                        <AiOutlineClose className="form__Close__Icon" onClick={handleCancelCloseSurvey}/>
                        <span className="report_big_txt">Exit survey</span>
                        <br />
                        <span className="report_small_txt" style={{ fontSize: "1.4rem" }}>Are you sure you do not want to continue?</span>
                        <br />
                        <div className="scratch__Confirmation__Container">
                            <span className="option confirm" onClick={handleConfirmCloseSurvey}>Yes</span>
                            <span className="option cancel" onClick={handleCancelCloseSurvey}>No</span>
                        </div>
                    </div>
                </div>
            }
        </div>
    </>
}

export default ViewQuestionnaires;
