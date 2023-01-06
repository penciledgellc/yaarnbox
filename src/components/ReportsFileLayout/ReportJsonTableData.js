import React from "react";

export const ReportJsonTableData = ({ data, showOnlyTableHtml }) => {
    // console.log(data)
    let tableData;
    try {
        tableData = JSON.parse(data.tableData);
        if (typeof tableData === "string") tableData = JSON.parse(tableData)
    } catch (error) {
        tableData = [];
    }
    // console.log(tableData)
    const columns = [...new Set(tableData.flatMap(Object.keys))];

    if (showOnlyTableHtml) return <>
        {
            !data.tableData ? <></> : 
            
            tableData.length === 0 ? <></> :
            
            <table style={{ width: "100%", margin: "0 auto" }}>
                <thead>
                    <tr>
                        <th></th>
                        {
                            React.Children.toArray(columns.map(item => {
                                return <th>{item}</th>
                            }))
                        }
                    </tr>
                </thead>
                <tbody>
                    {
                        React.Children.toArray((data.hideLastColumn ? columns.slice(0, -1) : columns).map((column, index) => {
                            return <tr>
                                <>
                                { 
                                Object.keys(tableData[index] || {}).length > 0 ? 
                                <td>
                                
                                    {
                                        data.rowNameData[index] === "std" ? "standard deviation" : 
                                        data.rowNameData[index] === "50%" ? "median" : 
                                        data.rowNameData[index] === "25%" ? "first quartile" : 
                                        data.rowNameData[index] === "75%" ? "third quartile" : 
                                        data.rowNameData[index] === "max" ? "mode" : 
                                        typeof data.rowNameData[index] === "number" ? "count" :
                                        data.rowNameData[index]
                                    }
                                </td>: 
                                <></>
                                }
                                {
                                    React.Children.toArray(columns.map(column => {
                                        return <td>{tableData[index][column] ? tableData[index][column] : 0}</td>
                                    }))
                                    // React.Children.toArray(Object.keys(tableData[index] || {}).map(dataItem => {
                                    //     return <td>{tableData[index][dataItem]}</td>
                                    // }))
                                }
                                </>
                            </tr>
                        }))
                    }
                </tbody>
            </table>
        }
    </>

    return <>
        {
            !data.tableData ? <></> : 

            tableData.length === 0 ? <></> :

            <li className="AMD_li_text">
                <table style={{ width: "100%", margin: "0 auto" }}>
                    <thead>
                        <tr>
                            <th></th>
                            {
                                React.Children.toArray(columns.map(item => {
                                    return <th>{item}</th>
                                }))
                            }
                        </tr>
                    </thead>
                    <tbody>
                        {
                            React.Children.toArray((data.hideLastColumn ? columns.slice(0, -1) : columns).map((column, index) => {
                                return <tr>
                                    <>
                                    { 
                                    Object.keys(tableData[index] || {}).length > 0 ? 
                                    <td>
                                    
                                        {
                                            data.rowNameData[index] === "std" ? "standard deviation" : 
                                            data.rowNameData[index] === "50%" ? "median" : 
                                            data.rowNameData[index] === "25%" ? "first quartile" : 
                                            data.rowNameData[index] === "75%" ? "third quartile" : 
                                            data.rowNameData[index] === "max" ? "mode" : 
                                            typeof data.rowNameData[index] === "number" ? "count" :
                                            data.rowNameData[index]
                                        }
                                    </td> : 
                                    <></>
                                    }
                                    {
                                        React.Children.toArray(columns.map(column => {
                                            return <td>{tableData[index][column] ? tableData[index][column] : 0}</td>
                                        }))
                                        // React.Children.toArray(Object.keys(tableData[index] || {}).map(dataItem => {
                                        //     return <td>{tableData[index][dataItem] ? tableData[index][dataItem] : 0}</td>
                                        // }))
                                    }
                                    </>
                                </tr>
                            }))
                        }
                    </tbody>
                </table>
            </li>
        }
    </>
}