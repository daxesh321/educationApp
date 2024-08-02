import { RAZORPAY_KEY_ID } from "@shared/constant/appConfig";
import { COLORS } from "@shared/theme/colors";
import RazorpayCheckout, { CheckoutOptions } from "react-native-razorpay";
import { Alert } from "react-native";
import localStrings from "@shared/localization";

export const paymentRequest = async (orderId: string, amount: number) => {
  const options: CheckoutOptions = {
    description: "Credits towards consultation",
    image: "https://i.imgur.com/3g7nmJC.jpg",
    currency: "INR",
    key: RAZORPAY_KEY_ID,
    name: "Accquaint",
    amount: amount,
    order_id: orderId,
    theme: { color: COLORS.PRIMARY_COLOR, backdrop_color: 'red' }
  };

  try {
    const data = await RazorpayCheckout.open(options);
    Alert.alert(localStrings.rezorPayPayment.paymentSuccess, localStrings.rezorPayPayment.yourPaymentWassuccessful);
    return data;
  } catch (error: any) {
    if (error.code === 1) {
      Alert.alert(localStrings.rezorPayPayment.paymentCancelled, localStrings.rezorPayPayment.youHaveCancelledThePayment);
    } else {
      Alert.alert(localStrings.rezorPayPayment.PaymentError, localStrings.rezorPayPayment.anErrorOccurredDuringThePaymentProcess);
    }
  }
};
