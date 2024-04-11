import React, { useMemo } from 'react';
import { View, StyleProp, ViewStyle, Text, TouchableOpacity } from 'react-native';
import { useTheme } from '@react-navigation/native';
// import Icon from "react-native-dynamic-vector-icons";
/**
 * ? Local Imports
 */
import createStyles from './CardItem.style';

type CustomStyleProp = StyleProp<ViewStyle> | Array<StyleProp<ViewStyle>>;

interface ICardItemProps {
  style?: CustomStyleProp;
  data: any;
  onPress: () => void;
}

const CardItem: React.FC<ICardItemProps> = ({ style, data, onPress }) => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const { name, phone, language, star, fork } = data;

  const Header = () => (
    <>
      <Text>{name}</Text>
      <Text style={styles.descriptionTextStyle}>{phone}</Text>
    </>
  );

  const Language = () => (
    <View style={styles.languageContainer}>
      <View style={styles.languageColorStyle} />
      <Text style={styles.valueTextStyle}>{language}</Text>
    </View>
  );

  const Star = () => (
    <View style={styles.starContainer}>
      {/* <Icon name="star-o" type="FontAwesome" color={colors.text} /> */}
      <Text style={styles.valueTextStyle}>{star}</Text>
    </View>
  );

  const Fork = () => (
    <View style={styles.forkContainer}>
      {/* <Icon name="code-fork" type="FontAwesome" color={colors.text} /> */}
      <Text style={styles.valueTextStyle}>{fork}</Text>
    </View>
  );

  return (
    <TouchableOpacity style={[styles.container, style]} onPress={onPress}>
      <Header />
      <View style={styles.contentContainer}>
        <Language />
        <Star />
        <Fork />
      </View>
    </TouchableOpacity>
  );
};

export default CardItem;
