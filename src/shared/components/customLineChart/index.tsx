import React from "react";
import {LineChart} from "react-native-chart-kit";
import {View} from "react-native";
import {COLORS} from "@shared/theme/colors";
import {normalize} from "@utils/ResponsiveDimension";
import styles from "./styles";

interface CustomLineChartProps {
	data: {
		labels: string[];
		datasets: {data: number[]}[];
	};
}

const CustomLineChart: React.FC<CustomLineChartProps> = ({data}) => {
	return (
		<LineChart
			data={data}
			width={400}
			height={183}
			chartConfig={{
				backgroundColor: COLORS.WHITE,
				backgroundGradientFrom: COLORS.WHITE, // Gradient starting color
				backgroundGradientTo: COLORS.WHITE, // Gradient ending color
				decimalPlaces: 0, // Number of decimal places to display
				color: () => COLORS.TRANSPARENT_GRAY, // Text color (white in this case)
				labelColor: () => COLORS.TRANSPARENT_DARK_GRAY, // Label color (white in this case)
				fillShadowGradientFrom: COLORS.RED80,
				fillShadowGradientTo: COLORS.YELLOW20,
				fillShadowGradientFromOpacity: 0.3,
				fillShadowGradientToOpacity: 0.3,
				propsForDots: {
					strokeWidth: "2"
				}
			}}
			style={styles.linechartContainer}
			bezier
			fromZero
			transparent
			segments={9} //how many value display in y ax
		/>
	);
};

export default CustomLineChart;
