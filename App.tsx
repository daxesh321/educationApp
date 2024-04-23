import "react-native-gesture-handler";
import React from "react";
import {LogBox} from "react-native";
import SplashScreen from "react-native-splash-screen";
/**
 * ? Local Imports
 */

import {Provider} from "react-redux";
import {PersistGate} from "redux-persist/integration/react";
import {persistor, store} from "@redux/configureStore";
import RootNavigation from "@navigation/rootNavigation";
import ErrorBoundary from "@shared/components/customErrorBoundary";

LogBox.ignoreAllLogs();

const App = () => {
	React.useEffect(() => {
		setTimeout(() => {
			SplashScreen.hide();
		}, 750);
	}, []);

	return (
		<ErrorBoundary>
			<Provider store={store}>
				<PersistGate persistor={persistor}>
					<RootNavigation />
				</PersistGate>
			</Provider>
		</ErrorBoundary>
	);
};

export default App;
