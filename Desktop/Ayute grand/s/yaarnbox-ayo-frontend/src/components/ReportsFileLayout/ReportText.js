import React from "react";

export const ReportTextContent = ({ data }) => {
    return <>
        {
            !data.answers ? <></> :
            data.answers.length === 0 ? <></> :

            <li className="AMD_li_text">
                <p className="question__Text">{data.question}</p>
                <p className="answer__Count">{data.answers.length} {data.answers.length > 1 ? 'responses' : 'response'}</p>
                <div className="answers__Container">
                    {
                        React.Children.toArray(data.answers.map(answer => {
                            if (typeof answer === "object") return <p>{answer.fileUrl}</p>
                            return <p>{answer}</p>
                        }))
                    }
                </div>
            </li>
        }
    </>
}