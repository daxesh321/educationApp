import {StyleSheet, ViewStyle, TextStyle, ImageStyle} from 'react-native';
interface style {
  container: ViewStyle;
  textStyle: TextStyle;
  subTextStyle: TextStyle;
  img: ImageStyle;
  mainView: ViewStyle;
  btnView: ViewStyle;
  btnTxt: TextStyle;
}
const styles = StyleSheet.create<style>({
  container: {
    flex: 1,
    backgroundColor: 'white',
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  textStyle: {
    marginTop: 60,
    fontSize: 34,
    textAlign: 'center',
    color: 'black',

    fontWeight: '600',
  },
  subTextStyle: {
    marginTop: 10,
    fontSize: 18,
    textAlign: 'center',
    color: '#494F55',
    lineHeight: 28,
    fontWeight: '600',
  },
  img: {height: 200, width: 200, alignSelf: 'center'},
  mainView: {height: '100%', width: '100%'},
  btnView: {
    backgroundColor: '#FFB6C1',
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    width: '85%',
    borderRadius: 50,
    marginTop: 30,
  },
  btnTxt: {
    color: 'white',
    fontWeight: '600',
    fontSize: 22,
    letterSpacing: 2,
  },
});

export default styles;
