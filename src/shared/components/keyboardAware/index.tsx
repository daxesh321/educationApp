
import {normalize} from "@utils/ResponsiveDimension";
import React, {PureComponent} from "react";
import {ScrollView} from "react-native";
import {KeyboardAwareScrollView} from "react-native-keyboard-aware-scroll-view";
import styles from "./styles";

const keyboardAwareFunc = (Component: any) => {
	return class extends PureComponent {
		render = () => (
			<ScrollView
				showsVerticalScrollIndicator={false}
				keyboardShouldPersistTaps={"always"}
				style={styles.container}
				contentContainerStyle={styles.container}
				bounces={false}>
				<KeyboardAwareScrollView
					extraScrollHeight={normalize(80)}
					bounces={false}
					nestedScrollEnabled={true}
					style={styles.keyboardContainer}
					keyboardShouldPersistTaps={"always"}
					showsVerticalScrollIndicator={false}
					contentContainerStyle={styles.container}>
					<Component {...this.props} />
				</KeyboardAwareScrollView>
			</ScrollView>
		);
	};
};

export default keyboardAwareFunc;
