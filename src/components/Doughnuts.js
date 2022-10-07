import { Chart as ChartJS, registerables } from "chart.js";
import { Doughnut } from "react-chartjs-2";
import colors from "./colors.js";
ChartJS.register(...registerables);

const DoughnutChart = ({ data, addListElementWrapper,  listElementWrapperClassName }) => {
    const doughnutData = {
        labels: data.labels ? data.labels : "",
        datasets: [
            {
                label: data.label ? data.label : data.datasets && data.datasets[0] ? data.datasets[0].label : "",
                data: data.data ? data.data : data.datasets && data.datasets[0] ? data.datasets[0].data : [],
                backgroundColor: (!data.data && !data.datasets) ? "#fff" : colors.slice(0, data.data ? data.data.length : data.datasets && data.datasets[0] ? data.datasets[0].data.length : 1)
            }
        ]
    };
    const options = {
        plugins : {
            title: {
                display: true,
                text: data.label ? data.label : data.title ? data.title : "",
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

    return <>
        {
            ((!data.data) && (!data.datasets)) ? <></> :

            addListElementWrapper ? <li className={listElementWrapperClassName ? listElementWrapperClassName : ''}>
                <Doughnut data={doughnutData} options={options} />     
            </li> : 
            
            <Doughnut data={doughnutData} options={options} />
        }
    </>
}

export default DoughnutChart;