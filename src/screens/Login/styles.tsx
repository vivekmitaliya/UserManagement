import { StyleSheet } from 'react-native';
import { colors } from '../../utils/colors';
import { horizontalScale, verticalScale } from '../../utils/responsiveSize';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  mainView: {
    flex: 1,
    marginTop: verticalScale(80),
    paddingHorizontal: horizontalScale(16),
    alignItems:'center',
    gap: verticalScale(24)
  },
  emailInput:{
    marginTop: verticalScale(4)
  },
  signUpBtn:{
    width:'100%',
    marginTop: verticalScale(54),
    justifyContent:'center'
  }
});
