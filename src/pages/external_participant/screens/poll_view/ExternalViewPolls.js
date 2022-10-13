import "../style.css";
import React from "react";
import { LoadingSpinner } from "../../../../components/LoadingSpinner/Spinner";
import { useState } from "react";
import { validateEmail } from "../../../../utils/emailValidator";
import { useEffect } from "react";


const ExternalViewPolls = ({ data, dataLoading, handleSubmitBtnClick }) => {
    const [ dataToPost, setDataToPost ] = useState(null);
    const [ userEmail, setUserEmail ] = useState("");
    const [ disableInputs, setDisableInputs ] = useState(true);
    const [ validEmail, setValidEmail ] = useState(true);
    const [ disableSubmitBtn, setDisableSubmitBtn ] = useState(false);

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

    const handleSubmitPoll = (currentPoll, pollAnswer) => {
        if (disableSubmitBtn) return

        handleSubmitBtnClick(currentPoll, {pollOptionId: pollAnswer}, userEmail);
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
                                    !data.polls ? <>Former schema being used</> :
                                    
                                    <>
                                    {
                                        React.Children.toArray(data.polls && data.polls.map(item => {
                                            
                                            return <div className="form-item">
                                                <label>
                                                    <input disabled={disableInputs} name={`poll-choice`} type={'radio'} value={item._id} onChange={(e) => setDataToPost(e.target.value)}  />
                                                    {item.pollChoice.pollOption}
                                                </label> 
                                            </div>
                                        }))
                                    }
                                    </>
                                }
                            </div>
                        </div>
                        <button disabled={disableInputs || disableSubmitBtn} className="quan__Submit__Btn" type="submit" onClick={() => handleSubmitPoll(data, dataToPost) }>Submit Poll</button>
                    </div>
                </>
            }
        </div>
    </>
}

export default ExternalViewPolls;
