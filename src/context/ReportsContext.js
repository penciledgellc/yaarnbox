import { createContext, useContext, useState } from "react";

export const ReportsContext = createContext({});

export const useReportsContext = () => useContext(ReportsContext);

export const ReportsContextProvider = ({ children }) => {
    const [ reports, setReports ] = useState([]);
    const [ newReport, setNewReport ] = useState(null);

    return (
        <ReportsContext.Provider value={{ reports, setReports, newReport, setNewReport }}>
            { children }
        </ReportsContext.Provider>
    )
}
