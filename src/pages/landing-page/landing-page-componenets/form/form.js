import React, { useState } from "react";
import { toast } from "react-toastify";
import { bookingDemo } from "../../../../services/userService";
import "./form.css";

const LandingPageForm = () => {

    const [data, setData] = useState({
        last_name:"",
        first_name:"",
        email:"",
        company:"",
        message:"",
        phone:""
    });

    const handleChange = (e) => {
        setData({
            ...data,
            [e.target.name]: e.target.value
        })
    }

    const [loading,setLoading] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true)
        if(!data.first_name || 
            !data.last_name ||
             !data.email ||
              !data.company ||
              !data.phone||
              !data.message
              ) {
                setLoading(false)
                return toast.info('All fields are required!')
              }

              bookingDemo(data).then(res=>{
                setLoading(false)
                toast.success(res.data)
                setData({
                    last_name:"",
                    first_name:"",
                    email:"",
                    company:"",
                    message:"",
                    phone:""
                })
              }).catch(err=>{
                console.log(err)
                setLoading(false)
                toast.info(err.response.data)
              })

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
                        value={data.first_name}
                        onChange={handleChange}
                        required
                        />
                    </div>
                    <div className="LP_input_field">
                        <input 
                        type="text"
                        name="last_name"
                        placeholder="Last Name*" 
                        value={data.last_name}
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
                        value={data.email}
                        required
                        />
                    </div>
                    <div className="LP_input_field">
                        <input 
                        type="number"
                        name="phone"
                        value={data.phone}
                        placeholder="Phone Number (with dialling code)" 
                        onChange={handleChange}
                        required
                        />
                    </div>
                </div>
                <div className="LP_input_field">
                    <input 
                    type="text"
                    name="company"
                    value={data.company}
                    placeholder="Company Name*" 
                    onChange={handleChange}
                    required
                    />
                </div>
                <div className="LP_input_field">
                    <textarea
                    type="text"
                    name="message"
                    value={data.message}
                    placeholder="Message" 
                    onChange={handleChange}
                    />
                </div>
                <div className="form_submit">
                    <input type="submit" value={loading?"Please wait...":"Book a demo"} />
                </div>
            </form>
        </div>
    )
}

export default LandingPageForm;