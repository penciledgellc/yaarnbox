import React from "react";
import "./Base.css";
import BaseOne from "./Base1";
import BaseTwo from "./Base2";
import Footer from "./Footer";

const Base = () => {

    return (
        <div className="LP_Base">
            <BaseOne />
            <BaseTwo />
            <Footer />
        </div>
    )
}

export default Base;