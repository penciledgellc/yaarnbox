import { useState } from 'react';
import { useEffect } from 'react';
import Plot from 'react-plotly.js';

const TablesPlot = ({ data, addListElementWrapper, listElementWrapperClassName }) => {
    const [ headerValues, setHeaderValues ] = useState([]);
    const [ tableValues, setTableValues ] = useState([]);

    const breakDown = (arrToBreakdown) => {
        let arr = [];
        for( let i=0; i<arrToBreakdown.length; i++ ) arr.push(arrToBreakdown[i])
        return arr;
    }

    useEffect(() => {
        if (data.labels) {
            let values = data.labels.map(label => [`<b>${label}</b>`]);
            setHeaderValues(values);
        }
        if (data.data) setTableValues(breakDown(data.data))

        if (data.datasets && data.datasets[0]) setTableValues(breakDown(data.datasets[0].data))

    }, [data])

    const tablePlotData = [
        {
            type: 'table',
            header: {
                values: headerValues,
                align: "center",
                line: {width: 1, color: 'black'},
                fill: {color: "grey"},
                font: {family: "Arial", size: 12, color: "white"}
            },
            cells: {
                values: tableValues,
                align: "center",
                line: {color: "black", width: 1},
                font: {family: "Arial", size: 11, color: ["black"]}
            }
        },
    ]

    const layout = {
        margin: {l: 30, r: 0, b: 0, t: 0},
        autosize: true,
        responsize: true,
    };

    const config = {
        displayModeBar: false,
    }
      
    return <>  
    {
        !data.labels ? <></> :

        addListElementWrapper ? <li className={listElementWrapperClassName ? listElementWrapperClassName : ""}>
            <Plot data={tablePlotData} layout={layout} config={config} />
        </li> :

        <>
            <Plot data={tablePlotData} layout={layout} config={config} />            
        </>
    }  
    </>
}

export default TablesPlot;