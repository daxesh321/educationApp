import { RAZORPAY_KEY_ID } from "@shared/constant/appConfig";
import {COLORS} from "@shared/theme/colors";
import {Alert} from "react-native";
import RazorpayCheckout, {CheckoutOptions} from "react-native-razorpay";

export const paymentRequest = (orderId: string, amount: number) => {
	const options: CheckoutOptions = {
		description: "Credits towards consultation",
		image: "https://i.imgur.com/3g7nmJC.jpg",
		currency: "INR",
		key: RAZORPAY_KEY_ID,
		name: "Accquaint",
		amount: amount,
		order_id: orderId,
		theme: {color: COLORS.PRIMARY_COLOR,backdrop_color:'red'}
	};

	RazorpayCheckout.open(options)
		.then(data => {
			Alert.alert(`Success: ${data.razorpay_payment_id}`);
		})
		.catch(error => {
			Alert.alert(`Error: ${error.code} | ${error.description}`);
		});
};
