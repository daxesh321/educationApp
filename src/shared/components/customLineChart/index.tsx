import React from 'react';
import { LineChart } from 'react-native-chart-kit';
import { View } from 'react-native';
import { COLORS } from '@shared/theme/colors';
import { normalize } from '@utils/ResponsiveDimension';
import styles from './styles';

interface CustomLineChartProps {
    data: {
        labels: string[];
        datasets: { data: number[] }[];
    }; // Define the type for your data
   
}

const CustomLineChart: React.FC<CustomLineChartProps> = ({ data }) => {
    return (
        <View style={styles.container}>
            <LineChart
                data={data}
                width={normalize(350)}
                height={normalize(183)}
                chartConfig={{
                    backgroundColor: COLORS.WHITE,
                    backgroundGradientFrom: COLORS.WHITE,
                    backgroundGradientTo: COLORS.WHITE,
                    decimalPlaces: 0,
                    color: (opacity = 1) => COLORS.TRANSPARENT_GRAY,
                    labelColor: (opacity = 1) => COLORS.TRANSPARENT_DARK_GRAY,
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
                segments={9}
            />
        </View>
    );
};

export default CustomLineChart
