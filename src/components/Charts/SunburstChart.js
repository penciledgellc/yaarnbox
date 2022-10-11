import { useState } from 'react';
import { useEffect } from 'react';
import Plot from 'react-plotly.js';

const SunburstChart = ({ data, addListElementWrapper, listElementWrapperClassName }) => {
    const [ parentData, setParentData ] = useState([]);

    useEffect(() => {
        if (data.labels) {
            const newArray = [""].concat(data.labels);
            return setParentData(newArray)
        }
        setParentData([]);

    }, [data])

    const sunburstData = [{
        type: "sunburst",
        ids: data.labels ? new Set(data.labels) : [],
        labels: data.labels ? data.labels : [],
        parents: parentData,
        values:  data.data ? data.data : data.datasets && data.datasets[0] ? data.datasets[0].data : [],
        outsidetextfont: {size: 20, color: "#377eb8"},
        leaf: {opacity: 0.4},
        marker: {line: {width: 2}},
    }]

    const layout = {
        margin: {l: 0, r: 0, b: 0, t: 0},
        responsize: true,
        autosize: true,
        title: data.label ? data.label : data.datasets && data.datasets[0] ? data.datasets[0].label : "",
        sunburstcolorway:[
            "#636efa","#EF553B","#00cc96","#ab63fa","#19d3f3",
            "#e763fa", "#FECB52","#FFA15A","#FF6692","#B6E880"
        ],
        extendsunburstcolorway: true
    };

    const config = {
        displayModeBar: false,
    }
      
    return <>  
    {
        sunburstData.map(data => data.values).flat().length === 0 ? <></> :

        addListElementWrapper ? <li className={listElementWrapperClassName ? listElementWrapperClassName : ""}>
            <span style={{ marginBottom: "15px" }}>{data.label ? data.label : data.datasets && data.datasets[0] ? data.datasets[0].label : ""}</span>
            <Plot data={sunburstData} layout={layout} config={config} />
        </li> :

        <>
            <span style={{ marginBottom: "15px" }}>{data.label ? data.label : data.datasets && data.datasets[0] ? data.datasets[0].label : ""}</span>
            <Plot data={sunburstData} layout={layout} config={config} /> 
        </>
    }  
    </>
}

export default SunburstChart;