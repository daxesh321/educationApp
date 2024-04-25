import React, {FC} from "react";
import {View} from "react-native";
import styles from "./styles";
import LottieView from "lottie-react-native";
import Animation from "@assets/animation";
import {useSelector} from "react-redux";
import {RootState} from "@redux/configureStore";

interface CustomLoaderProps {}
const CustomLoader: FC<CustomLoaderProps> = () => {
	const isShowLoader = useSelector(
		(state: RootState) => state.loaderWrapperSlice.isShowLoader
	);
	return (
		isShowLoader && (
			<View style={styles.container}>
				<LottieView
					autoPlay
					source={Animation.LOADER}
					loop
					style={styles.lottieContainer}
				/>
			</View>
		)
	);
};

export default CustomLoader;
