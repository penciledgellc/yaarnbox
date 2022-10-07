import "../style.css";
import React from "react";
import { LoadingSpinner } from "../../../../components/LoadingSpinner/Spinner";
import { useState } from "react";
import { useEffect } from "react";
import { toast } from "react-toastify";
import { convertFileObjectToImageStr } from "../../../../utils/imageHelper";
import { validateEmail } from "../../../../utils/emailValidator";

const ExternalViewQuestionnaire = ({ data, dataLoading, handleSubmitBtnClick }) => {

    const [ questions, setQuestions ] = useState([]);
    const [ answers, setAnswers ] = useState([]);
    const [ userEmail, setUserEmail ] = useState("");
    const [ disableInputs, setDisableInputs ] = useState(true);
    const [ disableSubmitBtn, setDisableSubmitBtn ] = useState(false);
    const [ validEmail, setValidEmail ] = useState(true);

    const handleChange = (e, questionIndexToUpdate, value) => {

        const currentQuestionnaireAnswers = answers.slice();
        if (e.target.type === "checkbox") {
            const selectedAnswers = Array.from(document.querySelectorAll(`input[name=${e.target.name}]:checked`)).map(checkbox => checkbox.nextSibling.data);
            currentQuestionnaireAnswers[questionIndexToUpdate] = selectedAnswers.join(", ");
        } else{
            currentQuestionnaireAnswers[questionIndexToUpdate] = value;
        }
        setAnswers(currentQuestionnaireAnswers);
        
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
        if (e.target.dataset.childId === "null") return

        const childQuestionElem = Array.from(document.getElementsByClassName(`child__Question ${e.target.dataset.childId}`))[0];
        if (childQuestionElem === undefined) return
        
        // console.log("parent ->", e.target)
        // console.log("child ->", childQuestionElem)

        const insertChildAfterElem = () => {
            if (e.target.type === "radio" || e.target.type === "checkbox") {
                e.target.parentNode.parentNode.parentNode.insertBefore(childQuestionElem, e.target.parentNode.parentNode.parentNode.lastChild.nextSibling)
                childQuestionElem.style.display = "block";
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
                const currentRadioOptions = Array.from(document.querySelectorAll(`input[name=singleChoice-${e.target.dataset.childId}]`));
                currentRadioOptions.forEach(elem => { elem.parentElement.remove() });
                
                activeCheckboxes.forEach(checkbox => {
                    let div = document.createElement("div");
                    let labelElem = document.createElement("label");
                    let newRadioOption = document.createElement("input");
                    
                    newRadioOption.name = `singleChoice-${e.target.dataset.childId}`;
                    newRadioOption.type = "radio";
                    newRadioOption.value = checkbox.nextSibling.textContent;
                    let currentQuestions = questions.slice();
                    let currentQuestionIndex = currentQuestions.findIndex(question => question === e.target.dataset.childId);
                    newRadioOption.addEventListener("change", (evt) => handleChange(evt, currentQuestionIndex, evt.target.value));
                    labelElem.innerText = checkbox.nextSibling.textContent;
                    
                    div.appendChild(newRadioOption);
                    div.appendChild(labelElem);
                    
                    childSpanElem.parentNode.insertBefore(div, childSpanElem.nextSibling);
                })
                       
                return insertChildAfterElem();
            }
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
    }

    useEffect(() => {

        if (userEmail.length < 1) {
            setValidEmail(true);
            return setDisableInputs(true)
        }
        
        if (validateEmail(userEmail)) {
            setValidEmail(true);
            return setDisableInputs(false);
        }

        setValidEmail(false);
        setDisableInputs(true);
    
    }, [userEmail])

    useEffect(() => {

        if (dataLoading || !data.questions) return

        let totalQuestions = data.questions.map(question => question._id);
        let totalAnswersCount = data.questions.map(question => "");

        setAnswers(totalAnswersCount);
        setQuestions(totalQuestions);

    }, [data, dataLoading])

    const handleSubmitQuestionnaire = (currentQuestionnaire) => {

        if (disableSubmitBtn) return;
        
        const dataToPost = {
            questions: questions,
            answers: answers,
        }

        if (answers.every(answer => answer === "")) return toast.info("You have not yet answered any questions");
        
        handleSubmitBtnClick(currentQuestionnaire, dataToPost, userEmail);
        setDisableSubmitBtn(true);
    }

    return <>
        <div className="view_Quan__Data_Item view__All__Surveys__Container">
            
            <span className="page__Title">{data.title}</span>
            
            <div className="form__Participant__Email__Container">
                <label className="email__label">
                    <span>Please provide your email to continue</span>
                    <input style={{ borderColor: !validEmail && "#FF0000"}} type={'email'} onChange={(e) => {setUserEmail(e.target.value)}} />
                </label>
            </div>
            
            {
                dataLoading ? <LoadingSpinner width={'6rem'} height={'6rem'} /> :

                !data ? <>No data</> :

                <>
                    <div className="view__Item__Container">
                        <div className="active__Item">
                            {
                                React.Children.toArray(data.questions && data.questions.map((question, questionIndex) => {
                                    if (question.isChildQuestion) return <div className={`active__Item__Container child__Question ${question._id}`} data-show-parent-options={question.showParentOptions ? true : false}>
                                        {/* <>child</> */}
                                        {
                                            question.type === "singleOpen" ? <>
                                                <div className="form-item">
                                                    <label className="full__Width">
                                                        <span className="mini__Title__Item">{question.text}</span>
                                                        <input type={'text'} onChange={(e) => handleChange(e, questionIndex, e.target.value)} disabled={disableInputs} />
                                                    </label>
                                                </div>
                                            </> :
                                            
                                            question.type === "multipleOpen" ? <>
                                                <div className="form-item">
                                                    <label className="full__Width">
                                                        <span className="mini__Title__Item">{question.text}</span>
                                                        <textarea onChange={(e) => handleChange(e, questionIndex, e.target.value)} disabled={disableInputs}></textarea>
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
                                                                <input name={`singleChoice-${question._id}`} type={'radio'} value={option} onChange={(e) => handleChange(e, questionIndex, option)} disabled={disableInputs} />
                                                                {option}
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
                                                                <input name={`multipleChoice-${question._id}`} type={'checkbox'} value={option} onChange={(e) => handleChange(e, questionIndex, option)} disabled={disableInputs} />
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
                                                        <input className="rating" onChange={(e) => handleChange(e, questionIndex, e.target.value)} type={'range'} disabled={disableInputs} />
                                                    </label> 
                                                </div>
                                                
                                            </>:
                                            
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
                                                            <input type={'text'} disabled={disableInputs} onChange={(e) => handleChange(e, questionIndex, e.target.value)}  data-is-parent={`${question.hasChildQuestion ? true : false}`} data-show-child-if-answered={`${question.showChildIfAnswered ? true : false}`} data-child-id={question.hasChildQuestion ? question.childQuestionId : null} />
                                                        </label>
                                                    </div>
                                                </> :
                                                
                                                question.type === "multipleOpen" ? <>
                                                    <div className="form-item">
                                                        <label className="full__Width">
                                                            <span className="mini__Title__Item">{question.text}</span>
                                                            <textarea disabled={disableInputs} onChange={(e) => handleChange(e, questionIndex, e.target.value)} data-is-parent={`${question.hasChildQuestion ? true : false}`} data-show-child-if-answered={`${question.showChildIfAnswered ? true : false}`} data-child-id={question.hasChildQuestion ? question.childQuestionId : null} ></textarea>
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
                                                                        <input disabled={disableInputs} name={`single-choice-${question._id}`} type={'radio'} onChange={(e) => handleChange(e, questionIndex, option)} data-is-parent={`${question.hasChildQuestion ? true : false}`} data-show-child-if-answered={`${question.showChildIfAnswered ? true : false}`} data-child-id={question.hasChildQuestion ? question.childQuestionId : null} />
                                                                        {option}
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
                                                                        <input disabled={disableInputs} name={`multiple-choice-${question._id}`} type={'checkbox'} onChange={(e) => handleChange(e, questionIndex, option)}  data-is-parent={`${question.hasChildQuestion ? true : false}`} data-show-child-if-answered={`${question.showChildIfAnswered ? true : false}`} data-child-id={question.hasChildQuestion ? question.childQuestionId : null} />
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
                                                            <input disabled={disableInputs} className="rating" type={'range'} max={'5'} step={'0.5'} value={'0'} onChange={(e) => handleChange(e, questionIndex, e.target.value)} data-is-parent={`${question.hasChildQuestion ? true : false}`} data-show-child-if-answered={`${question.showChildIfAnswered ? true : false}`} data-child-id={question.hasChildQuestion ? question.childQuestionId : null} />
                                                        </label> 
                                                    </div>
                                                    
                                                </>:

                                                question.type === "upload" ? <>
                                                <div className="form-item">
                                                    <label className="full__Width">
                                                        <span className="mini__Title__Item">{question.text}</span>
                                                        <input disabled={disableInputs} type={'file'} accept={question.uploadType ? question.uploadType === "image" ? "image/png, image/jpeg, image/jpg" : question.uploadType === "audio" ? ".mp3,audio/*" : question.uploadType === "video" ? ".mp4,video/*" : "" : ""} onChange={(e) => handleChange(e, questionIndex, e.target.value)} data-is-parent={`${question.hasChildQuestion ? true : false}`} data-show-child-if-answered={`${question.showChildIfAnswered ? true : false}`} data-child-id={question.hasChildQuestion ? question.childQuestionId : null} />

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
                                                        <input disabled={disableInputs} type={'number'} onChange={(e) => handleChange(e, questionIndex, e.target.value)} data-is-parent={`${question.hasChildQuestion ? true : false}`} data-show-child-if-answered={`${question.showChildIfAnswered ? true : false}`} data-child-id={question.hasChildQuestion ? question.childQuestionId : null} />
                                                    </label> 
                                                </div> 
                                                
                                                </>:
                                                
                                                <></>
                                            }
                                        </div>
                                    </>
                                }))
                            }
                        </div>
                        <button disabled={disableInputs || disableSubmitBtn} className="quan__Submit__Btn" type="submit" onClick={() => handleSubmitQuestionnaire(data)}>Submit Questionnaire</button>
                    </div>
                </>
            }
        </div>
    </>
}

export default ExternalViewQuestionnaire;
