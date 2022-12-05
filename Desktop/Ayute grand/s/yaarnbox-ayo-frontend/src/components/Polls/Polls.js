import React, { useState, useEffect } from "react";
import "./Polls.css";

const CustomPolls = ({ data, addListElementWrapper }) => {
    const [grow, setGrow] = useState(false);

    useEffect(() => {
        setGrow(true);
    }, []);

    return <>
        {
            ((!data.data) && (!data.datasets)) ? <></> :
            
            addListElementWrapper ? <li>
                <div className="custom_polls">
                    <span>{data.title ? data.title : data.datasets ? data.datasets[0].label : ""}</span>
                    <div className="polls_display">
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
                                                <div className="polls_bars">
                                                    <div className="polls_details">
                                                        <div className="polls_bar_width"
                                                        style={{width: grow ? `${isNaN(val/total) ? 0 : ((val/total)*100).toFixed(2)}%`:"0%"}}
                                                        >
                                                            <span className="poll_index">{idx+1}.</span>
                                                            <span className="polls_name">{data.labels[idx]}</span>
                                                        </div>
                                                        <div className="polls_right">
                                                            <div className="polls_score">
                                                                <span className="votes">{val} votes</span>
                                                                <span className="percentage">
                                                                    {`${isNaN(val/total) ? 0 : ((val/total)*100).toFixed(2)}%`}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="polls_responsive">
                                                        <div className="polls_score">
                                                            <span className="votes">{val} votes</span>
                                                            <span className="percentage">
                                                                {`${isNaN(val/total) ? 0 : ((val/total)*100).toFixed(2)}%`}
                                                            </span>
                                                        </div>
                                                    </div>
                                                    {/* <div className="polls_bar_width"
                                                    style={{width: `${Math.floor((val/data.total)*100)}%`}}></div> */}
                                                </div>
                                            </>
                                        }))
                                    }
                                    </>
                                }))
                            }
                        </> : <></> :

                        data.data.map((val, idx) => (
                            <div className="polls_bars" key={idx}>
                                <div className="polls_details">
                                    <div className="polls_bar_width"
                                    style={{width: grow ? `${isNaN(val/data.total) ? 0 : ((val/data.total)*100).toFixed(2)}%`:"0%"}}
                                    >
                                        <span className="poll_index">{idx+1}.</span>
                                        <span className="polls_name">{data.labels[idx]}</span>
                                    </div>
                                    <div className="polls_right">
                                        <div className="polls_score">
                                            <span className="votes">{val} votes</span>
                                            <span className="percentage">
                                                {`${isNaN(val/data.total) ? 0 : ((val/data.total)*100).toFixed(2)}%`}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="polls_responsive">
                                    <div className="polls_score">
                                        <span className="votes">{val} votes</span>
                                        <span className="percentage">
                                            {`${isNaN(val/data.total) ? 0 : ((val/data.total)*100).toFixed(2)}%`}
                                        </span>
                                    </div>
                                </div>
                                {/* <div className="polls_bar_width"
                                style={{width: `${Math.floor((val/data.total)*100)}%`}}></div> */}
                            </div>
                        ))}
                    </div>
                    {data.datasets && <span className="polls_total">{data.datasets.map(dataItem => dataItem.data).flat().reduce((a, b) => a + b, 0)} votes</span>}
                    {data.data && <span className="polls_total">{data.total} votes</span>}
                </div>
            </li> : 
        
            <div className="custom_polls">
                <span>{data.title ? data.title : data.datasets ? data.datasets[0].label : ""}</span>
                <div className="polls_display">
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
                                            <div className="polls_bars">
                                                <div className="polls_details">
                                                    <div className="polls_bar_width"
                                                    style={{width: grow ? `${isNaN(val/total) ? 0 : ((val/total)*100).toFixed(2)}%`:"0%"}}
                                                    >
                                                        <span className="poll_index">{idx+1}.</span>
                                                        <span className="polls_name">{data.labels[idx]}</span>
                                                    </div>
                                                    <div className="polls_right">
                                                        <div className="polls_score">
                                                            <span className="votes">{val} votes</span>
                                                            <span className="percentage">
                                                                {`${isNaN(val/total) ? 0 : ((val/total)*100).toFixed(2)}%`}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="polls_responsive">
                                                    <div className="polls_score">
                                                        <span className="votes">{val} votes</span>
                                                        <span className="percentage">
                                                            {`${isNaN(val/data.total) ? 0 : ((val/total)*100).toFixed(2)}%`}
                                                        </span>
                                                    </div>
                                                </div>
                                                {/* <div className="polls_bar_width"
                                                style={{width: `${Math.floor((val/data.total)*100)}%`}}></div> */}
                                            </div>
                                        </>
                                    }))
                                }
                                </>
                            }))
                        }
                    </> : <></> :

                    data.data.map((val, idx) => (
                        <div className="polls_bars" key={idx}>
                            <div className="polls_details">
                                <div className="polls_bar_width"
                                style={{width: grow ? `${isNaN(val/data.total) ? 0 : ((val/data.total)*100).toFixed(2)}%`:"0%"}}
                                >
                                    <span className="poll_index">{idx+1}.</span>
                                    <span className="polls_name">{data.labels[idx]}</span>
                                </div>
                                <div className="polls_right">
                                    <div className="polls_score">
                                        <span className="votes">{val} votes</span>
                                        <span className="percentage">
                                            {`${isNaN(val/data.total) ? 0 : ((val/data.total)*100).toFixed(2)}%`}
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div className="polls_responsive">
                                <div className="polls_score">
                                    <span className="votes">{val} votes</span>
                                    <span className="percentage">
                                        {`${isNaN(val/data.total) ? 0 : ((val/data.total)*100).toFixed(2)}%`}
                                    </span>
                                </div>
                            </div>
                            {/* <div className="polls_bar_width"
                            style={{width: `${Math.floor((val/data.total)*100)}%`}}></div> */}
                        </div>
                    ))}
                </div>
                {data.datasets && <span className="polls_total">{data.datasets.map(dataItem => dataItem.data).flat().reduce((a, b) => a + b, 0)} votes</span>}
                {data.data && <span className="polls_total">{data.total} votes</span>}
            </div>
        }
    </>
}

export default CustomPolls;