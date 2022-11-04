import "../style.css";
import React from "react";
import { LoadingSpinner } from "../../../../components/LoadingSpinner/Spinner";
import { useState } from "react";
import { useEffect } from "react";
import { toast } from "react-toastify";
import { validateEmail } from "../../../../utils/emailValidator";


const ExternalViewTrivias = ({ data, dataLoading, handleSubmitBtnClick }) => {
    const [ dataToPost, setDataToPost ] = useState([]);
    const [ userEmail, setUserEmail ] = useState("");
    const [ disableInputs, setDisableInputs ] = useState(true);
    const [ disableSubmitBtn, setDisableSubmitBtn ] = useState(false);
    const [ validEmail, setValidEmail ] = useState(true);

    useEffect(() => {

        if (dataLoading || !data.questions) return

        let allAnswers = data.questions.map(item => "")
        setDataToPost(allAnswers)

    }, [data, dataLoading])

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

    const handleAnswerSelection = (selection, answerIndexToUpdate) => {
        let updatedData = dataToPost.slice();
        updatedData[answerIndexToUpdate] = selection;
        
        setDataToPost(updatedData)
    }

    const handleTriviaSubmit = (currentTrivia, answers) => {
        if (!answers.every(item => item !== "")) return toast.info("You are not done answering this trivia yet");
        
        handleSubmitBtnClick(currentTrivia, { answers: answers }, userEmail);
        setDisableSubmitBtn(true);
    }

    return <>
        <div className="view_Quan__Data_Item">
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
                            <div className="active__Item__Container">
                                {
                                    !data.questions ? <>Former schema being used</> :
                                    
                                    <>
                                    {
                                        React.Children.toArray(data.questions.map((item, index) => {
                                            return <div className="form-item">
                                                <span className="mini__Title__Item">{item.questions ? item.questions.text : ""}</span>
                                                {
                                                    React.Children.toArray(item.questions && item.questions.options.map(option => {
                                                        return <div>
                                                            <label>
                                                                <input disabled={disableInputs} name={`trivia-choice-${item._id}`} type={'radio'} value={option} onChange={(e) => handleAnswerSelection(e.target.value, index)}  />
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
                        <button disabled={disableInputs || disableSubmitBtn} className="quan__Submit__Btn" type="submit" onClick={() => handleTriviaSubmit(data, dataToPost)}>Submit Trivia</button>
                    </div>
                </>
            }
        </div>
    </>
}

export default ExternalViewTrivias;
