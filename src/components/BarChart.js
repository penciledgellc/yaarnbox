import { Chart as ChartJS, registerables } from "chart.js";
import { Bar } from "react-chartjs-2";
import ChartDataLabels from "chartjs-plugin-datalabels";
ChartJS.register(...registerables);

const BarChart = ({ data, addListElementWrapper,  listElementWrapperClassName }) => {
    // console.log(data)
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
        labels: data.labels ? data.labels : "",
        datasets: [
            {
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
            title: {
                display: true,
                text: data.label ? data.label : data.title ? data.title : "",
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
        }
    };
    // scales: {
    //     x: [{
    //         gridLines: {
    //             display: false
    //         }
    //     }],
    //     y: [{
    //         gridLines: {
    //             display: false
    //         }
    //     }],
    // },

    return <>
        {
            ((!data.data) && (!data.datasets)) ? <></> :
            
            addListElementWrapper ? <li className={listElementWrapperClassName ? listElementWrapperClassName : ""}>
                <Bar data={barData} options={options} plugins={[ChartDataLabels]} />   
            </li> : 
            <Bar data={barData} options={options} plugins={[ChartDataLabels]} />
        }
    </>
}

export default BarChart;