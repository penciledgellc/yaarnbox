import { useEffect } from "react";
import { useState } from "react";
import Plot from 'react-plotly.js';

const SurfaceChart = ({ data, addListElementWrapper, listElementWrapperClassName }) => {
    const [ surfaceData, setSurfaceData ] = useState([]);
    const [ loading, setLoading ] = useState(true);

    const breakDown = (arrToBreakdown) => {
        let arr = [];
        for( let i=0; i<arrToBreakdown.length; i+=arrToBreakdown.length ) arr.push(arrToBreakdown.slice(i, arrToBreakdown.length))
        return arr;
    }

    useEffect(() => {
    
        if (data.data) {
            setSurfaceData(breakDown(data.data));
            return setLoading(false);
        }
        if (data.datasets && data.datasets[0]) {
            setSurfaceData(breakDown(data.datasets[0].data))
            return setLoading(false);
        }
        
        setSurfaceData([]);
        setLoading(false);

    }, [data])

    const surfaceChartData = [
        {
            z: surfaceData,
            type: 'surface',
        },
    ]

    const layout = {
        margin: {l: 65, r: 50, b: 65, t: 90},
        autosize: true,
        responsize: true,
        title: data.label ? data.label : data.datasets && data.datasets[0] ? data.datasets[0].label : "",
    };

    const config = {
        displayModeBar: false,
    }
    
    return <>  
    {
        loading ? <></> :
        
        surfaceChartData.length === 0 || surfaceChartData.map(data => data.z).flat().length === 0 ? <></> :

        addListElementWrapper ? <li className={listElementWrapperClassName ? listElementWrapperClassName : ""}>
            <Plot data={surfaceChartData} layout={layout} config={config} />
        </li> :

        <Plot data={surfaceChartData} layout={layout} config={config} />
    }  
    </>
}

export default SurfaceChart;