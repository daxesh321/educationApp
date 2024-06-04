import React, {FC} from "react";
import Navigation from "@navigation/index";
import CustomErrorModal from "@shared/components/customErrorModal";
import NetworkCheck from "@shared/components/networkCheckInfo";
import SnackBar from "@shared/components/customSnackBar";
import CustomLoader from "@shared/components/customLoader";
import NotificationManager from "@utils/notificationManager";

interface RootNavigationProps {}
const RootNavigation: FC<RootNavigationProps> = () => {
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
