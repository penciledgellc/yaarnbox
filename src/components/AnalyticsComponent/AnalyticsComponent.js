import React from "react";
import "./AnalyticsComponent.css";
import CustomPolls from "../Polls/Polls";
import BarChart from "../BarChart";
import DoughnutChart from "../Doughnuts";

const AnalyticsComponent = ({ data, type }) => {
    if(type === "surveys") {
        if (Array.isArray(data)) return <>
            {
                data.length === 0 ? <>
                    <div className="Analytics_component">
                        <div className="Analytics_charts_container">
                            <BarChart data={{
                                labels: [],
                                datasets: [
                                    {
                                        label: 'No data yet',
                                        data: [],
                                    },
                                ]
                            }} />
                        </div>
                    </div>
                </> :
                
                React.Children.toArray(data.map(dataItem => {
            
                    return <div className="Analytics_component">
                        <div className="Analytics_charts_container">
                            <BarChart data={dataItem} />
                        </div>
                    </div>
                }))
            }
        </>
        return (
            <div className="Analytics_component">
                <div className="Analytics_charts_container">
                    <BarChart data={data} />
                </div>
            </div>
        )
    } else if(type === "trivias") {
        if (Array.isArray(data)) return <>
            {
                data.length === 0 ? <>
                    <div className="Analytics_component">
                        <div className="Analytics_charts_container">
                            <DoughnutChart data={{
                                labels: [],
                                datasets: [
                                    {
                                        label: 'No data yet',
                                        data: [],
                                    },
                                ]
                            }} />
                        </div>
                    </div>
                </> :
                <div className="Analytics_component">
                    <div className="Analytics_charts_container">
                        {
                            React.Children.toArray(data.map(dataItem => {
                                return <DoughnutChart data={dataItem} />
                            }))
                        }
                    </div>
                </div>
            }
        </>
        return (
            <div className="Analytics_component">
                <div className="Analytics_charts_container">
                    <DoughnutChart data={data} />
                </div>
            </div>
        )
    } else {
        if (Array.isArray(data)) return <>
            {
                data.length === 0 ? <>
                    <div className="Analytics_component">
                        <div className="Analytics_charts_container_polls">
                            <CustomPolls data={{
                                labels: [],
                                datasets: [
                                    {
                                        label: 'No data yet',
                                        data: [],
                                    },
                                ]
                            }} />
                        </div>
                    </div>
                </> :
                <div className="Analytics_component">
                    <div className="Analytics_charts_container_polls">
                        {
                            React.Children.toArray(data.map(dataItem => {
                                return <CustomPolls data={dataItem} />
                            }))
                        }
                    </div>
                </div>
            }
        </>
        return (
            <div className="Analytics_component">
                <div className="Analytics_charts_container_polls">
                    <CustomPolls data={data} />
                </div>
            </div>
        )
    }
}

export default AnalyticsComponent;