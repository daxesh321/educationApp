import React, {useEffect, FC} from "react";
import Navigation from "@navigation/index";
import {useDispatch} from "react-redux";
import {setErrorDispatch} from "@utils/errorHandling";
import CustomErrorModal from "@shared/components/customErrorModal";
import NetworkCheck from "@shared/components/networkCheckInfo";
import SnackBar from "@shared/components/customSnackBar";
import CustomLoader from "@shared/components/customLoader";
import NotificationManager from "@utils/notificationManager";

interface RootNavigationProps {}
const RootNavigation: FC<RootNavigationProps> = () => {
	const dispatch = useDispatch();
	useEffect(() => {
		setErrorDispatch(dispatch);
	}, []);
	return (
		<>
			<Navigation />
			<NotificationManager/>
			<CustomLoader/>
			<CustomErrorModal />
			<NetworkCheck btnVisible />
			<SnackBar />
		</>
	);
};

export default RootNavigation;
