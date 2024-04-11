import { FONT_FAMILY } from '@shared/theme/fontFamily';
import { normalize } from '@utils/ResponsiveDimension';
import {ImageStyle, StyleSheet, TextStyle, ViewStyle} from 'react-native';
interface Style {
  container: ViewStyle;
  warningImage: ImageStyle;
  errorTitle: TextStyle;
  errorHeaderContainer: ViewStyle;
  footerDescription: TextStyle;
  retryContainer: ViewStyle;
  tryAgainTxt: TextStyle;
}

const styles = StyleSheet.create<Style>({
  container: {
    flex: 1,
    backgroundColor: 'black',
    paddingHorizontal: normalize(20),
  },
  warningImage: {
    height: normalize(150),
    width: normalize(150),
    marginTop: normalize(50),
  },
  errorTitle: {
    fontSize: normalize(22),
    marginVertical: normalize(15),
    color: '#EC675E',
    letterSpacing: normalize(2),
    fontFamily:FONT_FAMILY.EXTRA_BOLD
  },
  errorHeaderContainer: {alignItems: 'center'},
  footerDescription: {
    color: 'white',
    fontSize: normalize(16),
    letterSpacing: normalize(2),
    marginVertical: normalize(10),
    fontFamily:FONT_FAMILY.SEMI_BOLD
  },
  retryContainer: {
    width: '80%',
    borderRadius: normalize(10),
    backgroundColor: '#E9AA53',
    justifyContent: 'center',
    alignItems: 'center',
    padding: normalize(10),
    alignSelf: 'center',
    marginTop: normalize(10),
  },
  tryAgainTxt: {
    color: 'black',
    fontSize: normalize(18),
    fontFamily:FONT_FAMILY.SEMI_BOLD,
    letterSpacing: normalize(2),
  },
});

export default styles;
