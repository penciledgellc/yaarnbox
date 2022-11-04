// import { useEffect, useRef } from "react";
import { Chart as ChartJS, registerables } from "chart.js";
import { Bar } from "react-chartjs-2";
import ChartDataLabels from "chartjs-plugin-datalabels";
ChartJS.register(...registerables);


const ReportBarChart = ({ data, percent }) => {

    // const barRef = useRef(null);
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
    const barData = {
        labels: data.labels,
        datasets: [
            {
                label: data.label ? data.label : data.datasets && data.datasets[0] ? data.datasets[0].label : "",
                data: data.data ? data.data : data.datasets && data.datasets[0] ? data.datasets[0].data: [],
                backgroundColor: repeatColor(),
                borderRadius: 10,
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                labels: {
                    font: {
                        size: percent <= 80 ? 20 : 28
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
        scales: {
            y: {
                ticks: {
                    font: {
                        size: percent <= 80 ? 17 : 25
                    }
                }
            },
            x: {
                ticks: {
                    font: {
                        size: percent <= 80 ? 17 : 25
                    }
                }
            }
        }
    };

    return (
        <Bar data={barData} options={options} plugins={[ChartDataLabels]}  />
    )
}

export default ReportBarChart;