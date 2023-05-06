import { StyleSheet, View } from "react-native"

export default HorizontalBorder = ({ style }) => {
    return (
        <>
            <View style={Object.assign({}, horizontalBorderStyle.border, style)} />
        </>
    )
}

const horizontalBorderStyle = StyleSheet.create({
    border: {
        borderBottomColor: "rgba(0, 0, 0, 0.06)",
        borderBottomWidth: StyleSheet.hairlineWidth,
    }
})