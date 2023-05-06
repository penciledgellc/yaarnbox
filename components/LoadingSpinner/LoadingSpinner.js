import { ActivityIndicator, StyleSheet, View } from "react-native"

export default LoadingSpinner = ({ style, spinnerColor }) => {
    return (
        <>
            <View style={Object.assign({}, loadingSpinnerStyle, style)}>
                <ActivityIndicator color={spinnerColor ? spinnerColor : "#fff"} />
            </View>
        </>
    )
}

const loadingSpinnerStyle = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignContent: "center",
    }
})
