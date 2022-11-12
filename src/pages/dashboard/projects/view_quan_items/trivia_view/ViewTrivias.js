import "../style.css";
import React from "react";
import manAndWomanSvg from "../../../../../assets/man_and_woman_.svg";
import { Link } from "react-router-dom";
import { LoadingSpinner } from "../../../../../components/LoadingSpinner/Spinner";
import { useState } from "react";
import { useEffect } from "react";
import { toast } from "react-toastify";
import check from "../../../../../assets/Checkmark.png";


const ViewTrivias = ({ data, participantView, dataLoading, projectId, handleSubmitBtnClick }) => {
    const [ dataToPost, setDataToPost ] = useState([]);

    useEffect(() => {

        if (dataLoading) return 
        
        let allAnswers = data.map(item => item.questions.map(question => ""))
        setDataToPost(allAnswers)

    }, [data, dataLoading])

    const handleAnswerSelection = (selection, itemIndex, answerIndexToUpdate) => {
        let updatedData = dataToPost.slice();
        updatedData[itemIndex][answerIndexToUpdate] = selection;
        
        setDataToPost(updatedData)
    }

    const handleSubmitTrivia = (e, currentTrivia, answers) => {
        if (!answers.every(item => item !== "")) return toast.info("You are not done answering this trivia yet");
        
        e.target.disabled = true;

        handleSubmitBtnClick(currentTrivia, answers)
    }

    return <>
        <div className="view_Quan__Data_Item">
            <span className="page__Title">
                Trivias
                {
                    !participantView &&
                    <Link 
                        to={`/client/dashboard/projects/create/scratchTriviaForm?projectId=${projectId}&projectType=trivia`}
                        className="create__New__Quan__Link"
                    >
                        Create new trivia
                    </Link>
                }
            </span>
            {
                dataLoading ? <LoadingSpinner width={'6rem'} height={'6rem'} /> :

                !Array.isArray(data) ? <>Invalid data</> :

                data.length === 0 ? <>
                    <div className="view__Item__Container empty__Item">
                        <img src={manAndWomanSvg} alt="no research illustration" />
                        <span className="title__Item">{ participantView ? 'No trivias yet. Check back later' : 'Trivias you create will appear here' }</span>  
                    </div> 
                </> :

                React.Children.toArray(data.map((item, itemIndex) => {
                    return <>
                        <div className="view__Item__Container">
                            {
                                item.answered ? <div className="research_tools_div">
                                    <div className="research_tool_img">
                                        <img src={check} alt=""/>
                                        <span>Trivia completed</span>
                                    </div>
                                </div> :
                            <>
                            <span className="title__Item">Title: {item.title}</span>
                            <div className="active__Item">
                                <div className="active__Item__Container">
                                    {
                                        !item.questions ? <>Former schema being used</> :
                                        
                                        <>
                                        {
                                            React.Children.toArray(item.questions.map((item, index) => {

                                                return <div className="form-item">
                                                    <span className="mini__Title__Item">{item.questions ? item.questions.text : ""}</span>
                                                    {
                                                        React.Children.toArray(item.questions && item.questions.options.map(option => {
                                                            return <div>
                                                                <label>
                                                                    <input name={`trivia-choice-${item._id}`} type={'radio'} value={option} onChange={(e) => handleAnswerSelection(e.target.value, itemIndex, index)}  />
                                                                    {option}
                                                                </label> 
                                                            </div>
                                                        }))
                                                    }
                                                </div>
                                            }))
                                        }
                                        </>
                                    }
                                </div>
                            </div>
                            { participantView && <button className="quan__Submit__Btn" type="submit" onClick={(e) => handleSubmitTrivia(e, item, dataToPost[itemIndex])}>Submit Trivia</button> }
                            </>
                            }
                        </div>
                    </>
                }))
            }
        </div>
    </>
}

export default ViewTrivias;
