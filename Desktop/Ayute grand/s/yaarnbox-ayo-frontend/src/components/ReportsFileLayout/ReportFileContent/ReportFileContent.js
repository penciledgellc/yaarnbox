import React from "react";
import "./style.css";

const ReportFileContent = ({ data, hideListElementWrapper }) => {
    return <>
        {
            (!data || !data.uploadType) ? <></> :
            hideListElementWrapper ? <>
                <p>{data.question ? data.question : ""}</p>
                <div className="reports__File__Answers__Container">
                    {
                        Array.isArray(data.answers) && React.Children.toArray(data.answers.map(answer => {
                            if (answer.typeOfFile === "image") return <img src={answer.fileUrl} alt={data.typeOfFile} />
                            if (answer.typeOfFile === "audio") return <audio controls>
                                <source src={answer.fileUrl} type={`audio/mp4`}></source>
                            </audio>
                            if (answer.typeOfFile === "video") return <video controls>
                                <source src={answer.fileUrl} type={`video/mp4`}></source>
                            </video>
                            return <></>
                        }))
                    }
                </div>
            </> : 
            <li>
                <p>{data.question ? data.question : ""}</p>
                <div className="reports__File__Answers__Container">
                    {
                        Array.isArray(data.answers) && React.Children.toArray(data.answers.map(answer => {
                            if (answer.typeOfFile === "image") return <img src={answer.fileUrl} alt={data.typeOfFile} />
                            if (answer.typeOfFile === "audio") return <audio controls>
                                <source src={answer.fileUrl} type={`audio/mp4`}></source>
                            </audio>
                            if (answer.typeOfFile === "video") return <video controls>
                                <source src={answer.fileUrl} type={`video/mp4`}></source>
                            </video>
                            return <></>
                        }))
                    }
                </div>
            </li>
        }
    </>
}

export default ReportFileContent