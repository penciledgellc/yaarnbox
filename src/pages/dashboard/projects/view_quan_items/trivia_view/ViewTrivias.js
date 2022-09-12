import "../style.css";
import React from "react";
import manAndWomanSvg from "../../../../../assets/man_and_woman_.svg";


const ViewTrivias = ({ data, participantView }) => {
    return <>
        <div className="view_Quan__Data_Item">
            <span>Trivias</span>
            {
                !Array.isArray(data) ? <>Invalid data</> :

                data.length === 0 ? <>
                    <div className="view__Item__Container empty__Item">
                        <img src={manAndWomanSvg} alt="no research illustration" />
                        <span className="title__Item">Trivias you create will appear here</span>  
                    </div> 
                </> :

                React.Children.toArray(data.map(item => {
                    return <>
                        <div className="view__Item__Container">
                            <span className="title__Item">Title: {item.title}</span>
                            <div className="active__Item">
                                <div className="active__Item__Container">
                                    {
                                        !item.questions ? <>Former schema being used</> :
                                        
                                        <>
                                        {
                                            React.Children.toArray(item.questions.map(item => {
                                                
                                                return <div className="form-item">
                                                    <span className="mini__Title__Item">{item.questions.text}</span>
                                                    {
                                                        React.Children.toArray(item.questions.options.map(option => {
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
                            { participantView && <button className="quan__Submit__Btn" type="submit">Submit Trivia</button> }
                        </div>
                    </>
                }))
            }
        </div>
    </>
}

export default ViewTrivias;
