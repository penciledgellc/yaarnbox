import React, { useState, useEffect } from "react";
import "./ReportPolls.css";

const ReportPolls = ({ data,percent }) => {
    const [grow, setGrow] = useState(false);
    const fontWidth = {100:"200",90:"170",80:"140",70:"100"};

    useEffect(() => {
        setGrow(true);
    }, []);

    const generateDimension = (type) => {
        if(type==="height") {
            if (data.datasets) {
                return `${(percent/100) * 50}px`;
            }
            // if(data.data.length < 4) return `${(percent/100) * 100}px`;
            // const len = 525-(data.data.length*5);
            // return ((((percent/100)*len)/data.data.length).toFixed(2))+"px";
        } else if(type==="fontSize") {
            return ((percent/100)*26).toFixed(2)+"px";
            // if (data.datasets) {
            //     if(data.datasets.length < 5) return ((percent/100)*28).toFixed(2)+"px";
            //     else return ((percent/100)*20).toFixed(2)+"px";
            // }
            // if(data.data.length < 5) return ((percent/100)*28).toFixed(2)+"px";
            // else return ((percent/100)*20).toFixed(2)+"px";
        } else if(type==="fontsize") {
            return ((percent/100)*23).toFixed(2)+"px";
            // if (data.datasets) {
            //     if(data.datasets.length < 5) return ((percent/100)*25).toFixed(2)+"px";
            //     else return ((percent/100)*17).toFixed(2)+"px";
            // }
            // if(data.data.length < 5) return ((percent/100)*25).toFixed(2)+"px";
            // else return ((percent/100)*17).toFixed(2)+"px";
        } else {
            if (data.datasets) return data.datasets.length > 5 || percent <= 85;
            return data.data.length > 5 || percent <= 85;
        }
    }

    return (
        <div className="report_polls">
          <div className="report_polls__Top">
            <span style={{fontSize: generateDimension("fontSize")}}>
                {data.title ? data.title : data.datasets ? data.datasets[0].label : ""}
            </span>
            <div className="report_polls_display">
                {
                !data.data ?
                data.datasets ? <>
                    {
                        React.Children.toArray(data.datasets.map(dataItem => {
                            return <>
                                {
                                    React.Children.toArray(dataItem.data.map((val, idx) => {

                                        let total = dataItem.data.reduce((a, b) => a + b, 0)

                                        return <>
                                            <div className="report_polls_bars" key={`report_polls-bars-${idx}`}
                                            style={{
                                                height: generateDimension("height"), width: "100%",
                                                marginTop: `${dataItem.data.length < 4 ? 15 : 5}px`
                                            }}>
                                                <div className="report_polls_details">
                                                    <div className="report_polls_bar_width"
                                                    style={{
                                                        width: grow ? `${((val/total)*100).toFixed(2)}%`:"0%"
                                                    }}>
                                                        <span className="report_polls_index"
                                                        style={{fontSize: generateDimension("fontsize")}}>
                                                            {data.indx+(idx+1)}.
                                                        </span>
                                                        <span className="report_polls_name"
                                                        style={{
                                                            fontSize: generateDimension("fontsize"),
                                                            width: `${fontWidth[percent]}px`
                                                        }}>
                                                            {data.labels[idx]}
                                                        </span>
                                                    </div>
                                                    <div className="report_polls_right">
                                                        <div className="report_polls_score">
                                                            <span className="report_polls_votes"
                                                            style={{fontSize: generateDimension("fontsize")}}>
                                                                {val} votes
                                                            </span>
                                                            <span className="report_polls_percentage"
                                                            style={{fontSize: generateDimension("fontsize")}}>
                                                                {`${((val/total)*100).toFixed(2)}%`}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </>
                                    }))
                                }
                            </>
                        }))
                    }
                </> : <></> :

                data.data.map((val, idx) => (
                    <div className="report_polls_bars" key={`report_polls-bars-${idx}`}
                    style={{
                        height: generateDimension("height"), width: "100%",
                        marginTop: `${data.data.length < 4 ? 15 : 5}px`
                    }}>
                        <div className="report_polls_details">
                            <div className="report_polls_bar_width"
                            style={{
                                width: grow ? `${((val/data.total)*100).toFixed(2)}%`:"0%"
                            }}>
                                <span className="report_polls_index"
                                style={{fontSize: generateDimension("fontsize")}}>
                                    {data.indx+(idx+1)}.
                                </span>
                                <span className="report_polls_name"
                                style={{
                                    fontSize: generateDimension("fontsize"),
                                    width: `${fontWidth[percent]}px`
                                }}>
                                    {data.labels[idx]}
                                </span>
                            </div>
                            <div className="report_polls_right">
                                <div className="report_polls_score">
                                    <span className="report_polls_votes"
                                    style={{fontSize: generateDimension("fontsize")}}>
                                        {val} votes
                                    </span>
                                    <span className="report_polls_percentage"
                                    style={{fontSize: generateDimension("fontsize")}}>
                                        {`${((val/data.total)*100).toFixed(2)}%`}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            </div>
            {
                data.data && <span className="report_polls_total"
                    style={{
                        fontSize: generateDimension("fontSize"),
                        marginTop: `20px`,
                        fontWeight: "bold"
                    }}>
                        {data.total} votes
                </span>
            }
            {
                data.datasets && <span className="report_polls_total"
                    style={{
                        fontSize: generateDimension("fontSize"),
                        marginTop: `20px`,
                        fontWeight: "bold"
                    }}>
                        {data.datasets.map(dataItem => dataItem.data).flat().reduce((a, b) => a + b, 0)} votes
                </span>
            }
        </div>
    )
}

export default ReportPolls;