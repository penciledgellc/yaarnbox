import { Chart as ChartJS, registerables } from "chart.js";
import colors from "./colors.js";
import ChartDataLabels from "chartjs-plugin-datalabels";
import { Pie } from "react-chartjs-2";
ChartJS.register(...registerables);

const PieChart = ({ data, addListElementWrapper,  listElementWrapperClassName }) => {
    
    const pieData = {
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
                text: data.label ? data.label : data.title ? data.title : data.datasets[0] ? data.datasets[0].label : "",
                align: "center",
                padding: {
                    top: 10,
                    bottom: 10,
                }
            },
            datalabels: {
                formatter: (value, ctx) => {
                    let sum = 0;
                    let dataArr = ctx.chart.data.datasets[0].data;
                    dataArr.map(data => {
                        return sum += data;
                    });
                    let percentage = (value*100 / sum).toFixed(2)+"%";
                    return percentage;
                },
                color: '#fff',
            },
        },
        responsive: true,
        maintainAspectRatio: false,
    }

    return <>
        {
            ((!data.data) && (!data.datasets)) ? <></> :

            addListElementWrapper ? <li className={listElementWrapperClassName ? listElementWrapperClassName : ''}>
                <Pie data={pieData} options={options} plugins={[ChartDataLabels]} />     
            </li> : 
            
            <Pie data={pieData} options={options} plugins={[ChartDataLabels]} />
        }
    </>
}

export default PieChart;