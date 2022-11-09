import React, { useEffect, useState, useContext } from "react";
import "./ClientDashboardLayout.css";
import Header from "../../layout/header/header";
import Sidebar from "../../layout/sidebar/sidebar";
import { UserContext } from "../../context/UserContext";
// import Modal from "react-modal";
// Modal.setAppElement("#root");
import { useNavigate } from "react-router-dom";
import { getAllUsers } from "../../services/adminService";

const ClientDashboardLayout = ({ children }) => {

    const [full, setFull] = useState(false);
    const toggleSidebar = () => {
        setFull(!full);
    }

    const navigate = useNavigate()
    const { userTokenDetails, setVerifiedAndConfiguredUsers } = useContext(UserContext)

    useEffect(() => {
        if (userTokenDetails?.accountType === "new" ||
            userTokenDetails?.accountType === "participant" ||
            !userTokenDetails?.accountConfigured && userTokenDetails?.accountType !== "admin")
            return navigate("/login")
    }, [])


    useEffect(() => {
        if (userTokenDetails?.accountType === "admin" && userTokenDetails?.token) {
            getAllUsers(userTokenDetails.token).then(res => {
                console.log(res)
                const participants = res.data.filter(user => user.accountType === "participant")
                const clients = res.data.filter(user => user.accountType === "client")
                setVerifiedAndConfiguredUsers({ p: participants ? participants : [], c: clients ? clients : [] })
            }).catch(err => {
                console.log(err)
            })
        }
    }, [])


    return (
        <div className="dashboard">
            <Header toggleSidebar={toggleSidebar} full={full} />
            <div className="dashboard_contents">
                <Sidebar full={full} />
                {/* <Routes>
                    <Route path="/" element={<DashboardHome full={full} />} />
                    <Route path="/projects/*" element={<Projects full={full} />} />
                    <Route path="/video-conference" element={<VC />} />
                    <Route path="/settings/*" element={<Settings full={full} />} />
                </Routes> */}

                {children}
            </div>
        </div>
    )
}

export default ClientDashboardLayout;