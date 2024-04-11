import { StyleSheet, ViewStyle } from 'react-native';

interface Style {
  container: ViewStyle;
}
export default StyleSheet.create<Style>({
  container: {
    height: 45,
    width: '100%',
    borderColor: 'green',
    borderWidth: 1,
    padding: 5,
    borderRadius: 10,
  },
});
