import { Chart as ChartJS, registerables } from "chart.js";
import { Bar } from "react-chartjs-2";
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
                <Bar data={barData} options={options} />   
            </li> : 
            <Bar data={barData} options={options} />
        }
    </>
}

export default BarChart;