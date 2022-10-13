import { Chart as ChartJS, registerables } from "chart.js";
import { Radar } from "react-chartjs-2";
ChartJS.register(...registerables);


const ReportRadarChart = ({ data, percent }) => {

    const repeatColor = () => {
        let colorArr = [];
        if (!data.data) {
            if (!data.datasets) return colorArr;
            
            for(let i=0;i<data.datasets[0].data.length;i++) {
                if(i%2) colorArr.push("rgba(0, 96, 255, 0.9)")
                else colorArr.push("rgba(0, 96, 255, 0.5)")
            }
            return colorArr;
        }
        for(let i=0;i<data.data.length;i++) {
            if(i%2) colorArr.push("rgba(0, 96, 255, 0.9)")
            else colorArr.push("rgba(0, 96, 255, 0.5)")
        }
        return colorArr;
    }
    const radarData = {
        labels: data.labels,
        datasets: [
            {
                fill: true,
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
            }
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
        <Radar data={radarData} options={options} />
    )
}

export default ReportRadarChart;