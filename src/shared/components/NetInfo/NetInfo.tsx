import React from 'react';
import NetInfo, { useNetInfo } from '@react-native-community/netinfo';
import {
  Image,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import constant from '@components/NetInfo/constant';
import styles from '@components/NetInfo/NetInfo.style';
interface NetworkCheckProps {
  btnVisible?: boolean;
}

const NetworkCheck: React.FC<NetworkCheckProps> = ({ btnVisible }) => {
  const value = useNetInfo();
  return (
    !value?.isConnected && (
      <SafeAreaView style={styles.mainView}>
        <View style={styles.container}>
          <Image
            source={require('../NetInfo/network-signal.png')}
            style={styles.img}
          />
          <Text style={styles.textStyle}>{constant.TITLE}</Text>
          <Text style={styles.subTextStyle}>{constant.ERROR}</Text>
          {btnVisible && (
            <TouchableOpacity
              onPress={() => {
                NetInfo.refresh()
                  .then(res => console.log('NetInfo refresh res', res))
                  .catch(err => console.log('NetInfo refresh err', err));
              }}
              activeOpacity={0.7}
              style={styles.btnView}>
              <Text style={styles.btnTxt}>{constant.TRY_AGAIN}</Text>
            </TouchableOpacity>
          )}
        </View>
      </SafeAreaView>
    )
  );
};

export default NetworkCheck;
