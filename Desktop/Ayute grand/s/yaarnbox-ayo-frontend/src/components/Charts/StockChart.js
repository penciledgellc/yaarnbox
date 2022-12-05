import Plot from 'react-plotly.js';

const StockChart = ({ data, addListElementWrapper, listElementWrapperClassName }) => {
    const stockPlotData = [
        {
            x: data.labels ? data.labels : [],
            close: data.data ? data.data : data.datasets && data.datasets[0] ? data.datasets[0].data : [],
            high: data.data ? data.data : data.datasets && data.datasets[0] ? data.datasets[0].data : [],
            low: data.data ? data.data : data.datasets && data.datasets[0] ? data.datasets[0].data : [],
            open: data.data ? data.data : data.datasets && data.datasets[0] ? data.datasets[0].data : [],

            // cutomise colors
            increasing: {line: {color: 'black'}},
            decreasing: {line: {color: 'red'}},

            type: 'candlestick',
            xaxis: 'x',
            yaxis: 'y',
        },
    ]

    const layout = {
        dragmode: 'zoom',
        showlegend: false,
        xaxis: {
        rangeslider: {
                visible: false
            }
        },
        margin: {l: 0, r: 0, b: 0, t: 0},
        autosize: true,
        responsize: true,
        title: data.label ? data.label : data.datasets && data.datasets[0] ? data.datasets[0].label : "",
    };

    const config = {
        displayModeBar: false,
    }
      
    return <>  
    {
        stockPlotData.map(data => data.close).flat().length === 0 ? <></> :

        addListElementWrapper ? <li className={listElementWrapperClassName ? listElementWrapperClassName : ""}>
            <span style={{ marginBottom: "15px" }}>{data.label ? data.label : data.datasets && data.datasets[0] ? data.datasets[0].label : ""}</span>
            <Plot data={stockPlotData} layout={layout} config={config} />
        </li> :

        <>
            <span style={{ marginBottom: "15px" }}>{data.label ? data.label : data.datasets && data.datasets[0] ? data.datasets[0].label : ""}</span>
            <Plot data={stockPlotData} layout={layout} config={config} />
        </>
    }  
    </>
}

export default StockChart;