import "../style.css";
import React, { useEffect, useState } from "react";
import manAndWomanSvg from "../../../../../../assets/man_and_woman_.svg";
import { Link, useNavigate } from "react-router-dom";
import { LoadingSpinner } from "../../../../../../components/LoadingSpinner/Spinner";
import { convertFileObjectToImageStr } from "../../../../../../utils/imageHelper";
import moment from "moment";
import { toast } from "react-toastify";
import $ from "jquery";
import { AiOutlineClose } from "react-icons/ai";

let previousTextPipingValues = [];

const ViewQuestionnaires = ({ data, dataLoading, projectId, endDate }) => {

    const navigate = useNavigate();
    const [ closeFormOptionRef, setCloseFormOptionRef ] = useState(null);
    const [ closeFormTriggered, setCloseFormTriggered ] = useState(false);
    const [ showCloseFormModal, setShowCloseFormModal ] = useState(false);

    useEffect(() => {

        if (!closeFormTriggered || !closeFormOptionRef) return setShowCloseFormModal(false);
        
        setShowCloseFormModal(true);

    }, [closeFormOptionRef, closeFormTriggered])

    const handleCreateNewQuestionnaire = (e) => {
        e.preventDefault();
        if (dataLoading) return

        if (moment(endDate).diff(moment(new Date()), "seconds") < 0 || moment(endDate).diff(moment(new Date()), "seconds") === 0) return toast.info("Sorry, this project has ended");
        
        navigate(e.target.pathname + e.target.search);
    }

    const handleInviteToQuestionnaire = (e) => {
        e.preventDefault();
        if (dataLoading) return

        if (moment(endDate).diff(moment(new Date()), "seconds") < 0 || moment(endDate).diff(moment(new Date()), "seconds") === 0) return toast.info("Sorry, this project has ended");
        
        navigate(e.target.pathname + e.target.search);
    }

    const handleChange = (e) => {
        if (e.target.type === "range") e.target.style.setProperty(`--value`, `${e.target.valueAsNumber}`);

        if (e.target.type === "file") {
            if (e.target.files && e.target.files[0]){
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

        e.target.dataset.childIds.split(",").forEach((childId, index) => {
            const childQuestionElem = Array.from(document.getElementsByClassName(`child__Question ${childId}`))[0];
            if (childQuestionElem === undefined) return
            
            console.log("parent ->", e.target)
            console.log(`child number: ${index + 1} ->`, childQuestionElem)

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
                            modifiedTextContent = originalTextContent.slice(0, startIndexOfTextToReplace) + e.target.value + originalTextContent.slice(endIndexOfTextToReplace + 1);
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
                        setCloseFormOptionRef(e.target);
                        return setCloseFormTriggered(true);
                    }

                    childQuestionElem.style.display = "block";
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
                    const currentRadioOptions = Array.from(document.querySelectorAll(`input[name=singleChoice-${e.target.dataset.childIds[index]}]`));
                    currentRadioOptions.forEach(elem => { elem.parentElement.remove() });
                    
                    activeCheckboxes.forEach(checkbox => {
                        let div = document.createElement("div");
                        let labelElem = document.createElement("label");
                        let newRadioOption = document.createElement("input");
                        
                        newRadioOption.name = `singleChoice-${e.target.dataset.childIds[index]}`;
                        newRadioOption.type = "radio";
                        newRadioOption.value = checkbox.nextSibling.textContent;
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

    const handleConfirmCloseSurvey = () => {
        if (!closeFormOptionRef) return
        
        closeFormOptionRef.checked = false;
        setCloseFormOptionRef(null);
        setShowCloseFormModal(false);
        toast.success("Thank you for participating!");
    }

    const handleCancelCloseSurvey = () => {
        if (!closeFormOptionRef) return
        
        closeFormOptionRef.checked = false;
        setCloseFormOptionRef(null);
        setShowCloseFormModal(false);
    }

    return <>
        <div className="view_Quan__Data_Item view__All__Surveys__Container">
            
            <span className="page__Title">
                Questionnaires
                {
                    <Link 
                        to={`/client/dashboard/projects/create/form?projectId=${projectId}&projectType=questionnaire&researchType=quantitative`}
                        className="create__New__Quan__Link"
                        onClick={handleCreateNewQuestionnaire}
                    >
                        Create new questionnaire
                    </Link>
                }
            </span>
            
            {
                dataLoading ? <LoadingSpinner width={'6rem'} height={'6rem'} /> :

                !Array.isArray(data) ? <>Invalid data</> :

                data.length === 0 ? <>
                    <div className="view__Item__Container empty__Item">
                        <img src={manAndWomanSvg} alt="no research illustration" />
                        <span className="title__Item">{ 'Questionnaires you create will appear here' }</span> 
                    </div>    
                </> :

                React.Children.toArray(data.map(item => {
                    return <>
                        <div className="view__Item__Container">
                            <span className="title__Item">Title: {item.title}</span>
                            <div className="title__Container">
                                <span className="title__Item">Title: {item.title}</span>
                                <Link 
                                    to={`/client/dashboard/projects/create/invite?projectId=${projectId}&researchType=quantitative&projectType=questionnaire&quanItemId=${item._id}`}
                                    className="create__New__Quan__Link"
                                    onClick={handleInviteToQuestionnaire}
                                >
                                    Invite to questionnaire
                                </Link>
                            </div>
                            <div className="active__Item">
                                {
                                    React.Children.toArray(item.questions && item.questions.map(question => {
                                        if (question.isChildQuestion) return <div className={`active__Item__Container child__Question ${question._id}`} data-show-parent-options={question.showParentOptions ? true : false} data-has-text-piping={question.hasTextPiping ? true : false}>
                                            {/* <>child</> */}
                                            {
                                                question.type === "singleOpen" ? <>
                                                    <div className="form-item">
                                                        <label className="full__Width">
                                                            <span className="mini__Title__Item">{question.text}</span>
                                                            <input name={`singleOpen-${question._id}`} type={'text'} />
                                                        </label>
                                                    </div>
                                                </> :
                                                
                                                question.type === "multipleOpen" ? <>
                                                    <div className="form-item">
                                                        <label className="full__Width">
                                                            <span className="mini__Title__Item">{question.text}</span>
                                                            <textarea name={`multipleOpen-${question._id}`}></textarea>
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
                                                                    <input name={`singleChoice-${question._id}`} type={'radio'} value={typeof option === "object" ? option.optionText : option}  data-is-close-option={typeof option === "object" && option.isCloseOption ? true : false}  />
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
                                                                    <input name={`multipleChoice-${question._id}`} type={'checkbox'} value={option} />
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
                                                            <input name={`rating_${question._id}`} className="rating" onChange={handleChange} type={'range'} />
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
                                                                                                    <input type={"radio"} value={column} name={`singleGrid-${rowIndex}`} />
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
                                                                                                    <input type={"checkbox"} value={column} name={`multiGrid-${rowIndex}`} />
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
                                                                <input name={`single-open-${question._id}`} type={'text'} onChange={handleChange}  data-is-parent={`${question.hasChildQuestion ? true : false}`} data-show-child-if-answered={`${question.showChildIfAnswered ? true : false}`} data-child-ids={question.hasChildQuestion ? question.childQuestionIds : null} />
                                                            </label>
                                                        </div>
                                                    </> :
                                                    
                                                    question.type === "multipleOpen" ? <>
                                                        <div className="form-item">
                                                            <label className="full__Width">
                                                                <span className="mini__Title__Item">{question.text}</span>
                                                                <textarea name={`multiple-open-${question._id}`} onChange={handleChange} data-is-parent={`${question.hasChildQuestion ? true : false}`} data-show-child-if-answered={`${question.showChildIfAnswered ? true : false}`} data-child-ids={question.hasChildQuestion ? question.childQuestionIds : null} ></textarea>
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
                                                                            <input name={`single-choice-${question._id}`} type={'radio'} onChange={handleChange} data-is-parent={`${question.hasChildQuestion ? true : false}`} data-show-child-if-answered={`${question.showChildIfAnswered ? true : false}`} data-child-ids={question.hasChildQuestion ? question.childQuestionIds : null} data-is-close-option={typeof option === "object" && option.isCloseOption ? true : false} value={typeof option === "object" ? option.optionText : option} />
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
                                                                            <input name={`multiple-choice-${question._id}`} type={'checkbox'} onChange={handleChange}  data-is-parent={`${question.hasChildQuestion ? true : false}`} data-show-child-if-answered={`${question.showChildIfAnswered ? true : false}`} data-child-ids={question.hasChildQuestion ? question.childQuestionIds : null} />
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
                                                                <input name={`rating-${question._id}`} className="rating" type={'range'} max={'5'} step={'0.5'} value={'0'} onChange={handleChange} data-is-parent={`${question.hasChildQuestion ? true : false}`} data-show-child-if-answered={`${question.showChildIfAnswered ? true : false}`} data-child-ids={question.hasChildQuestion ? question.childQuestionIds : null} />
                                                            </label> 
                                                        </div>
                                                        
                                                    </>:

                                                    question.type === "upload" ? <>
                                                    <div className="form-item">
                                                        <label className="full__Width">
                                                            <span className="mini__Title__Item">{question.text}</span>
                                                            <input type={'file'} accept={question.uploadType ? question.uploadType === "image" ? "image/png, image/jpeg, image/jpg" : question.uploadType === "audio" ? ".mp3,audio/*" : question.uploadType === "video" ? ".mp4,video/*" : "" : ""} onChange={handleChange} data-is-parent={`${question.hasChildQuestion ? true : false}`} data-show-child-if-answered={`${question.showChildIfAnswered ? true : false}`} data-child-ids={question.hasChildQuestion ? question.childQuestionIds : null} />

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
                                                            <input name={`number-${question._id}`} type={'number'} onChange={handleChange} data-is-parent={`${question.hasChildQuestion ? true : false}`} data-show-child-if-answered={`${question.showChildIfAnswered ? true : false}`} data-child-ids={question.hasChildQuestion ? question.childQuestionIds : null} />
                                                        </label> 
                                                    </div>

                                                    </> :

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
                                                                                                        <input type={"radio"} value={column} name={`singleGrid-${rowIndex}`} onChange={handleChange} data-is-parent={`${question.hasChildQuestion ? true : false}`} data-show-child-if-answered={`${question.showChildIfAnswered ? true : false}`} data-child-ids={question.hasChildQuestion ? question.childQuestionIds : null} />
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
                                                                                                        <input type={"checkbox"} value={column} name={`multiGrid-${rowIndex}`} onChange={handleChange} data-is-parent={`${question.hasChildQuestion ? true : false}`} data-show-child-if-answered={`${question.showChildIfAnswered ? true : false}`} data-child-ids={question.hasChildQuestion ? question.childQuestionIds : null} />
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
                        </div>
                    </>
                }))
            }
            { 
                showCloseFormModal && <div className="scratch___Options__Overlay">
                    <div className="scratch__Options__Container">
                        <AiOutlineClose className="form__Close__Icon"  onClick={handleCancelCloseSurvey}/>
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
