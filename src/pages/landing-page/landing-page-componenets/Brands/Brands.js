import React, { useState, useEffect, useRef } from "react";
import "./Brands.css";
import "../../LandingPage.css";
import Slider from "react-slick";
import coke from "../../../../assets/coke.png";
import multichoice from "../../../../assets/multichoice.png";
import mckinsey from "../../../../assets/mckinsey.png";
import arla from "../../../../assets/arla.png";
import alat from "../../../../assets/alat.png";
import diageo from "../../../../assets/diageo.png";
import insight from "../../../../assets/insight.png";
import jotna from "../../../../assets/jotna.png";
import kpmg from "../../../../assets/kpmg.png";

const Brands = () => {
    const [allowSlider, setAllowSlider] = useState(window.innerWidth <= 770);
    const slider = useRef(null);
    const images = [coke,multichoice,mckinsey,arla,alat,diageo,insight,jotna,kpmg];

    const handleResize = () => {
        if(window.innerWidth <= 770) setAllowSlider(true);
        else setAllowSlider(false);
    }
    useEffect(() => {
        window.addEventListener("resize", handleResize);
        return () => {
            window.removeEventListener("resize", handleResize);
        }
    }, []);

    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        arrows: false,
        slidesToShow: 5,
        responsive: [
            {
                breakpoint: 770,
                settings: {
                    slidesToShow: 5,
                    slidesToScroll: 1,
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1
                }
            }
        ],
    }

    const handleRight = () => {
        if(slider.current) {
            slider.current.slickNext();
        }
    }
    const handleLeft = () => {
        if(slider.current) {
            slider.current.slickPrev();
        }
    }
    return (
        <div className="LP_Brands">
            <div className="LP_Brands_content">
                <span className="LP_small_thick" style={{color:"black", textAlign: "center"}}>
                    Over 1k+ market research projects done by global brands
                </span>
                <div className="Brands_lists_div">
                    <div className="Brands_arrow left"
                    onClick={handleLeft}>{"<"}</div>
                    <div className="Brands_lists">
                        {!allowSlider &&
                            (images.map((val, idx) => (
                                <div className="Brands_list" 
                                key={idx} id={`brands-${idx}`}>
                                    <img src={val} />
                                </div>
                            )))
                        }
                        {allowSlider && 
                            <Slider ref={slider} {...settings}>
                                {images.map((val, idx) => (
                                    <div className="Slider_Brands_list" key={idx}
                                    id={`slider-brand-list-${idx}`}>
                                        <img src={val} />
                                    </div>
                                ))}
                            </Slider>
                        }
                    </div>
                    <div className="Brands_arrow right"
                    onClick={handleRight}>{">"}</div>
                </div>
            </div>
        </div>
    )
}

export default Brands;