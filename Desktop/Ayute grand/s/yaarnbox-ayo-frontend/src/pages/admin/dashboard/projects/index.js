import React, { useContext, useEffect, useState } from 'react';
import ClientDashboardLayout from '../../../../components/client/ClientDashboardLayout';
import { UserContext } from '../../../../context/UserContext';
import usePagination from '../../../../hooks/usePagination';
import PaginateButton from '../../../User/Wallet/PaginateButton';
import { useLocation } from "react-router-dom";
import { toast } from "react-toastify";

const ViewProjects = ({ full }) => {
    const rowsPerPage = 20;
    const { projects } = useContext(UserContext)
    const [page, setPage] = useState(1)
    const [data, setData] = useState([])

    const { search } = useLocation()
    const owner = new URLSearchParams(search).get("owner");

    useEffect(() => {
        if (!owner) {
            setData(projects)
        }
        else {
            const user_projects = projects?.filter(p => p.owner?.user?.email === owner)
            setData(user_projects?.length === 0 ? [] : user_projects)
        }
    }, [projects?.length])



    const { slice, range } = usePagination(data, page, rowsPerPage)


    return (
        <>
            <ClientDashboardLayout>
                <div className={full ? "dash_home" : "dash_home_full"}>
                    <div className="dash_home_wrapper">
                        <div className="dash_home_content">
                            <h1>All Projects</h1>
                            {/* <span className="big_span" style={{ marginTop: "5px" }}>
                                Good {greeting}, see how your research is doing
                            </span> */}
                            <div className="dash_home_nocontent">
                                <div className="dash_main_contents">
                                    <div className="dash_home_withcontents" style={{ overflowX: "scroll" }}>

                                            {data.length === 0 &&<div style={{ textAlign: "center",fontSize:"1.5rem" }}><span>No Projects</span></div>}
                                    {data.length >0 && <table>
                                            <thead>
                                                <tr>
                                                    <th>Title</th>
                                                    <th>Goal</th>
                                                    <th>Research Type</th>
                                                    <th>Owner's Name</th>
                                                    <th>Owner's Email</th>
                                                    <th>Date Created</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {slice.map((h, idx) => (
                                                    <tr key={idx}>
                                                        <td>{h.title}</td>
                                                        <td dangerouslySetInnerHTML={{ __html: h.goal }}></td>
                                                        <td>{h.researchType}</td>
                                                        <td>{h.owner?.user?.name}</td>
                                                        <td>{h.owner?.user?.email}</td>
                                                        <td>{h.createdAt?.substring(0,10)}</td>
                                                    </tr>
                                                ))}

                                            </tbody>
                                        </table>}

                                        <br />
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

export default ViewProjects;