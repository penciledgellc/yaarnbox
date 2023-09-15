import React, { useState, useRef } from "react";
import "./Presentation.css";
import logo from "../../assets/yaarnbox-dark.png";
import penciledgeLogo from "../../assets/mobile-logo-penciledge.png";
import insightlicsLogo from "../../assets/Insightlics.svg";
import ReportsPresentation from "../../components/ReportsFileLayout/reportsFile";

const Presentation = () => {

    const [fullScreen, setFullScreen] = useState(false);
    const screenRef = useRef(null);

    const handleFullScreen = () => {
        if(screenRef.current) {
            console.log(screenRef.current)
            if(fullScreen) {
                if(document.exitFullscreen) document.exitFullscreen();
                else if(document.webkitExitFullscreen) document.webkitExitFullscreen();
                else if(document.msExitFullscreen) document.msExitFullscreen();
            } else {
                if(screenRef.current.requestFullscreen) screenRef.current.requestFullscreen();
                else if(screenRef.current.webkitRequestFullscreen) screenRef.current.webkitRequestFullscreen();
                else if(screenRef.current.msRequestFullscreen) screenRef.current.msRequestFullscreen();
            }
        }
        setFullScreen(!fullScreen);
    }
    return (
        <div className="Presentation" ref={screenRef}>
            <div className="Presentation_top">
                <div className="message">
                    <img src={insightlicsLogo} style={{ width: '18rem' }} />
                </div>
                <div className="avatar">
                    <span>Full Screen</span>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"
                    onClick={handleFullScreen}>
                    <path d="M3.5 2C3.10218 2 2.72064 2.15804 2.43934 2.43934C2.15804 2.72064 2 3.10218 2 3.5V7C2 7.26522 1.89464 7.51957 1.70711 7.70711C1.51957 7.89464 1.26522 8 1 8C0.734784 8 0.48043 7.89464 0.292893 7.70711C0.105357 7.51957 0 7.26522 0 7V3.5C0 1.568 1.568 0 3.5 0H7C7.26522 0 7.51957 0.105357 7.70711 0.292893C7.89464 0.48043 8 0.734784 8 1C8 1.26522 7.89464 1.51957 7.70711 1.70711C7.51957 1.89464 7.26522 2 7 2H3.5ZM16 1C16 0.734784 16.1054 0.48043 16.2929 0.292893C16.4804 0.105357 16.7348 0 17 0H20.5C22.432 0 24 1.568 24 3.5V7C24 7.26522 23.8946 7.51957 23.7071 7.70711C23.5196 7.89464 23.2652 8 23 8C22.7348 8 22.4804 7.89464 22.2929 7.70711C22.1054 7.51957 22 7.26522 22 7V3.5C22 3.10218 21.842 2.72064 21.5607 2.43934C21.2794 2.15804 20.8978 2 20.5 2H17C16.7348 2 16.4804 1.89464 16.2929 1.70711C16.1054 1.51957 16 1.26522 16 1ZM1 16C1.26522 16 1.51957 16.1054 1.70711 16.2929C1.89464 16.4804 2 16.7348 2 17V20.5C2 21.328 2.672 22 3.5 22H7C7.26522 22 7.51957 22.1054 7.70711 22.2929C7.89464 22.4804 8 22.7348 8 23C8 23.2652 7.89464 23.5196 7.70711 23.7071C7.51957 23.8946 7.26522 24 7 24H3.5C2.57174 24 1.6815 23.6313 1.02513 22.9749C0.368749 22.3185 0 21.4283 0 20.5V17C0 16.7348 0.105357 16.4804 0.292893 16.2929C0.48043 16.1054 0.734784 16 1 16ZM23 16C23.2652 16 23.5196 16.1054 23.7071 16.2929C23.8946 16.4804 24 16.7348 24 17V20.5C24 21.4283 23.6313 22.3185 22.9749 22.9749C22.3185 23.6313 21.4283 24 20.5 24H17C16.7348 24 16.4804 23.8946 16.2929 23.7071C16.1054 23.5196 16 23.2652 16 23C16 22.7348 16.1054 22.4804 16.2929 22.2929C16.4804 22.1054 16.7348 22 17 22H20.5C20.8978 22 21.2794 21.842 21.5607 21.5607C21.842 21.2794 22 20.8978 22 20.5V17C22 16.7348 22.1054 16.4804 22.2929 16.2929C22.4804 16.1054 22.7348 16 23 16Z" fill="black"/>
                    </svg>
                </div>
            </div>
            <div className="Presentation_main">
                <div className="Presentation_main_content">
                    <ReportsPresentation full={false} hidePublishButton={true} />
                    {/* <span className="bold">
                        Your Presentation
                    </span>
                    <div className="PMC_main"></div> */}
                </div>
            </div>
        </div>
    )
}

export default Presentation;