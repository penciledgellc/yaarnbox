import Plot from 'react-plotly.js';

const FunnelChart = ({ data, addListElementWrapper, listElementWrapperClassName }) => {
    const funnelChartData = [
        {
            y: data.labels ? data.labels : [],
            x: data.data ? data.data : data.datasets && data.datasets[0] ? data.datasets[0].data : [],
            type: 'funnel',
            hoverinfo: 'x+percent previous+percent initial',
            name: data.label ? data.label : data.datasets && data.datasets[0] ? data.datasets[0].label : "",
        },
    ]

    const layout = {
        margin: {l: 150},   
        autosize: true,
        width: 500,
        title: data.label ? data.label : data.datasets && data.datasets[0] ? data.datasets[0].label : "",
    };

    const config = {
        displayModeBar: false,
    }
      
    return <>  
    {
        funnelChartData.map(data => data.x).flat().length === 0 ? <></> :

        addListElementWrapper ? <li className={listElementWrapperClassName ? listElementWrapperClassName : ""}>
            <Plot data={funnelChartData} layout={layout} config={config} />
        </li> :

        <Plot data={funnelChartData} layout={layout} config={config} />
    }  
    </>
}

export default FunnelChart;