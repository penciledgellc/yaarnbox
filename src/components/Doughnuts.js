import { Chart as ChartJS, registerables } from "chart.js";
import { Doughnut } from "react-chartjs-2";
import colors from "./colors.js";
ChartJS.register(...registerables);

const DoughnutChart = ({ data }) => {
    // console.log(data)
    const doughnutData = {
        labels: data.labels,
        datasets: [
            {
                label: data.label ? data.label : data.datasets[0].label,
                data: data.data ? data.data : data.datasets[0].data,
                backgroundColor: colors.slice(0, data.data ? data.data.length : data.datasets[0].data.length)
            }
        ]
    };
    const options = {
        plugins : {
            title: {
                display: true,
                text: data.label,
                align: "center",
                padding: {
                    top: 10,
                    bottom: 10,
                }
            },
        },
        responsive: true,
        maintainAspectRatio: false,
    }

    return (
        <Doughnut data={doughnutData} options={options} />
    )
}

export default DoughnutChart;