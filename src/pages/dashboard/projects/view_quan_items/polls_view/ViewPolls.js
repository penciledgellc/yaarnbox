import "../style.css";
import React from "react";
import manAndWomanSvg from "../../../../../assets/man_and_woman_.svg";


const ViewPolls = ({ data, participantView }) => {
    return <>
        <div className="view_Quan__Data_Item">
            <span>Polls</span>
            {
                !Array.isArray(data) ? <>Invalid data</> :

                data.length === 0 ? <>
                    <div className="view__Item__Container empty__Item">
                        <img src={manAndWomanSvg} alt="no research illustration" />
                        <span className="title__Item">Polls you create will appear here</span>  
                    </div> 
                </> :

                React.Children.toArray(data.map(item => {
                    return <>
                        <div className="view__Item__Container">
                            <span className="title__Item">Title: {item.title}</span>
                            <div className="active__Item">
                                <div className="active__Item__Container">
                                    {
                                        !item.polls ? <>Former schema being used</> :
                                        
                                        <>
                                        {
                                            React.Children.toArray(item.polls.map(item => {
                                                
                                                return <div className="form-item">
                                                    <label>
                                                        <input name={`poll-choice`} type={'radio'} value={item.pollChoices.pollOption}  />
                                                        {item.pollChoices.pollOption}
                                                    </label> 
                                                </div>
                                            }))
                                        }
                                        </>
                                    }
                                </div>
                            </div>
                            { participantView && <button className="quan__Submit__Btn" type="submit">Submit Poll</button> }
                        </div>
                    </>
                }))
            }
        </div>
    </>
}

export default ViewPolls;
