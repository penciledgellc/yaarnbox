import React, { useRef, useState } from "react";
import "../create_project.css";
import letter from "../../../../../../assets/letter.png";
import { useNavigate } from "react-router-dom";
import useClickOutside from "../../../../../../hooks/useClickOutside";

const CreatePage2 = ({ updateCreateData, updateNextRoute }) => {

    const [listSelect, setListSelect] = useState(null);
    const [scratchListSelect, setScratchListSelect] = useState(null);
    const [showScratchOptions, setShowScratchOptions] = useState(null);
    const navigate = useNavigate();
    const scratchOptionsRef = useRef(null);
    const optionsBgOverlayRef = useRef(null);

    useClickOutside(scratchOptionsRef, () => {
        setShowScratchOptions(false);
        setListSelect(null);
    });

    const handleListSelect = (val, item) => {
        setListSelect(val);
        updateCreateData("sourceSelected", item)
        if (val === 1) return setShowScratchOptions(true);
        if(val===1) updateNextRoute("client/dashboard/projects/create/form");
        else updateNextRoute("client/dashboard/projects/create/3");
    }

    const addBorderOverlay = (elem) => elem.target.classList.add("unactive", "active");
    const removeBorderOverlay = (elem) => elem.target.classList.remove("unactive", "active");
    
    const handleScratchOptionsSelect = (elem, val, item) => {
        if((!optionsBgOverlayRef.current) || (!scratchOptionsRef.current)) return
        
        // disallow other selections if an item is already selected
        if (scratchListSelect) return

        let maxCount = 5;
        setScratchListSelect(val);
        updateCreateData("projectType", item);
        localStorage.setItem("projectType", item)

        const listOptions = Array.from(scratchOptionsRef.current.children).filter(elem => elem.tagName === "UL").map(node => Array.from(node.children)).flat();
        
        // show progress indicator while border animation runs
        listOptions.forEach(listItem => listItem.style.cursor = "progress");
        optionsBgOverlayRef.current.style.cursor = "progress";
        scratchOptionsRef.current.style.cursor = "progress";

        function animateBorderChange() {
            if (maxCount < 1) {
                if (item === "polls" || item === "trivias") {
                    let itemSingVal = item.slice(0, -1);
                    updateNextRoute(`/client/dashboard/projects/create/scratch${itemSingVal.slice(0, 1).toLocaleUpperCase() + itemSingVal.slice(1).toLocaleLowerCase()}Form`);
                    navigate(`/client/dashboard/projects/create/scratch${itemSingVal.slice(0, 1).toLocaleUpperCase() + itemSingVal.slice(1).toLocaleLowerCase()}Form`);
                    return
                }
                
                updateNextRoute("/client/dashboard/projects/create/form");
                navigate("/client/dashboard/projects/create/form");
                return;
            }

            maxCount -= 1;
            setTimeout(() => removeBorderOverlay(elem), 500);
            setTimeout(() => addBorderOverlay(elem), 700);

            setTimeout(() => animateBorderChange(), 500);
            
        }
        animateBorderChange()
        
    }

    return (
        <div className="report_content">
            <span className="report_big_txt">Create a data source</span>
            <span className="report_small_txt">
                Create an amazing form to collect data easily for surveys, quizes, polls and trivia
            </span>
            <ul className="report_content_lists">
                <li className="report_content_list"
                onClick={() => handleListSelect(1, "scratch")}
                style={{border: `1px solid ${listSelect==1?"blue":"#AAAAAA"}`}}>
                    <div>
                        <svg width="63" height="63" viewBox="0 0 63 63" 
                        fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M31.5 61V31.5M31.5 31.5V2M31.5 31.5H61M31.5 31.5H2" 
                            stroke="#0076F7" strokeWidth="4" strokeLinecap="round" 
                            strokeLinejoin="round"/>
                        </svg>
                        <span>Create</span>
                    </div>
                </li>
                {/* <li className="report_content_list"
                onClick={() => handleListSelect(2, "template")}
                style={{border: `1px solid ${listSelect==2?"blue":"#AAAAAA"}`}}>
                    <div>
                        <img src={letter} />
                        <span>Create from template</span>
                    </div>
                </li> */}
            </ul>
            
            {
                showScratchOptions && 
                <div className="scratch___Options__Overlay" ref={optionsBgOverlayRef}>
                    <div className="scratch__Options__Container" ref={scratchOptionsRef}>
                        <span className="report_big_txt">Select Project Type</span>
                        <span className="report_small_txt">What type of research project will you be working on?</span>
                    
                        <ul>
                            <li onClick={(elem) => handleScratchOptionsSelect(elem, 1, "surveys")} style={{ borderColor: scratchListSelect === 1 ? "blue" : "#D9D9D9"}}>Customer Surveys</li>
                            <li onClick={(elem) => handleScratchOptionsSelect(elem, 2, "polls")} style={{ borderColor: scratchListSelect === 2 ? "blue" : "#D9D9D9"}}>Yaarn Box Max Polls</li>
                            <li onClick={(elem) => handleScratchOptionsSelect(elem, 3, "questionnaire")} style={{ borderColor: scratchListSelect === 3 ? "blue" : "#D9D9D9"}}>Yaarn Box Max Questionnaire</li>
                            <li onClick={(elem) => handleScratchOptionsSelect(elem, 4, "trivias")} style={{ borderColor: scratchListSelect === 4 ? "blue" : "#D9D9D9"}}>Yaarn Box Max Trivia</li>
                        </ul>
                    </div>
                </div>
            }
        </div>
    )
}

export default CreatePage2;