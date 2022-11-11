import React, { useEffect, useState, useContext } from "react";
import "./ClientDashboardLayout.css";
import Header from "../../layout/header/header";
import Sidebar from "../../layout/sidebar/sidebar";
import { UserContext } from "../../context/UserContext";
// import Modal from "react-modal";
// Modal.setAppElement("#root");
import { useNavigate } from "react-router-dom";
import { getAllParticipantsProjects, getAllProjects, getAllTransactions, getAllUsers } from "../../services/adminService";

const ClientDashboardLayout = ({ children }) => {

    const [full, setFull] = useState(false);
    const toggleSidebar = () => {
        setFull(!full);
    }

    const navigate = useNavigate()
    const { userTokenDetails,
        setVerifiedAndConfiguredUsers,
        verifiedAndConfiguredUsers,
        setProjects,
        projects,
        transactions, setTransactions,
        participantsProjects, setParticipantsProjects
    } = useContext(UserContext)

    useEffect(() => {
        if ((userTokenDetails?.accountType === "new") ||
            (userTokenDetails?.accountType === "participant") ||
            (!userTokenDetails?.accountConfigured && userTokenDetails?.accountType !== "admin"))
            return navigate("/login")
    }, [])


    useEffect(() => {
        if (userTokenDetails?.accountType === "admin" && userTokenDetails?.token) {

            if (verifiedAndConfiguredUsers?.p?.length === 0 && verifiedAndConfiguredUsers?.c?.length === 0) {
                getAllUsers(userTokenDetails.token).then(res => {
                    console.log(res)
                    const participants = res.data.filter(user => user.accountType === "participant")
                    const clients = res.data.filter(user => user.accountType === "client")
                    setVerifiedAndConfiguredUsers({ p: participants ? participants : [], c: clients ? clients : [] })
                }).catch(console.log)
            }

            if (projects?.length === 0) {
                getAllProjects(userTokenDetails.token).then(res => {
                    console.log(res);
                    setProjects(res.data)
                }).catch(console.log)
            }
        }


        if (transactions?.length === 0) {
            getAllTransactions(userTokenDetails.token).then(res => {
                console.log(res)
                setTransactions(res.data)
            }).catch(console.log)
        }

        if (participantsProjects?.length === 0) {
            getAllParticipantsProjects(userTokenDetails?.token).then(res => {
                console.log(res)
                setParticipantsProjects(res.data)
            }).catch(console.log)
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