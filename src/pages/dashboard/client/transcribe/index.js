import React from 'react';
import ClientDashboardLayout from '../../../../components/client/ClientDashboardLayout';
import Button from '../../../../components/Button/Button';
import './styles.css'
import { useState } from 'react';
import { trasnscribeAudio } from '../../../../services/userService';

const TrasnscribeAudio = () => {



    const [file, setFile] = useState({})

    function handleButtonClick() {
        trasnscribeAudio(file).then(res => {
            
            console.log(res)
        }).catch(err => {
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
                                    <input type='file' className='audio-upload' accept="audio/mp3,audio/*;capture=microphone" onChange={e => {
                                        const audio = e.target.files[0];
                                        const formData = new FormData
                                        formData.append("file", audio)
                                        setFile(formData)
                                    }} />
                                </div>
                                <div className="create_report_container">
                                    <div className="create_report_div">
                                        <Button
                                            text={"Generate"}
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