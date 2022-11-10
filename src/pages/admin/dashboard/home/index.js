import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import ClientDashboardLayout from '../../../../components/client/ClientDashboardLayout';
import { UserContext } from '../../../../context/UserContext';

const AdminDasboardHomePage = ({ full }) => {
    const val = ["morning", "afternoon", "evening", "night"];
    const getGreeting = () => {
        const hr = new Date().getHours();
        if (hr < 12) return 0;
        else if (hr >= 12 && hr < 17) return 1;
        else if (hr >= 17 && hr < 21) return 2;
        else return 3;
    }
    const greeting = val[getGreeting()];
    const { user,verifiedAndConfiguredUsers,projects} = useContext(UserContext)

    const data = [
{title:"Clients",number:verifiedAndConfiguredUsers?.c?.length,link:"/pc/admin/dashboard/view-clients"},
{title:"Participants",number:verifiedAndConfiguredUsers?.p?.length,link:"/pc/admin/dashboard/view-participants"},
{title:"Projects",number:projects?.length,link:"/pc/admin/dashboard/view-projects"}
    ]

    const navigate = useNavigate()

    return (
        <>
            <ClientDashboardLayout>
                <div className={full ? "dash_home" : "dash_home_full"}>
                    <div className="dash_home_wrapper">
                        <div className="dash_home_content">
                            <h1>Hi, {user.name ? user.name : "Admin"} 👋🏼</h1>
                            <span className="big_span" style={{ marginTop: "5px" }}>
                                Good {greeting}, welcome to Yaarnbox Max Dashboard
                            </span>
                            <div className="dash_home_nocontent">
                                <div className="dash_main_contents">
                                    <div className="dash_home_withcontents">


                                        <div className="WT_scroll">
                                            <ul className="withcontents_main">
                                                {data.map((value, idx) => (
                                                    <>
                                                        <li key={idx}>
                                                        <div className="PCs_container">
            <div className="PCs_content">
                <span className="PCs_big">{value.title}</span>
                <span className="PCs_small">{value.number}</span>
               
                <div className="PCs_button"  onClick={() => navigate(value.title !== "Projects" ? value.link:"#")}>
                 View All
                </div>
            </div>
        </div>

                                                        </li>
                                                    </>
                                                ))}
                                            </ul>
                                        </div>


                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </ClientDashboardLayout>
        </>
    );
}

export default AdminDasboardHomePage;