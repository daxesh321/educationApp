
import { COLORS } from '@shared/theme/colors';
import { FONT_FAMILY } from '@shared/theme/fontFamily';
import { normalize } from '@utils/ResponsiveDimension';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    backgroundColor: COLORS.COLOR_RGBA_00005,
  },
  modalContent: {
    backgroundColor: COLORS.WHITE,
    padding:normalize(20),
    borderTopLeftRadius:normalize(10),
    borderTopRightRadius:normalize(10),
    width: '100%',
    maxHeight:'70%',
  },
  modalTitle: {
    fontSize: normalize(18),
    fontFamily:FONT_FAMILY.MONTSERRAT_BOLD ,
    marginBottom: normalize(30),
    color:COLORS.BLACK
  },
  input: {
    borderWidth: normalize(1),
    borderColor: COLORS.GRAY_30,
    borderRadius: normalize(5),
    padding: normalize(10),
    marginBottom: normalize(10),
  },
  saveButton: {
    backgroundColor: COLORS.PRIMARY_COLOR,
    borderRadius: normalize(5),
    padding: normalize(10),
    alignItems: 'center',
    marginTop: normalize(10),
  },
  saveButtonText: {
    color: COLORS.WHITE,
    fontFamily: FONT_FAMILY.MONTSERRAT_SEMI_BOLD,
  },
  closeButton: {
    backgroundColor: COLORS.PRIMARY_COLOR,
    borderRadius: normalize(5),
    padding: normalize(10),
    alignItems: 'center',
    marginTop: normalize(10),
  },
  closeButtonText: {
    color: COLORS.WHITE,
    fontFamily: FONT_FAMILY.MONTSERRAT_SEMI_BOLD,
  },
});

export default styles;
