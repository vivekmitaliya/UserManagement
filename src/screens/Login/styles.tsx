import { StyleSheet } from 'react-native';
import { colors } from '../../utils/colors';
import { verticalScale } from '../../utils/responsiveSize';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  mainView: {
    flex: 1,
    marginTop: verticalScale(16),
  },
});
