import { Dimensions, View } from "react-native"
import { BarChart, LineChart } from "react-native-chart-kit"
import { chartConfig } from "../../utils/chartsConfig"

export default ChartDataItem = ({ dataItem }) => {
    // console.log(dataItem)
    return (
        !dataItem.data ? <></> :

        dataItem.type === "Bar" ? <>
            <View>
                <BarChart data={dataItem.data}
                    chartConfig={chartConfig} 
                    width={Dimensions.get("window").width}
                    height={210}
                    style={{
                        marginVertical: 8,
                        borderRadius: 16
                    }}
                    withInnerLines={false}
                />
            </View>
        </> : 

        dataItem.type === "Line" ? <>
            <View>
                <LineChart data={dataItem.data}
                    chartConfig={chartConfig} 
                    width={Dimensions.get("window").width}
                    height={210}
                    style={{
                        marginVertical: 8,
                        borderRadius: 16
                    }}
                    withInnerLines={false}
                />
            </View> 
        </> : <></>
    )
}