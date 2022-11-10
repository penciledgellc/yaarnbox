import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import ClientDashboardLayout from '../../../../components/client/ClientDashboardLayout';
import { UserContext } from '../../../../context/UserContext';
import usePagination from '../../../../hooks/usePagination';
import PaginateButton from '../../../User/Wallet/PaginateButton';
import "./index.css";


const ViewTransactions = ({ full }) => {
    const rowsPerPage = 20;
    const { verifiedAndConfiguredUsers,transactions } = useContext(UserContext)
    const [page, setPage] = useState(1)
   
    const navigate = useNavigate();
const [data,setData] = useState([])
const [email,setEmail] = useState('')

    useEffect(()=>{
        if(!email || email.length===0){
            setData(transactions)
        }
    },[transactions?.length,email])
    const { slice, range } = usePagination(data, page, rowsPerPage)


const handleFormSubmit = (e) =>{
    e.preventDefault()
    if(!email) return;
    // const user_email = {
    //     $regex:email,
    //     $options:"i"
    // }

    const user_transactions = transactions?.filter(t=>t?.client?.user?.email?.includes(email));
    if(user_transactions?.length===0){
        setData(transactions)
        return toast.error(`No transations belongs to ${email}`)
    }
    setData(user_transactions)
}

    return (
        <>
            <ClientDashboardLayout>
                <div className={full ? "dash_home" : "dash_home_full"}>
                    <div className="dash_home_wrapper">
                        <div className="dash_home_content">
                            <h1>All Transactions</h1>
                            {/* <span className="big_span" style={{ marginTop: "5px" }}>
                                Good {greeting}, see how your research is doing
                            </span> */}
                            <div className="dash_home_nocontent">
                                <div className="dash_main_contents">
                                    <div className="dash_home_withcontents" style={{overflowX:"scroll"}}>

                                    <form onSubmit={handleFormSubmit}>
                            <input type="text" className="admin-search-input"
                             value={email} placeholder="Enter user's email" 
                             onChange={(e)=>setEmail(e.target.value)}/>
                                    </form>
<br/>
                                        <table>
                                            <thead>
                                                <tr>
                                                    <th>Name</th>
                                                    <th>Email</th>
                                                    <th>Plan</th>
                                                    <th>Amount</th>
                                                    <th>Date</th>
                                                    <th></th>
                                                </tr>
                                            </thead>

                                            <tbody>
                                                {slice.map((h, idx) => (
                                                    <tr key={idx}>
                                                        <td>{h.client?.user?.name}</td>
                                                        <td>{h.client?.user?.email}</td>
                                                        <td>{h.plan}</td>
                                                    <td>{h.amount}</td>
                                                        <td>{h.date?.substring(0,10)}</td>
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

export default ViewTransactions;