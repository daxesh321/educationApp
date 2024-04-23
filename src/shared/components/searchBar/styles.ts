import { FONT_FAMILY } from '@shared/theme/fontFamily';
import { palette } from '@shared/theme/themes';
import { normalize } from '@utils/ResponsiveDimension';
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
    borderRadius: normalize(10),
    paddingVertical: normalize(8),
    paddingHorizontal: normalize(12),
    margin: normalize(16),
  },
  searchIcon: {
    marginRight: normalize(8),
  },
  input: {
    flex: 1,
    fontSize: normalize(16),
    color: palette.text,
    fontFamily:FONT_FAMILY.MONTSERRAT_REGULAR
  },
});
