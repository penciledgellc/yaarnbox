import React, { useState, useEffect, useRef } from "react";
import "./Testimonials.css";
import "../../LandingPage.css";
import Slider from "react-slick";
import ibukun from "../../../../assets/ibukun_new.png";
// import mruyi from "../../../../assets/mr_uyi.png";
// import oluseyi from "../../../../assets/Oluseyi.png";
// import lady from "../../../../assets/Lady.png";
// import paul from "../../../../assets/Paul.png";
import arla from "../../../../assets/arla-logo.png";
import godrej from "../../../../assets/godrej.png";
import lafarge from "../../../../assets/lafarge.png";
import nigerianBreweries from "../../../../assets/nigerian-breweries-plc.svg";
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const Testimonials = () => {

    const [navOne, setNavOne] = useState(null);
    const [navTwo, setNavTwo] = useState(null);
    const slider1 = useRef(null);
    const slider2 = useRef(null);
    useEffect(() => {
        setNavOne(slider1.current);
        setNavTwo(slider2.current);
    }, []);

    const images = [
        arla,
        godrej,
        lafarge,
        nigerianBreweries,
    ]
    const list = [
        // {
        //     text: "Pierrine Consulting is truly an effective partner helping us develop our innovation strategy. They are professional, creative, and always go beyond the call of duty.",
        //     name: "Client",
        //     job: "- ARLA"
        // },
        {
            text: "A highly qualified, tech-savvy and professional team that consistently displays innovative thinking and creativity in solving our business issues.",
            name: "Client",
            job: "- Godrej"
        },
        // {
        //     text: "Pierrine Consulting is a versatile business development company with a good understanding of the Nigerian business environment. They supported us with their expertise when we started the Road Segment and they have been giving us business development support when we need it.",
        //     name: "Client",
        //     job: "- Lafarge Africa"
        // },
        // {
        //     text: "Pierrine Consulting is engaging, creative and cutting edge. It has been a pleasure working with them, they always deliver excellent actionable insights.",
        //     name: "Client",
        //     job: "- Nigerian Breweries"
        // },
    ]

    const settings = {
        slidesToShow: 4,
        dots: false,
        centerMode: true,
        infinite: true,
        centerPadding: "80px",
        speed: 500,
        swipeToSlide: true,
        focusOnSelect: true,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    dots: false,
                    centerMode: true,
                    infinite: true,
                    centerPadding: "80px",
                    speed: 500,
                    swipeToSlide: true,
                    focusOnSelect: true,
                }
            },
            {
                breakpoint: 770,
                settings: {
                    slidesToShow: 3,
                    className: "center",
                    dots: false,
                    centerMode: true,
                    infinite: true,
                    centerPadding: "50px",
                    speed: 500,
                    swipeToSlide: true,
                    focusOnSelect: true,
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    dots: false,
                    speed: 500,
                    swipeToSlide: true,
                    focusOnSelect: true,
                    centerPadding: "0px",
                    slidesToScroll: 1,
                    centerMode: false,
                    arrows: true,
                }
            }
        ]
    }
    const handleNext = () => {
        if(slider2.current) {
            slider2.current.slickNext();
        }
    }
    const handlePrev = () => {
        if(slider2.current) {
            slider2.current.slickPrev();
        }
    }

    return (
        <div className="LP_Testimonials">
            <div className="LP_Testimonials_content">
                <span className="LP_heading" style={{textAlign: "center"}}>Testimonials</span>
                <div className="LP_Testimonials_top">
                    <Slider
                    asNavFor={navTwo}
                    ref={slider1}
                    slidesToShow={1}
                    >
                        {list.map((val, idx) => (
                            <div className="Testimonial_txt_container"
                            key={idx}>
                                <div className="TTC_txt_top">
                                    <span className="testimonial_txt">{val.text}</span>
                                </div>
                                <div className="TTC_txt_base">
                                    <span className="testimonial_name">{val.name}</span>
                                    <span className="testimonial_job">{val.job}</span>
                                </div>
                            </div>
                        ))}
                    </Slider>
                </div>
                <div className="LP_Testimonials_base">
                    <div className="testimonial_slider left"
                    onClick={handlePrev}>{"<"}</div>
                    <Slider
                    asNavFor={navOne}
                    ref={slider2}
                    {...settings}
                    >
                        {React.Children.toArray(images.map((val, idx) => {
                            return <div className="Testimonials_img_container">
                                <img src={val} alt="" />
                            </div>
                        }))}
                    </Slider>
                    <div className="testimonial_slider right"
                    onClick={handleNext}>{">"}</div>
                </div>
            </div>
        </div>
    )
}

export default Testimonials;