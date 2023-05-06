import { View } from "react-native"
import { colors } from "../../config/colors"

export default SplashScreenIndicator = ({ currentIndex, loopIndex, style }) => {
    return (
        <View style={[
            style, currentIndex === loopIndex && { 
                width: 32,
                backgroundColor: colors.blueColor1,
            }
        ]}></View>
    )
}