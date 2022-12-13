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
    const rowNameData = data.rowNameData;
    // console.log("rows->", rowNameData)
    // console.log(tableData)
    // console.log(tableData.map(a => a))
    const columns = [...new Set(tableData.flatMap(Object.keys))];
    const rows = columns.map(item => {
        return tableData.map(data => {
            return data[item]
        })
    })
    const dataArr = [];
    const flatRowArray = rows.flat().filter(item => item);
    // const chunks = columns.length;
    const rowValues = [];
    for (let i = 0; i < flatRowArray.length; i+=2) rowValues.push(flatRowArray[i]);
    for (let j = 0; j < 2; j++) dataArr.push(rowValues);
    
    if (showOnlyTableHtml) return <>
        {
            !data.tableData ? <></> : 
            
            tableData.length === 0 ? <></> :
            
            <table style={{ width: "80%", margin: "0 auto" }}>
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
                        React.Children.toArray(dataArr.map((row, index) => {
                            return <tr>
                                <>
                                <td>
                                    {
                                        rowNameData[index] === "std" ? "standard deviation" : 
                                        rowNameData[index] === "50%" ? "median" : 
                                        rowNameData[index] === "25%" ? "first quartile" : 
                                        rowNameData[index] === "75%" ? "third quartile" : 
                                        rowNameData[index] === "max" ? "mode" : 
                                        typeof rowNameData[index] === "number" ? "count" :
                                        rowNameData[index]
                                    }
                                </td>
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

            tableData.length === 0 ? <></> :

            <li className="AMD_li_text">
                <table style={{ width: "80%", margin: "0 auto" }}>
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
                            React.Children.toArray(dataArr.map((row, index) => {
                                return <tr>
                                    <>
                                    <td>
                                    
                                        {
                                            rowNameData[index] === "std" ? "standard deviation" : 
                                            rowNameData[index] === "50%" ? "median" : 
                                            rowNameData[index] === "25%" ? "first quartile" : 
                                            rowNameData[index] === "75%" ? "third quartile" : 
                                            rowNameData[index] === "max" ? "mode" : 
                                            typeof rowNameData[index] === "number" ? "count" :
                                            rowNameData[index]
                                        }
                                    </td>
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