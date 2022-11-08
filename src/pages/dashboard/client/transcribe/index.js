import React from 'react';
import ClientDashboardLayout from '../../../../components/client/ClientDashboardLayout';
import Button from '../../../../components/Button/Button';
import './styles.css'
import { useState } from 'react';
import { trasnscribeAudio } from '../../../../services/userService';
import { toast } from 'react-toastify';

const TrasnscribeAudio = () => {



    const [file, setFile] = useState({})
    const [loading,setLoading] = useState(false)

    function handleButtonClick() {
        setLoading(true)
        trasnscribeAudio(file).then(res => { 
            setLoading(false)
            if(res.data){
                toast.success('Transcribed audio successfully!')
             const url = window.URL.createObjectURL(new Blob([res.data.data.text]))
             const link = document.createElement('a');
             link.href = url;
             link.setAttribute('download', 'data.txt'); //or any other extension
             document.body.appendChild(link);
             link.click();
            }
            console.log(res)
        }).catch(err => {
            setLoading(false)
            console.log(err)
        })
    }

    return (
        <>
            <ClientDashboardLayout>
                <div className='analytics_full'>
                    <div className="analyticsHome">
                        <div className="analyticsHome_wrapper">
                            <div className="analyticsHome_content">
                                <div className="analyticsHome_breadcrumb">
                                    {/* <BreadCrumb lists={["Analytics"]} /> */}
                                </div>
                                <h1>Transcribe</h1>
                                <span className="analyticsHome_big" style={{ marginTop: "5px" }}>
                                    Upload your audio file to generate text file.
                                </span>
                                <div className="analyticsHome_main transcribe_main">
                                    <div className="analyticsHome_main_content">
                                        <div className="analyticsHome_main_top">


                                        </div>







                                    </div>
                                    <input 
                                    disabled={loading}
                                    type='file' className='audio-upload' accept="audio/mp3,.m4a,audio/*;capture=microphone" onChange={e => {
                                        const audio = e.target.files[0];
                                        const formData = new FormData
                                        formData.append("file", audio)
                                        setFile(formData)
                                    }} />
                                </div>
                                <div className="create_report_container">
                                    <div className="create_report_div">
                                        <Button
                                        disabled={loading}
                                            text={loading?"Please wait...":"Generate"}
                                            handleButtonClick={handleButtonClick}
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

export default TrasnscribeAudio;