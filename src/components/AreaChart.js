import { Chart as ChartJS, registerables } from "chart.js";
import { Line } from "react-chartjs-2";
ChartJS.register(...registerables);

const AreaChart = ({ data, addListElementWrapper,  listElementWrapperClassName }) => {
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

    const areaData = {
        labels: data.labels ? data.labels : "",
        datasets: [
            {
                fill: true,
                label: data.label ? data.label : data.datasets && data.datasets[0] ? data.datasets[0].label : "",
                data: data.data ? data.data : data.datasets && data.datasets[0] ? data.datasets[0].data : [],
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
              position: 'top',
            },
            title: {
              display: true,
              text: data.label ? data.label : data.title ? data.title : "",
            },
          },
    };

    return <>
        {
            ((!data.data) && (!data.datasets)) ? <></> :
            
            addListElementWrapper ? <li className={listElementWrapperClassName ? listElementWrapperClassName : ""}>
                <Line data={areaData} options={options} />   
            </li> : 
            <Line data={areaData} options={options} />
        }
    </>
}

export default AreaChart;