import "../style.css";
import React from "react";
import manAndWomanSvg from "../../../../../../assets/man_and_woman_.svg";
import { Link, useNavigate } from "react-router-dom";
import { LoadingSpinner } from "../../../../../../components/LoadingSpinner/Spinner";
import moment from "moment";
import { toast } from "react-toastify";


const ViewTrivias = ({ data, dataLoading, projectId, endDate }) => {
    const navigate = useNavigate();

    const handleCreateNewTrivia = (e) => {
        e.preventDefault();
        if (dataLoading) return

        if (moment(endDate).diff(moment(new Date()), "seconds") < 0 || moment(endDate).diff(moment(new Date()), "seconds") === 0) return toast.info("Sorry, this project has ended");
        
        navigate(e.target.pathname + e.target.search);
    }

    const handleInviteToTrivia = (e) => {
        e.preventDefault();
        if (dataLoading) return

        if (moment(endDate).diff(moment(new Date()), "seconds") < 0 || moment(endDate).diff(moment(new Date()), "seconds") === 0) return toast.info("Sorry, this project has ended");
        
        navigate(e.target.pathname + e.target.search);
    }

    return <>
        <div className="view_Quan__Data_Item">
            <span className="page__Title">
                Trivias
                {
                    <Link 
                        to={`/client/dashboard/projects/create/scratchTriviaForm?projectId=${projectId}&projectType=trivia&researchType=quantitative`}
                        className="create__New__Quan__Link"
                        onClick={handleCreateNewTrivia}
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
                        <span className="title__Item">{ 'Trivias you create will appear here' }</span>  
                    </div> 
                </> :

                React.Children.toArray(data.map(item => {
                    return <>
                        <div className="view__Item__Container">
                            <div className="title__Container">
                                <span className="title__Item">Title: {item.title}</span>
                                <Link 
                                    to={`/client/dashboard/projects/create/invite?projectId=${projectId}&researchType=quantitative&projectType=trivias&quanItemId=${item._id}`}
                                    className="create__New__Quan__Link"
                                    onClick={handleInviteToTrivia}
                                >
                                    Invite to trivia
                                </Link>
                            </div>
                            <span className="title__Item">Title: {item.title}</span>
                            <div className="active__Item">
                                <div className="active__Item__Container">
                                    {
                                        !item.questions ? <>Former schema being used</> :
                                        
                                        <>
                                        {
                                            React.Children.toArray(item.questions.map(item => {
                                                
                                                return <div className="form-item">
                                                    <span className="mini__Title__Item">{item.questions ? item.questions.text : ""}</span>
                                                    {
                                                        React.Children.toArray(item.questions && item.questions.options.map(option => {
                                                            return <div>
                                                                <label>
                                                                    <input name={`trivia-choice-${item._id}`} type={'radio'} value={option}  />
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
                        </div>
                    </>
                }))
            }
        </div>
    </>
}

export default ViewTrivias;
