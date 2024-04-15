import {Platform} from "react-native";
import DeviceInfo from "react-native-device-info";

export const getPlatform = () => {
	return Platform.OS;
};
export const isAndroid = () => {
	return Platform.OS === "android";
};

export const getVersionCode = () => {
	return DeviceInfo.getVersion();
};

export const getBuildNumber = () => {
	return DeviceInfo.getBuildNumber();
};

export const getReadableVersion = () => {
	return DeviceInfo.getReadableVersion();
};

export const isTablet = () => {
	return DeviceInfo.isTablet();
};

export const getAppVersion = () => {
	if (Platform.OS === "android") {
		return getVersionCode();
	} else {
		return getReadableVersion();
	}
};
export const getDeviceId = () => {
	return DeviceInfo.getDeviceId();
};
export const getDeviceType = () => {
	return DeviceInfo.getDeviceType();
};
export const getCarrier = () => {
	DeviceInfo.getCarrier().then(carrier => {
		return carrier;
	});
};
export const getIpAddress = () => {
	DeviceInfo.getIpAddress().then(ip => {
		return ip;
	});
};
