import React, { useRef, useEffect, useState } from "react";
import "./analyticsHome.css";
import { useNavigate } from "react-router-dom";
import BreadCrumb from "../../../../../../components/Breadcrumb/Breadcrumb2";
import data from "./data";
import AnalyticsComponent from "../../../../../../components/AnalyticsComponent/AnalyticsComponent";
import Button from "../../../../../../components/Button/Button";
import noVal from "../../../../../../assets/man_and_woman.png";

const ClientAnalyticsHome = () => {

    const navigate = useNavigate();
    const [analyticsSelected, setAnalyticsSelected] = useState(data[0]);
    const [analyticsDropdown, setAnalyticsDropdown] = useState(false);
    const [analyticsType, setAnalyticsType] = useState("surveys");
    const [slider, setSlider] = useState(0);
    const sliderRef = useRef(null);
    const divRef = useRef(null);
    // const [widthValue, setWidthValue] = useState(0);

    const initialArr = () => {
        let Arr = [];
        const arr = analyticsSelected["surveys"];
        const chunks = window.innerWidth <= 770 ? 2 : 4;
        for(var i=0;i<arr.length;i+=chunks) {
            Arr.push(arr.slice(i, i+chunks));
        }
        return Arr;
    }
    const [analyticsArray, setAnalyticsArray] = useState(initialArr());
    const routes = ["surveys","polls","trivias","questionaires"];


    const updater = (arr, chunks) => {
        if(!arr) return setAnalyticsArray(null);
        let updateArr = [];
        for(var i=0;i<arr.length;i+=chunks) {
            updateArr.push(arr.slice(i, i+chunks));
        }
        setAnalyticsArray(updateArr);
    }  
    
    const settings = {
        dots: false,
        infinite: false,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        adaptiveHeight: true
    }

    //handle selection of data-type(whether surveys, trivias etc...) of current project
    const handleSelectedAnalyticsType = (val) => {
        setAnalyticsType(val);
        if (window.innerWidth <= 770) updater(analyticsSelected[val], 2);
        else updater(analyticsSelected[val], 4);
    }
    
    //handle selection of a project from dropdown
    const handleAnalyticsSelect = (idx) => {
        setAnalyticsSelected(data[idx]);
        if (window.innerWidth <= 770) updater(data[idx][analyticsType], 2);
        else updater(data[idx][analyticsType], 4);
    }

    const handleResize = () => {
        if (window.innerWidth <= 770) updater(analyticsSelected[analyticsType], 2);
        else updater(analyticsSelected[analyticsType], 4);
    }

    useEffect(() => {
        window.addEventListener("resize", handleResize);
        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    

    const handleRightMove = () => {
        const nextSlide = slider+1;
        if(nextSlide < analyticsArray.length) {
            setSlider(nextSlide);
        }
    }

    const handleLeftMove = () => {
        const prevSlide = slider-1;
        if(prevSlide >= 0) {
            setSlider(prevSlide);
        }
    }

    const getWidth = (slideDiv, size) => {
        // const ele = document.getElementById("main-div");
        // if(divRef.current) {
            // console.log(ele.clientWidth);
            // if(slideDiv) return `${(ele.clientWidth)}px`;
            // else return `${100/size}%`
            if(!slideDiv) return `${size * (100)}%`;
            else return `${slider * (100/size)}%`
        // }
    }
    const handleButtonClick = () => {
        // navigate()
        return;
    }

    return (
        <div className="analyticsHome">
            <div className="analyticsHome_wrapper">
                <div className="analyticsHome_content">
                    <div className="analyticsHome_breadcrumb">
                        <BreadCrumb lists={["Analytics"]} />
                    </div>
                    <h1>Analytics</h1>
                    <span className="analyticsHome_big" style={{marginTop: "5px"}}>
                        Mine and visualize your data across all data sources
                    </span>
                    <div className="analyticsHome_main">
                        <div className="analyticsHome_main_content">
                            <div className="analyticsHome_main_top">
                                <div className="analytics_Name">
                                    <div className="analytics_name">
                                        <h1>{analyticsSelected.name}</h1>
                                        <div className="analyticsDropdown_toggler"
                                        onClick={() => setAnalyticsDropdown(!analyticsDropdown)}>
                                            <svg width="14" height="8" viewBox="0 0 14 8" 
                                            style={{transform: `rotate(${!analyticsDropdown?"180deg":"0deg"})`}}
                                            fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M1 7L7 1L13 7" stroke="#0060FF" 
                                                strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                            </svg>
                                        </div>
                                    </div>
                                    {analyticsDropdown &&
                                        <div className="analytics_absolute_dropdown"
                                        onMouseLeave={() => setAnalyticsDropdown(false)}>
                                            {data.map((val, idx) => (
                                                <div className="analytics_dropdown_list"
                                                key={`analytics-${idx}`}
                                                onClick={() => handleAnalyticsSelect(idx)}
                                                >{val.name}</div>
                                            ))}
                                        </div>
                                    }
                                </div>
                            </div>
                            <div className="analytics_routes_div">
                                {routes.map((val, idx) => (
                                    <div className="analytics_routes" 
                                    key={`analytics-routes-${idx}`}
                                    onClick={() => handleSelectedAnalyticsType(val)}
                                    style={{
                                        background: analyticsType===val ? "#DDE9F6" : "#F9F9F9", 
                                        color: analyticsType===val ? "#0076F7" : "#7D8083"
                                    }}>
                                        {val}
                                    </div>
                                ))}
                            </div>
                            <div className="analyticsHome_Main_display">
                                {!analyticsArray && <div className="AMD_no_content">
                                    <div className="AMD_no_content_div">
                                        <img src={noVal} />
                                        <span>{`No ${analyticsType} report to display`}</span>
                                    </div>
                                </div>}
                                {analyticsArray && <div className="AMD_content" ref={divRef} >
                                    {slider > 0 &&
                                        <div className="AMD_absolute_arrow left"
                                        onClick={handleLeftMove}>
                                            <svg width="14" height="8" viewBox="0 0 14 8" 
                                            style={{transform: `rotate(-90deg)`}}
                                            fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M1 7L7 1L13 7" stroke="#0060FF" 
                                                strokeWidth="2" strokeLinecap="round" 
                                                strokeLinejoin="round"/>
                                            </svg>
                                        </div>
                                    }
                                    <div className="AMD_content_main"
                                    style={{
                                        width: getWidth(0, analyticsArray.length),
                                        transform: `translateX(-${getWidth(1, analyticsArray.length)})`
                                    }}>
                                        {analyticsArray.map((Val, Idx) => (
                                            <ul className="AMD_ul" 
                                            key={`analytics_slides${Idx}`}
                                            id={`analytics_slide-${Idx}`}
                                            style={{width: `${100/analyticsArray.length}%`}}>
                                                {Val.map((val, idx) => (
                                                    <li className="AMD_li" key={`AMD_li${idx}`}>
                                                        <span>
                                                            {`${analyticsType.slice(0, analyticsType.length-1)} ${(analyticsArray[0].length*Idx)+1+idx}`}
                                                        </span>
                                                        <AnalyticsComponent
                                                            data={val}
                                                            type={analyticsType}
                                                        />
                                                    </li>
                                                ))}
                                            </ul>
                                        ))}
                                    </div>
                                    {slider < analyticsArray.length-1 &&
                                        <div className="AMD_absolute_arrow right" 
                                        onClick={handleRightMove}>
                                            <svg width="14" height="8" viewBox="0 0 14 8" 
                                            style={{transform: `rotate(90deg)`}}
                                            fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M1 7L7 1L13 7" stroke="#0060FF" 
                                                strokeWidth="2" strokeLinecap="round" 
                                                strokeLinejoin="round"/>
                                            </svg>
                                        </div>
                                    }
                                </div>}
                            </div>
                        </div>
                    </div>
                    <div className="create_report_container">
                        <div className="create_report_div">
                            <Button 
                            text={"Create report"}
                            handleButtonClick={handleButtonClick}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ClientAnalyticsHome;