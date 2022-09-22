import "../style.css";
import React from "react";
import manAndWomanSvg from "../../../../../../assets/man_and_woman_.svg";
import { Link } from "react-router-dom";
import { LoadingSpinner } from "../../../../../../components/LoadingSpinner/Spinner";


const ViewQuestionnaires = ({ data, participantView, dataLoading, projectId, handleSubmitBtnClick }) => {

    const handleChange = (e) => {
        if (e.target.type === "range") e.target.style.setProperty(`--value`, `${e.target.valueAsNumber}`);

        if (e.target.dataset.isParent !== "true") return
        if (e.target.dataset.showChildIfAnswered !== "true") return
        if (e.target.dataset.childId === "null") return

        const childQuestionElem = Array.from(document.getElementsByClassName(`child__Question ${e.target.dataset.childId}`))[0];
        if (childQuestionElem === undefined) return
        
        console.log("parent ->", e.target)
        console.log("child ->", childQuestionElem)

        const insertChildAfterElem = () => {
            if (e.target.type === "radio" || e.target.type === "checkbox") {
                e.target.parentNode.parentNode.parentNode.insertBefore(childQuestionElem, e.target.parentNode.parentNode.parentNode.lastChild.nextSibling)
                childQuestionElem.style.display = "block";
                return
            }
            e.target.parentNode.insertBefore(childQuestionElem, e.target.nextSibling)
            childQuestionElem.style.display = "block";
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

                !Array.isArray(data) ? <>Invalid data</> :

                data.length === 0 ? <>
                    <div className="view__Item__Container empty__Item">
                        <img src={manAndWomanSvg} alt="no research illustration" />
                        <span className="title__Item">{ participantView ? 'No questionnaires yet. Check back later' : 'Questionnaires you create will appear here' }</span> 
                    </div>    
                </> :

                React.Children.toArray(data.map(item => {
                    return <>
                        <div className="view__Item__Container">
                            <span className="title__Item">Title: {item.title}</span>
                            <div className="active__Item">
                                {
                                    React.Children.toArray(item.questions && item.questions.map(question => {
                                        if (question.isChildQuestion) return <div className={`active__Item__Container child__Question ${question._id}`}>
                                            {/* <>child</> */}
                                            {
                                                question.type === "singleOpen" ? <>
                                                    <div className="form-item">
                                                        <label className="full__Width">
                                                            <span className="mini__Title__Item">{question.text}</span>
                                                            <input type={'text'} />
                                                        </label>
                                                    </div>
                                                </> :
                                                
                                                question.type === "multipleOpen" ? <>
                                                    <div className="form-item">
                                                        <label className="full__Width">
                                                            <span className="mini__Title__Item">{question.text}</span>
                                                            <textarea></textarea>
                                                        </label>
                                                    </div>
                                                    
                                                </> :

                                                question.type === "singleChoice" ? <>
                                                    <div className="form-item">
                                                        <span className="mini__Title__Item">{question.text}</span>
                                                        {
                                                            React.Children.toArray(question.options.map(option => {
                                                                return <label>
                                                                    <input name={`singleChoice-${question._id}`} type={'radio'} value={option}  />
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
                                                            <input className="rating" onChange={handleChange} type={'range'} />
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
                                                                <input type={'text'} onChange={handleChange}  data-is-parent={`${question.hasChildQuestion ? true : false}`} data-show-child-if-answered={`${question.showChildIfAnswered ? true : false}`} data-child-id={question.hasChildQuestion ? question.childQuestionId : null} />
                                                            </label>
                                                        </div>
                                                    </> :
                                                    
                                                    question.type === "multipleOpen" ? <>
                                                        <div className="form-item">
                                                            <label className="full__Width">
                                                                <span className="mini__Title__Item">{question.text}</span>
                                                                <textarea onChange={handleChange} data-is-parent={`${question.hasChildQuestion ? true : false}`} data-show-child-if-answered={`${question.showChildIfAnswered ? true : false}`} data-child-id={question.hasChildQuestion ? question.childQuestionId : null} ></textarea>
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
                                                                            <input name={`single-choice-${question._id}`} type={'radio'} onChange={handleChange} data-is-parent={`${question.hasChildQuestion ? true : false}`} data-show-child-if-answered={`${question.showChildIfAnswered ? true : false}`} data-child-id={question.hasChildQuestion ? question.childQuestionId : null} />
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
                                                                            <input name={`multiple-choice-${question._id}`} type={'checkbox'} onChange={handleChange}  data-is-parent={`${question.hasChildQuestion ? true : false}`} data-show-child-if-answered={`${question.showChildIfAnswered ? true : false}`} data-child-id={question.hasChildQuestion ? question.childQuestionId : null} />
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
                                                                <input className="rating" type={'range'} max={'5'} step={'0.5'} value={'0'} onChange={handleChange} data-is-parent={`${question.hasChildQuestion ? true : false}`} data-show-child-if-answered={`${question.showChildIfAnswered ? true : false}`} data-child-id={question.hasChildQuestion ? question.childQuestionId : null} />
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
                            { participantView && <button className="quan__Submit__Btn" type="submit" onClick={handleSubmitBtnClick}>Submit Survey</button> }
                        </div>
                    </>
                }))
            }
        </div>
    </>
}

export default ViewQuestionnaires;
