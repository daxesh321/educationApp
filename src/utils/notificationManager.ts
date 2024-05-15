import {PermissionsAndroid} from "react-native";
import {isAndroid} from "./deviceInfo";
import messaging from "@react-native-firebase/messaging";
import {useEffect} from "react";
import { NOTIFICATION_TYPE } from "@shared/constant/appConfig";
import NavigatorService from "@navigation/navigationService";
import { SCREENS } from "@shared/constant";


interface NavigationData {
    screen_type?: string; // Assuming screen_type is a string
}
export const getFCMToken = async () => {
	messaging().onTokenRefresh(token => {
	  console.log('getFCMToken refreshToken', token);
	});
  
	try {
	  await messaging().registerDeviceForRemoteMessages();
	  const fcmToken = await messaging().getToken();
	  console.log('fcmToken generate', fcmToken);
  
	  if (fcmToken) {
		await messaging().subscribeToTopic('triggerAccquaint');
		return fcmToken;
	  }
	} catch (error) {
	  console.log('error in getToken', error);
	}
  };
  
  export const deleteFCMToken = async () => {
	try {
	  const currentToken = await messaging().getToken();
	  if (currentToken) {
		await messaging().unsubscribeFromTopic('triggerAccquaint');
		await messaging().deleteToken();
	  }
	} catch (error) {
	  console.log('Error deleting FCM token:', error);
	}
  };

const NotificationManager = () => {
	useEffect(() => {
		getFCMToken()
		checkPermission();
		handlePushNotification();
	}, []);

	const handleNotificationRedirection = (navigationData:NavigationData| undefined)=>{
		if(navigationData?.screen_type)
			{
				switch (navigationData?.screen_type) {
					case NOTIFICATION_TYPE.DASHBOARD:
						NavigatorService.navigate(SCREENS.DASHBOARD)
						break;
					default:
						NavigatorService.navigate(SCREENS.DASHBOARD)
						break;
				}
			}
	}

	const handlePushNotification = () => {
		messaging().setBackgroundMessageHandler(async remoteMessage => {
			console.log("Message handled in the background!", remoteMessage);
		});

		messaging().onMessage(mainNotification => {
			console.log("🚀 ~ messaging ~ mainNotification:", mainNotification);
		});

		messaging().onNotificationOpenedApp(remoteMessage => {
			console.log("🚀 ~ messaging ~ remoteMessage:", remoteMessage);
			handleNotificationRedirection(remoteMessage.data)
		});

	};

	const requestPermission = async () => {
		const authStatus = await messaging().requestPermission();
		const enabled =
			authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
			authStatus === messaging.AuthorizationStatus.PROVISIONAL;

		console.log("Authorization status enabled:", enabled);

		if (enabled) {
			console.log("Authorization status:", authStatus);
		} else {
			console.log("checkPermission 22222", enabled);
			checkPermission();
		}
	};

	const checkPermission = async () => {
		try {
			if (!isAndroid()) {
				await messaging().requestPermission();
			} else {
				const response = await PermissionsAndroid.request(
					PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS
				);
				console.log("🚀 ~ checkPermission ~ response:", response);
			}
			const enabledPermission = await messaging().hasPermission();
			console.log(
				"🚀 ~ checkPermission ~ enabledPermission:",
				enabledPermission
			);
			if (!enabledPermission) {
				requestPermission();
			}
		} catch (error) {
			console.log("🚀 ~ checkPermission ~ error:", error);
		}
	};
	return null;
};

export default NotificationManager;
