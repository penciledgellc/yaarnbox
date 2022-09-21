import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const CreateQualitativeReportPage2 = ({ currentProject, uploadData, updateCreateData, updateNextRoute}) => {
    
    const navigate = useNavigate();

    useEffect(() => {
        updateNextRoute("/client/dashboard/reports/share");
    }, [])

    useEffect(() => {
        
        if ((!currentProject) && (!uploadData)) {
            toast.info("Please select a project or upload a file to continue");
            return navigate("/client/dashboard/reports/")
        }

    }, [currentProject, uploadData])

    return <>
        <div className="qualitative__Report__Content">
            <h1 className="CR2_h1">My Report Presentation</h1>
            {
                currentProject ? <>
                    <select defaultValue={'default_'}>
                        <option value={'default_'}>Select meeting</option>
                    </select>
                </> :
                uploadData ? <>
                
                </> : <></>
            }
        </div>
    </>
    
}

export default CreateQualitativeReportPage2;
