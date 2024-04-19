import React, {useEffect} from "react";
import {FC} from "react";
import Navigation from "@navigation/index";
import NetworkCheck from "@shared/components/netInfo";
import SnackBar from "@shared/components/snackBar";
import {useDispatch} from "react-redux";
import {setErrorDispatch} from "@utils/errorHandling";
import CustomErrorModal from "@shared/components/customErrorModal";

interface RootNavigationProps {}
const RootNavigation: FC<RootNavigationProps> = () => {
	const dispatch = useDispatch();
	useEffect(() => {
		setErrorDispatch(dispatch);
	}, []);
	return (
		<>
			<Navigation />
			<CustomErrorModal />
			<NetworkCheck btnVisible />
			<SnackBar />
		</>
	);
};

export default RootNavigation;
