import {
	NavigationContainerRef,
	StackActions,
	CommonActions,
	ParamListBase
} from "@react-navigation/native";

let navigator: NavigationContainerRef<ParamListBase> | null;

const setTopLevelNavigator = (
	navigatorRef: NavigationContainerRef<ParamListBase> | null
) => {
	navigator = navigatorRef;
};

const navigate = (routeName: string, params?: object) => {
	if (navigator) {
		navigator.navigate(routeName, params);
	}
};

const reset = (routeName: string, params?: object) => {
	if (navigator) {
		navigator?.dispatch(
			CommonActions.reset({
				index: 0,
				routes: [{name: routeName, params}]
			})
		);
	}
};

const back = () => {
	if (navigator) {
		navigator.goBack();
	}
};

const popToTop = () => {
	if (navigator) {
		navigator.dispatch(StackActions.popToTop());
	}
};

const getActiveRouteName = (): string | undefined => {
	if (navigator) {
		const route = navigator.getCurrentRoute();
		return route ? route.name : undefined;
	}
	return undefined;
};

const fullReset = (routeName: string, params?: object) => {
	if (navigator) {
		navigator.dispatch(
			CommonActions.reset({
				index: 0,
				routes: [{name: routeName, params}]
			})
		);
	}
};

const NavigatorService = {
	navigate,
	back,
	popToTop,
	setTopLevelNavigator,
	reset,
	getActiveRouteName,
	fullReset
};

export default NavigatorService;
