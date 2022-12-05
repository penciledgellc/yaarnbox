import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ClientDashboardLayout from '../../../../components/client/ClientDashboardLayout';
import { UserContext } from '../../../../context/UserContext';
import usePagination from '../../../../hooks/usePagination';
import PaginateButton from '../../../User/Wallet/PaginateButton';
import "./index.css";


const ViewClients = ({ full }) => {
    const rowsPerPage = 20;
    const { verifiedAndConfiguredUsers } = useContext(UserContext)
    const [page, setPage] = useState(1)
    const { slice, range } = usePagination(verifiedAndConfiguredUsers?.c, page, rowsPerPage)
    const navigate = useNavigate();
    return (
        <>
            <ClientDashboardLayout>
                <div className={full ? "dash_home" : "dash_home_full"}>
                    <div className="dash_home_wrapper">
                        <div className="dash_home_content">
                            <h1>All active clients</h1>
                            {/* <span className="big_span" style={{ marginTop: "5px" }}>
                                Good {greeting}, see how your research is doing
                            </span> */}
                            <div className="dash_home_nocontent">
                                <div className="dash_main_contents">
                                    <div className="dash_home_withcontents" style={{overflowX:"scroll"}}>

                                        <table>
                                            <thead>
                                                <tr>
                                                    <th>Name</th>
                                                    <th>Email</th>
                                                    <th>Plan</th>
                                                    <th></th>
                                                </tr>
                                            </thead>

                                            <tbody>
                                                {slice.map((h, idx) => (
                                                    <tr key={idx}>
                                                        <td>{h.name}</td>
                                                        <td>{h.email}</td>
                                                        <td>{h.paymentPlan?h.paymentPlan:"N/A"}</td>
                                                        <td>
                                                            <button className='clients-projects-button' onClick={()=>navigate(`/pc/admin/dashboard/view-projects?owner=${h.email}`)}>Projects</button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>

<br/>
                                        <PaginateButton
                                            range={range}
                                            slice={slice}
                                            setPage={setPage}
                                            page={page}
                                        />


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

export default ViewClients;