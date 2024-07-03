declare module 'react-native-config' {
    interface Env {
      BASE_URL: string;
      ENV: string;
      RAZORPAY_KEY_ID: string;
    }
  
    const Config: Env;
    export default Config;
  }
  