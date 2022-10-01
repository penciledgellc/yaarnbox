import React from "react";

export const ReportJsonTableData = ({ data, showOnlyTableHtml }) => {
    // console.log(data)
    const tableData = JSON.parse(data.tableData);
    // console.log(tableData)
    // console.log(tableData.map(a => a))
    const columns = [...new Set(tableData.flatMap(Object.keys))];
    const rows = columns.map(item => {
        return tableData.map(data => {
            return data[item]
        })
    })
    const chunkArr = [];
    const flatRowArray = rows.flat();

    const chunks = columns.length;
    for(var i=0;i< flatRowArray.length; i+=chunks) {
        chunkArr.push(flatRowArray.slice(i, i+chunks));
    }
    
    if (showOnlyTableHtml) return <>
        {
            !data.tableData ? <></> : 

            <table style={{ width: "60%", margin: "0 auto" }}>
                <thead>
                    <tr>
                        {
                            React.Children.toArray(columns.map(item => {
                                return <th>{item}</th>
                            }))
                        }
                    </tr>
                </thead>
                <tbody>
                    {
                        React.Children.toArray(chunkArr.map(row => {
                            return <tr>
                                <>
                                {
                                    React.Children.toArray(row.map(item => {
                                        return <td>{item}</td>
                                    }))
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

            <li className="AMD_li_text">
                <table style={{ width: "60%", margin: "0 auto" }}>
                    <thead>
                        <tr>
                            {
                                React.Children.toArray(columns.map(item => {
                                    return <th>{item}</th>
                                }))
                            }
                        </tr>
                    </thead>
                    <tbody>
                        {
                            React.Children.toArray(chunkArr.map(row => {
                                return <tr>
                                    <>
                                    {
                                        React.Children.toArray(row.map(item => {
                                            return <td>{item}</td>
                                        }))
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