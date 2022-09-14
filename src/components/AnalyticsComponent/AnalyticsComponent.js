import React from "react";
import "./AnalyticsComponent.css";
import CustomPolls from "../Polls/Polls";
import BarChart from "../BarChart";
import DoughnutChart from "../Doughnuts";

const AnalyticsComponent = ({ data, type }) => {
    if(type === "surveys") {
        return (
            <div className="Analytics_component">
                <div className="Analytics_charts_container">
                    <BarChart data={data} />
                </div>
            </div>
        )
    } else if(type === "trivias") {
        return (
            <div className="Analytics_component">
                <div className="Analytics_charts_container">
                    <DoughnutChart data={data} />
                </div>
            </div>
        )
    } else {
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