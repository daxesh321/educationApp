import {ImageStyle, StyleSheet, TextStyle, ViewStyle} from 'react-native';
interface style {
  mainView: ViewStyle;
  txtMsg: TextStyle;
  closeTxt: TextStyle;
  closeView: ViewStyle;
  closeImg:ImageStyle;
  snackBarView:ViewStyle;
  snackBarListBase: ViewStyle;
  snackBarList: ViewStyle;
}
const styles = StyleSheet.create<style>({
  mainView: {flex: 1, justifyContent: 'center'},
  snackBarView: {
    marginBottom: 15,
    width: '90%',
    backgroundColor: 'green',
    height: 50,
    alignSelf: 'center',
    borderRadius: 10,
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    shadowColor: '#171717',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.5,
    shadowRadius: 5,
    elevation: 5,
  },
  snackBarListBase: {
    position: 'absolute', bottom: 25
  },
  snackBarList: {
    paddingBottom: 15
  },
  txtMsg: {color: 'white', letterSpacing: 1, fontWeight: 'bold',width:'80%'},
  closeTxt: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
  },
  closeView: {padding: 5},
  closeImg:{height:13,width:13,tintColor:'white'}
});

export default styles;
