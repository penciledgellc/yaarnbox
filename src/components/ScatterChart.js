import { Chart as ChartJS, registerables } from "chart.js";
import { Scatter } from "react-chartjs-2";
ChartJS.register(...registerables);

const ScatterChart = ({ data, addListElementWrapper,  listElementWrapperClassName }) => {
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

    const scatterData = {
        labels: data.labels ? data.labels : "",
        datasets: [
            {
                label: data.label ? data.label : data.datasets && data.datasets[0] ? data.datasets[0].label : "",
                data: data.data ? data.data : data.datasets && data.datasets[0] ? data.datasets[0].data : [],
                backgroundColor: repeatColor(),
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            y: {
                beginAtZero: true,
            },
        },
    };

    return <>
        {
            ((!data.data) && (!data.datasets)) ? <></> :
            
            addListElementWrapper ? <li className={listElementWrapperClassName ? listElementWrapperClassName : ""}>
                <Scatter data={scatterData} options={options} />   
            </li> : 
            <Scatter data={scatterData} options={options} />
        }
    </>
}

export default ScatterChart;