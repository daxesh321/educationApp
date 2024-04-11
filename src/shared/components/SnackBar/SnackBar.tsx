import React, { useEffect, useState, useRef, useCallback } from 'react';
import {
  Image,
  Text,
  TouchableOpacity,
  DeviceEventEmitter,
  Animated,
  FlatList,
  View,
} from 'react-native';
import styles from '@components/SnackBar/SnackBar.style';

let CLOSE = require('./close.png');

interface SnackBarProps {}

type SnackbarDataProps = {
  title: string;
  type?: 'error' | 'success' | 'warning' | 'info';
  onClosePress?: () => void;
  duration?: number;
  key: number;
};

type ShowSnackbarProps = {
  title: string;
  type?: 'error' | 'success' | 'warning' | 'info';
  onClosePress?: () => void;
  duration?: number;
};

const BASE_ANIMATION_VALUE = 105;
const CHANGED_ANIMATION_VALUE = 15;

const SnackBarItem: React.FC<{
  item: SnackbarDataProps;
  backgroundColor: string;
  onRemoveItem: () => void;
  animRef: (func: any) => void;
}> = ({ item, backgroundColor, onRemoveItem, animRef }) => {
  const fadeAnim = useRef(new Animated.Value(BASE_ANIMATION_VALUE)).current;

  useEffect(() => {
    slideAnim(CHANGED_ANIMATION_VALUE);
  }, [fadeAnim]);

  useEffect(() => {
    animRef(slideAnim);
    const { duration = 3000 } = item;
    setTimeout(() => {
      onRemoveItem();
    }, duration);
  }, []);

  const slideAnim = (toValue: number, callback?: () => void) => {
    Animated.timing(fadeAnim, {
      toValue: toValue,
      duration: 200,
      useNativeDriver: true,
    }).start(() => {
      callback?.();
    });
  };

  return (
    <Animated.View
      style={[
        styles.snackBarView,
        {
          backgroundColor: backgroundColor,
          transform: [{ translateY: fadeAnim }],
        },
      ]}>
      <Text numberOfLines={2} style={styles.txtMsg}>
        {item?.title}
      </Text>
      <TouchableOpacity
        style={styles.closeView}
        onPress={() => {
          item?.onClosePress?.();
          onRemoveItem();
        }}>
        <Image source={CLOSE} style={styles.closeImg} />
      </TouchableOpacity>
    </Animated.View>
  );
};

export const showSnackbar = (data: ShowSnackbarProps) => {
  DeviceEventEmitter.emit('showSnackbar', data);
};

const SnackBar: React.FC<SnackBarProps> = () => {
  const [visible, setVisible] = useState<any>(false);
  const [value, setValue] = useState<Array<SnackbarDataProps>>([]);
  const currentStack = useRef(0);
  const animRef = useRef<(toValue: number, callback?: () => void) => void>();

  const handleStyle = (type?: 'error' | 'success' | 'warning' | 'info') => {
    let color;
    switch (type) {
      case 'error':
        color = '#FF3632';
        break;
      case 'info':
        color = 'gray';
        break;
      case 'success':
        color = 'green';
        break;
      case 'warning':
        color = 'orange';
        break;
      default:
        color = 'black';
        break;
    }
    return color;
  };

  useEffect(() => {
    DeviceEventEmitter.addListener('showSnackbar', handleAddListner);

    return () => DeviceEventEmitter.removeAllListeners();
  }, [value.length]);

  const handleAddListner = useCallback(
    (data: any) => {
      currentStack.current = currentStack.current + 1;
      setVisible(true);
      setValue([
        ...value,
        { ...data, key: `${value.length + 1}${Date.now()}` },
      ]);
    },
    [value.length],
  );

  const removeItem = (key: number) => {
    setValue(prevData => {
      const data = [...prevData];
      const dataIndex = data.findIndex(val => {
        return key === val.key;
      });
      if (data?.[dataIndex] !== undefined) {
        data.splice(dataIndex, 1);

        if (currentStack.current === 1) {
          animRef.current?.(BASE_ANIMATION_VALUE, emptyList);

          return prevData;
        }
        currentStack.current = currentStack.current - 1;
        return data;
      }
      return prevData;
    });
  };

  const emptyList = () => {
    currentStack.current = currentStack.current - 1;
    setValue([]);
    setVisible(false);
  };

  const getAnimationRef = (
    animationFunc: (toValue: number, callback?: () => void) => void,
  ) => {
    animRef.current = animationFunc;
  };

  return (
    visible && (
      <View style={styles.snackBarListBase}>
        <FlatList
          style={styles.snackBarList}
          bounces={false}
          data={value}
          keyExtractor={item => `${item.key}`}
          renderItem={({ item }) => (
            <SnackBarItem
              item={item}
              backgroundColor={handleStyle(item.type)}
              onRemoveItem={() => removeItem(item.key)}
              animRef={getAnimationRef}
            />
          )}
        />
      </View>
    )
  );
};

export default SnackBar;
