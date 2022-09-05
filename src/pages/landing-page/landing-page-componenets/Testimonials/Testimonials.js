import React, { useState, useEffect, useRef } from "react";
import "./Testimonials.css";
import "../../LandingPage.css";
import Slider from "react-slick";
import ibukun from "../../../../assets/ibukun_new.png";
import mruyi from "../../../../assets/mr_uyi.png";
import oluseyi from "../../../../assets/Oluseyi.png";
import lady from "../../../../assets/Lady.png";
import paul from "../../../../assets/Paul.png";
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
    const images = [ibukun,mruyi,oluseyi,lady,paul,ibukun];

    const list = [
        {
            text: "Vivamus sit amet interdum elit. Proin lacinia erat ac velit tempus auctor. Interdum et malesuada fames ac ante ipsum primis in faucibus. Aliquam nec ex aliquet.",
            name: "Ibukun",
            job: "Founder - XYZ"
        },
        {
            text: "Vivamus sit amet interdum elit. Proin lacinia erat ac velit tempus auctor. Interdum et malesuada fames ac ante ipsum primis in faucibus. Aliquam nec ex aliquet.",
            name: "Mr Uyi",
            job: "Founder - XYZ"
        },
        {
            text: "Vivamus sit amet interdum elit. Proin lacinia erat ac velit tempus auctor. Interdum et malesuada fames ac ante ipsum primis in faucibus. Aliquam nec ex aliquet.",
            name: "Oluseyi",
            job: "Founder - XYZ"
        },
        {
            text: "Vivamus sit amet interdum elit. Proin lacinia erat ac velit tempus auctor. Interdum et malesuada fames ac ante ipsum primis in faucibus. Aliquam nec ex aliquet.",
            name: "Grace",
            job: "Founder - XYZ"
        },
        {
            text: "Vivamus sit amet interdum elit. Proin lacinia erat ac velit tempus auctor. Interdum et malesuada fames ac ante ipsum primis in faucibus. Aliquam nec ex aliquet.",
            name: "Paul",
            job: "Founder - XYZ"
        },
        {
            text: "Vivamus sit amet interdum elit. Proin lacinia erat ac velit tempus auctor. Interdum et malesuada fames ac ante ipsum primis in faucibus. Aliquam nec ex aliquet.",
            name: "Ibukun",
            job: "Founder - XYZ"
        }
    ]

    const settings = {
        slidesToShow: 5,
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
                        {images.map((val, idx) => (
                            <div className="Testimonials_img_container" key={idx}>
                                <img src={val} />
                            </div>
                        ))}
                    </Slider>
                    <div className="testimonial_slider right"
                    onClick={handleNext}>{">"}</div>
                </div>
            </div>
        </div>
    )
}

export default Testimonials;