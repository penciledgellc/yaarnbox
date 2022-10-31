import "../style.css";
import React from "react";
import manAndWomanSvg from "../../../../../../assets/man_and_woman_.svg";
import { Link, useNavigate } from "react-router-dom";
import { LoadingSpinner } from "../../../../../../components/LoadingSpinner/Spinner";
import moment from "moment";
import { toast } from "react-toastify";


const ViewPolls = ({ data, dataLoading, projectId, endDate }) => {
    const navigate = useNavigate();

    const handleCreateNewPoll = (e) => {
        e.preventDefault();
        if (dataLoading) return

        if (moment(endDate).diff(moment(new Date()), "seconds") < 0 || moment(endDate).diff(moment(new Date()), "seconds") === 0) return toast.info("Sorry, this project has ended");
        
        navigate(e.target.pathname + e.target.search);
    }

    const handleInviteToPoll = (e) => {
        e.preventDefault();
        if (dataLoading) return

        if (moment(endDate).diff(moment(new Date()), "seconds") < 0 || moment(endDate).diff(moment(new Date()), "seconds") === 0) return toast.info("Sorry, this project has ended");
        
        navigate(e.target.pathname + e.target.search);
    }
    
    return <>
        <div className="view_Quan__Data_Item">
            <span className="page__Title">
                Polls
                {
                    <Link 
                        to={`/client/dashboard/projects/create/scratchPollForm?projectId=${projectId}&projectType=poll&researchType=quantitative`}
                        className="create__New__Quan__Link"
                        onClick={handleCreateNewPoll}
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
                        <span className="title__Item">{ 'Polls you create will appear here' }</span>  
                    </div> 
                </> :

                React.Children.toArray(data.map(item => {
                    return <>
                        <div className="view__Item__Container">
                            <div className="title__Container">
                                <span className="title__Item">Title: {item.title}</span>
                                <Link 
                                    to={`/client/dashboard/projects/create/invite?projectId=${projectId}&researchType=quantitative&projectType=polls&quanItemId=${item._id}`}
                                    className="create__New__Quan__Link"
                                    onClick={handleInviteToPoll}
                                >
                                    Invite to poll
                                </Link>
                            </div>
                            <div className="active__Item">
                                <div className="active__Item__Container">
                                    {
                                        !item.polls ? <>Former schema being used</> :
                                        
                                        <>
                                        {
                                            React.Children.toArray(item.polls && item.polls.map(item => {
                                                
                                                return <div className="form-item">
                                                    <label>
                                                        <input name={`poll-choice`} type={'radio'} value={item.pollChoice.pollOption}  />
                                                        {item.pollChoice.pollOption}
                                                    </label> 
                                                </div>
                                            }))
                                        }
                                        </>
                                    }
                                </div>
                            </div>
                        </div>
                    </>
                }))
            }
        </div>
    </>
}

export default ViewPolls;
