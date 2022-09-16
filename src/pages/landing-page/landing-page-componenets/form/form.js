import React, { useState } from "react";
import "./form.css";

const LandingPageForm = () => {

    const [data, setData] = useState({});

    const handleChange = (e) => {
        setData({
            ...data,
            [e.name]: e.target.value
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault();
    }

    return (
        <div className="LP_form">
            <form onSubmit={handleSubmit}>
                <div className="flex_form">
                    <div className="LP_input_field">
                        <input 
                        type="text"
                        name="first_name"
                        placeholder="First Name*" 
                        onChange={handleChange}
                        required
                        />
                    </div>
                    <div className="LP_input_field">
                        <input 
                        type="text"
                        name="last_name"
                        placeholder="Last Name*" 
                        onChange={handleChange}
                        required
                        />
                    </div>
                </div>
                <div className="flex_form">
                    <div className="LP_input_field">
                        <input 
                        type="text"
                        name="email"
                        placeholder="Work Email*" 
                        onChange={handleChange}
                        required
                        />
                    </div>
                    <div className="LP_input_field">
                        <input 
                        type="number"
                        name="phone_number"
                        placeholder="Phone Number (with daily code)" 
                        onChange={handleChange}
                        required
                        />
                    </div>
                </div>
                <div className="LP_input_field">
                    <input 
                    type="text"
                    name="company_name"
                    placeholder="Company Name*" 
                    onChange={handleChange}
                    required
                    />
                </div>
                <div className="LP_input_field">
                    <textarea
                    type="text"
                    name="message"
                    placeholder="Message" 
                    onChange={handleChange}
                    />
                </div>
                <div className="form_submit">
                    <input type="submit" value="Book a demo" />
                </div>
            </form>
        </div>
    )
}

export default LandingPageForm;