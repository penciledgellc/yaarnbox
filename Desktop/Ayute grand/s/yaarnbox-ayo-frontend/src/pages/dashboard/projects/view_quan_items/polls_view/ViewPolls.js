import "../style.css";
import React from "react";
import manAndWomanSvg from "../../../../../assets/man_and_woman_.svg";
import { LoadingSpinner } from "../../../../../components/LoadingSpinner/Spinner";
import { Link } from "react-router-dom";
import { useState } from "react";
import check from "../../../../../assets/Checkmark.png";

const ViewPolls = ({ data, participantView, dataLoading, projectId, handleSubmitBtnClick }) => {
    const [ dataToPost, setDataToPost ] = useState(null);
    const handleSubmitPoll = (e, currentPoll, currentPollAnswer) => {
        e.target.disabled = true;
        handleSubmitBtnClick(currentPoll, currentPollAnswer);
    }

    return <>
        <div className="view_Quan__Data_Item">
            <span className="page__Title">
                Polls
                {
                    !participantView &&
                    <Link 
                        to={`/client/dashboard/projects/create/scratchPollForm?projectId=${projectId}&projectType=poll`}
                        className="create__New__Quan__Link"
                    >
                        Create new poll
                    </Link>
                }
            </span>
            {
                dataLoading ? <LoadingSpinner width={'6rem'} height={'6rem'} /> :

                !Array.isArray(data) ? <>Invalid data</> :

                data.length === 0 ? <>
                    <div className="view__Item__Container empty__Item">
                        <img src={manAndWomanSvg} alt="no research illustration" />
                        <span className="title__Item">{ participantView ? 'No polls yet. Check back later' : 'Polls you create will appear here' }</span>  
                    </div> 
                </> :
               
                React.Children.toArray(data.map(item => {
                    if (item.answered) return <div className="research_tools_div">
                        <div className="research_tool_img">
                            <img src={check} alt="poll completed" />
                            <span>Poll completed</span>
                        </div>
                    </div>

                    return <>
                        <div className="view__Item__Container">
                            <span className="title__Item">Title: {item.title}</span>
                            <div className="active__Item">
                                <div className="active__Item__Container">
                                    {
                                        !item.polls ? <>Former schema being used</> :
                                        
                                        <>
                                        {
                                            React.Children.toArray(item.polls && item.polls.map(pollItem => {
                                                
                                                return <div className="form-item">
                                                    <label>
                                                        <input name={`poll-choice`} type={'radio'} value={pollItem._id} onChange={(e) => setDataToPost(e.target.value)}  />
                                                        {pollItem.pollChoice.pollOption}
                                                    </label> 
                                                </div>
                                            }))
                                        }
                                        </>
                                    }
                                </div>
                            </div>
                            { participantView && <button className="quan__Submit__Btn" type="submit" onClick={(e) => handleSubmitPoll(e, item, dataToPost)}>Submit Poll</button> }
                        </div>
                    </>
                }))
            }
        </div>
    </>
}

export default ViewPolls;
