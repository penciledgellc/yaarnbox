import Plot from 'react-plotly.js';

const BoxPlotChart = ({ data, addListElementWrapper, listElementWrapperClassName }) => {
    const boxPlotData = [
        {
            y: data.data ? data.data : data.datasets && data.datasets[0] ? data.datasets[0].data : [],
            type: 'box',
            boxpoints: 'all',
            jitter: 0.3,
            pointpos: -1.8,
            name: data.label ? data.label : data.datasets && data.datasets[0] ? data.datasets[0].label : "",
        },
    ]

    const layout = {
        margin: {l: 0, r: 0, b: 0, t: 0},
        autosize: true,
        responsize: true,
        title: data.label ? data.label : data.datasets && data.datasets[0] ? data.datasets[0].label : "",
    };
      
    return <>  
    {
        boxPlotData.map(data => data.y).flat().length === 0 ? <></> :

        addListElementWrapper ? <li className={listElementWrapperClassName ? listElementWrapperClassName : ""}>
            {console.log("tht", boxPlotData)}
            <Plot data={boxPlotData} layout={layout} />
        </li> :

        <Plot data={boxPlotData} layout={layout} />
    }  
    </>
}

export default BoxPlotChart;