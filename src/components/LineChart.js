import { Chart as ChartJS, registerables } from "chart.js";
import { Chart, getDatasetAtEvent, getElementsAtEvent } from "react-chartjs-2";
ChartJS.register(...registerables);

const LineChart = ({ data, addListElementWrapper,  listElementWrapperClassName  }) => {

    const repeatColor = () => {
        let colorArr = [];
        if (!data.data) {
            if (!data.datasets) return colorArr;
            
            for(var i=0;i<data.datasets[0].data.length;i++) {
                if(i%2) colorArr.push("rgba(0, 96, 255, 0.9)")
                else colorArr.push("rgba(0, 96, 255, 0.5)")
            }
            return colorArr;
        }
        for(var i=0;i<data.data.length;i++) {
            if(i%2) colorArr.push("rgba(0, 96, 255, 0.9)")
            else colorArr.push("rgba(0, 96, 255, 0.5)")
        }
        return colorArr;
    }
    const lineData = {
        labels: data.labels ? data.labels : "",
        datasets: [
            {
                type: 'line',
                fill: false,
                label: data.label ? data.label : data.datasets && data.datasets[0] ? data.datasets[0].label : "",
                data: data.data ? data.data : data.datasets && data.datasets[0] ? data.datasets[0].data : [],
                backgroundColor: repeatColor(),
                borderWidth: 2,
            },
        ],
    };

    const options = {
        scales: {
            y: {
                beginAtZero: true,
            }
        }
    };

    return <>
        {
            ((!data.data) && (!data.datasets)) ? <></> :
            
            addListElementWrapper ? <li className={listElementWrapperClassName ? listElementWrapperClassName : ""}>
                <Chart type="line" data={lineData} options={options} />
            </li> :

            <Chart type="line" data={lineData} options={options} />
        }
    </>
}

export default LineChart;