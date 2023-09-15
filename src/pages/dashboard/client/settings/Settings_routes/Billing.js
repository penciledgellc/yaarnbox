import React, { useState, useContext, useEffect,useRef } from "react";
import "./Settings_routes.css";
import { UserContext } from "../../../../../context/UserContext";
import { useFlutterwave, closePaymentModal } from 'flutterwave-react-v3';
import { makeSubscription, subscribeStatus } from "../../../../../services/userService";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { setBillAmount } from "../../../../../store/billing";
import { useNavigate } from "react-router-dom";

const Billing = ({ handleChange }) => {

    const { user: userInfo, userTokenDetails } = useContext(UserContext)
    const [billingType, setBillingType] = useState(null);
    const [currentPlan, setCurrenPlan] = useState({ isPaid: false, chargeType: "", paymentPlan: "" })
   const amount = useRef(0)
   const navigate = useNavigate()

    useEffect(() => {
        if (userTokenDetails?.token) {
            subscribeStatus(userTokenDetails?.token).then(res => {
                console.log(res)
                if (res.data.isPaid) {
                    setCurrenPlan(res.data)
                }
            }).catch(err => {
                console.log(err)
            })
        }
    }, [])

    useEffect(()=>{
        if(userTokenDetails?.user && userTokenDetails?.accountType==="client") return navigate("/client/dashboard/settings")
    },[])


    const handleBilling = (val) => {
        setBillingType(val);
        handleChange("billing_type", val);
    }
    const svg =
        <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12.5" cy="12.5" r="12.5" fill="#0076F7" />
            <path d="M10.6071 13.7977L10.625 13.8169L10.6429 13.7977L17.6769 6.25228C17.9601 5.94846 18.4186 5.94846 18.7018 6.25228L19.7625 7.39007C20.0466 7.69487 20.0466 8.18973 19.7625 8.49456L11.1375 17.7467C10.8542 18.0506 10.3958 18.0506 10.1125 17.7467L5.23752 12.5172C4.95338 12.2124 4.95338 11.7176 5.23752 11.4127L6.29815 10.275L6.2803 10.2583L6.29816 10.275C6.58138 9.9711 7.03988 9.9711 7.3231 10.275L7.34096 10.2583L7.3231 10.275L10.6071 13.7977Z"
                fill="white" stroke="#0076F7" strokeWidth="0.0488281" />
        </svg>

    const billing = [
        {
            id: 1,
            type: "Basic",
            price: "1,000",
            amount: 1000,
            packages: [
                "Create up to 5 Chat room Projects",
                "Word Cloud",
                "Audio to Text",
                "1(one) Admin",
                "Create up to 5 Surveys with 100 participants",
                "Create up to 5 polls with 100 participants",
                "Data Analytics like Frequency Table",
                "Export Data in XLSX format only",
                "Export Report in PDF format",
                "Have Charts"
            ]
        },
        {
            id: 2,
            type: "Premium",
            price: "2,000",
            amount: 2000,
            packages: [
                "Create up to 10 Chat room Projects",
                "Word Cloud Integration",
                "Audio to Text",
                "3(three) Admins",
                "Create up to 10 Surveys with 500 participants",
                "Create up to 30 polls with 500 participants",
                "Data Analytics like Basic Tabulation",
                "Export Data in XLSX, CSV, Sav format",
                "Export Report in PDF and Powerpoint format",
                "Have Charts"
            ]
        },
        {
            id: 3,
            type: "Enterprise",
            price: "3,000",
            amount: 3000,
            packages: [
                "Create up to 15 Chat room Projects",
                "Word Cloud Integration",
                "Audio to Text",
                "6(six) Admin",
                "Create up to 50 Surveys with 1000 participants",
                "Create up to 50 polls with 1000 participants",
                "Data Analytics- Tabulation and Advanced Analytics",
                "Export Data in XLSX format only",
                "Export Report in PDF and Powerpoint,with link to report",
                "Have Charts"
            ]
        }
    ]
    const [pricingType, setPricingType] = useState("monthly");
    // const {billingAmount} = useSelector(state=>state.billing);
    // const dispatch = useDispatch()
    
   // const amount =  Number(localStorage.getItem("yaarnBoxPrice"))

    const config = {
        public_key: 'FLWPUBK_TEST-fd2c6907917d37d79df1b345302e711f-X',
        tx_ref: Date.now(),
        amount:0,
        currency: 'NGN',
        payment_options: "card",
        customer: {
            email: userInfo?.user?.email,
            name: userInfo?.user?.name,
        },
        customizations: {
            title: 'Subscription to insightlics',
            logo: 'https://netgro.co/img/yaarnbox-logo.png',
        },
    };

    const handleFlutterPayment = useFlutterwave(config);
    const [loading,setLoading] = useState(false)

    const handlePayment =  (paymentPlan, plan_amount) => {
        setLoading(true)
        const ten_percent = plan_amount * 10 / 100;
        const new_amount = currentPlan.isPaid ? plan_amount - ten_percent : plan_amount
  amount.current = new_amount
   config.amount = new_amount;
     if(amount.current===new_amount){
        handleFlutterPayment({
            callback: (response) => {
                console.log(response);
                if (response.status === "successful") {
                    makeSubscription({
                        amount:new_amount, paymentPlan
                    }, userTokenDetails?.token).then(res => {
                        toast.success('Payment was successfull!')
                        setLoading(false)
                        setCurrenPlan(res.data)
                    }).catch(err => {
                        toast.error(err.response.data)
                        console.log(err)
                        setLoading(false)
                    })
                }else{
                    setLoading(false)
                }
                closePaymentModal() // this will close the modal programmatically
            },
            onClose: () => { }
        })}
        setLoading(false)
    }

    // const handleButtonClick = (paymentPlan,plan_amount) => {
       
    //     handlePayment(paymentPlan, new_amount)
    //     console.log(amount)
    // }








    return (
        <>
            {/* <h2>Billing information</h2> */}
            <div className="Billing">
                <br />
                <div className="Billing_wrapper">
                    <div className="Billing_head">Billing Information</div>
                    {/* <div className="LPP_top">
                        <div className="LPP_top_content">
                            <span
                                style={{ color: pricingType === "monthly" ? "#0076F7" : "black" }}
                            >Billed Monthly</span>
                            <div className="LPP_toggle" style={{ marginLeft: "15px" }}
                                onClick={
                                    () => setPricingType(pricingType === "monthly" ? "yearly" : "monthly")
                                }>
                                <div className="LPP_toggle_bar"
                                    style={{
                                        transform: `translateX(${pricingType === "monthly" ? "3px" : "37px"})`
                                    }}
                                ></div>
                            </div>
                            <span
                                style={{ marginLeft: "15px", color: pricingType === "yearly" ? "#0076F7" : "black" }}>
                                Billed Yearly {"(save 15%)"}</span>
                        </div>
                    </div> */}
                    <ul className="Billing_lists">
                        {billing.map((Val, Idx) => (
                            <li className={`Billing_list${billingType === Val.type}`} key={Idx}
                            // onClick={() => handleBilling(Val.type)}
                            >
                                <div className="Billing_list_contents">
                                    <h1>{Val.type}</h1>
                                    <div className="Billing_contents">
                                        {Val.packages.map((val, idx) => (
                                            <div className="Billing_list_div" key={"package" + idx}>
                                                {svg}
                                                <span>{val}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="Billing_list_base">
                                        <div className="Billing_price">
                                            <div className="price">&#8358;{Val.price}</div>
                                            <div style={{ background: Val.type.toLowerCase() === currentPlan.paymentPlan && "#a0aec0" }} className="price_select_onboarding" 
                                            onClick={
                                                Val.type.toLowerCase() !== currentPlan.paymentPlan ?
                                                    () => handlePayment(Val.type.toLowerCase(),Val.amount) : loading ? () => { } : ()=>{}
                                            }>{Val.type.toLowerCase() === currentPlan.paymentPlan ? 'Current Plan' : !currentPlan.isPaid ? 'Choose' : 'Upgrade'}</div>
                                        </div>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </>
    )
}

export default Billing;