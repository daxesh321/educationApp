import { palette } from '@shared/theme/themes';
import { StyleSheet, TextStyle, ViewStyle } from 'react-native';

interface Style {
  container: ViewStyle;
  searchIcon: ViewStyle;
  input: TextStyle;
}
export default StyleSheet.create<Style>({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: palette.dullWhite,
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
    margin: 16,
  },
  searchIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: palette.text,
  },
});
