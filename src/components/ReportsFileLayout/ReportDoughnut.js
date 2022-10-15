import { Chart as ChartJS, registerables } from "chart.js";
import { Doughnut } from "react-chartjs-2";
import ChartDataLabels from "chartjs-plugin-datalabels";
ChartJS.register(...registerables);

const ReportDoughnutChart = ({ data, percent, addListElementWrapper }) => {
    // console.log(data)
    const colors = [
        "#F39D00", "#E8DE00", "#1A70FF", "rgba(0, 96, 255, 0.5)",
        "rgba(255, 99, 132, 0.2)", "rgba(75, 192, 192, 0.2)", 
        "rgba(153, 102, 255, 0.2)", "rgba(255, 159, 64, 0.2"
    ];

    const doughnutData = {
        labels: data.labels ? data.labels : "",
        datasets: [
            {
                label: data.label ? data.label : data.datasets && data.datasets[0] ? data.datasets[0].label: "",
                data: data.data ? data.data : data.datasets && data.datasets[0] ? data.datasets[0].data: [],
                backgroundColor: (!data.data && !data.datasets) ? "fff" : colors.slice(0, data.data ? data.data.length : data.datasets && data.datasets[0] ? data.datasets[0].data.length : 1)
            }
        ]
    };
    const options = {
        plugins : {
            title: {
                display: true,
                text: data.label,
                align: "center",
                font: {
                    size: percent <= 80 ? 20 : 25
                },
                padding: {
                    top: 10,
                    bottom: 10,
                }
            },
            legend: {
                labels: {
                    align: "center",
                    font: {
                        size: percent <= 80 ? 16 : 20
                    }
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
            
            addListElementWrapper ? <li>
                <Doughnut data={doughnutData} options={options} plugins={[ChartDataLabels]} />     
            </li> : 
            
            <Doughnut data={doughnutData} options={options} plugins={[ChartDataLabels]} />
        }
    </>
}

export default ReportDoughnutChart;