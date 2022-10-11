import { useEffect } from 'react';
import { useState } from 'react';
import Plot from 'react-plotly.js';

const TreemapChart = ({ data, addListElementWrapper, listElementWrapperClassName }) => {
    const [ parentData, setParentData ] = useState([]);

    useEffect(() => {
        if (data.labels) {
            const newArray = [""].concat(data.labels);
            return setParentData(newArray)
        }
        setParentData([]);

    }, [data])
    
    const treeChartData = [
        {
            type: "treemap",
            labels: data.labels ? data.labels : [],
            parents: parentData,
        },
    ]

    const layout = {
        margin: {l: 70, r: 0, b: 0, t: 0},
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
            <span style={{ marginBottom: "15px" }}>{data.label ? data.label : data.datasets && data.datasets[0] ? data.datasets[0].label : ""}</span>
            <Plot data={treeChartData} layout={layout} config={config} />
        </li> :

        <>
            <span style={{ marginBottom: "15px" }}>{data.label ? data.label : data.datasets && data.datasets[0] ? data.datasets[0].label : ""}</span>
            <Plot data={treeChartData} layout={layout} config={config} />            
        </>
    }  
    </>
}

export default TreemapChart;