import { Chart as ChartJS, registerables } from "chart.js";
import { Chart, getDatasetAtEvent, getElementsAtEvent } from "react-chartjs-2";
ChartJS.register(...registerables);

const LineChart = ({ data }) => {

    const repeatColor = () => {
        let colorArr = [];
        for(var i=0;i<data.data.length;i++) {
            if(i%2) colorArr.push("rgba(0, 96, 255, 0.9)")
            else colorArr.push("rgba(0, 96, 255, 0.5)")
        }
        return colorArr;
    }
    const lineData = {
        labels: data.labels,
        datasets: [
            {
                type: 'line',
                fill: false,
                label: data.label,
                data: data.data,
                backgroundColor: "#165BAA",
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

    return (
        <Chart type="line" data={lineData} options={options} />
    )
}

export default LineChart;