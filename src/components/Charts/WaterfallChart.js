import Plot from 'react-plotly.js';

const WaterfallChart = ({ data, addListElementWrapper, listElementWrapperClassName }) => {
    const waterfallPlotData = [
        {
            name: data.label ? data.label : data.datasets && data.datasets[0] ? data.datasets[0].label : "",
            type: "waterfall",    
            orientation: "v",
            measure: [
                "relative",
                "relative",
                "total",
                "relative",
                "relative",
                "total"
            ],
            x: data.labels ? data.labels : [],
            textposition: "outside",
            text: data.data ? 
                data.data.map(dataItem => {
                    if (dataItem === 0) return ""
                    if (dataItem > 0) return "+" + String(dataItem)
                    if (dataItem < 0) return "-" + String(dataItem)
                    return String(dataItem)
                }) : data.datasets && data.datasets[0] ? 
                data.datasets[0].data.map(dataItem => {
                    if (dataItem === 0) return ""
                    if (dataItem > 0) return "+" + String(dataItem)
                    if (dataItem < 0) return "-" + String(dataItem)
                    return String(dataItem)
                }) : [],          
            y: data.data ? data.data : data.datasets && data.datasets[0] ? data.datasets[0].data : [],
            connector: {
                line: {
                    color: "rgb(63, 63, 63)"
                }
            },
        },
    ]

    const layout = {
        xaxis: {
            type: "category"
        },
        yaxis: {
            type: "linear"
        },
        autosize: true,
        showlegend: true,
        responsize: true,
        title: {
            text: data.label ? data.label : data.datasets && data.datasets[0] ? data.datasets[0].label : "",
        }
    };

    const config = {
        displayModeBar: false,
    }
      
    return <>  
    {
        waterfallPlotData.map(data => data.y).flat().length === 0 ? <></> :

        addListElementWrapper ? <li className={listElementWrapperClassName ? listElementWrapperClassName : ""}>
            <Plot data={waterfallPlotData} layout={layout} config={config} />
        </li> :

        <>
            <Plot data={waterfallPlotData} layout={layout} config={config} />
        </>
    }  
    </>
}

export default WaterfallChart;