import { TextStyle } from 'react-native';
import { moderateScale } from './responsiveSize';
import { colors } from './colors';
import { fonts } from '../assets/fonts';

interface Typography {
  DMSansRegular11: TextStyle;
  DMSansRegular12: TextStyle;
  DMSansRegular13: TextStyle;
  DMSansRegular14: TextStyle;
  DMSansRegular16: TextStyle;
  DMSansRegular18: TextStyle;
  DMSansRegular20: TextStyle;
  DMSansRegular22: TextStyle;
  DMSansMedium8: TextStyle;
  DMSansMedium10: TextStyle;
  DMSansMedium12: TextStyle;
  DMSansMedium14: TextStyle;
  DMSansMedium16: TextStyle;
  DMSansMedium19: TextStyle;
  DMSansSemiBold10: TextStyle;
  DMSansSemiBold12: TextStyle;
  DMSansSemiBold14: TextStyle;
  DMSansSemiBold16: TextStyle;
  DMSansSemiBold18: TextStyle;
  DMSansSemiBold20: TextStyle;
  DMSansBold13: TextStyle;
  DMSansBold14: TextStyle;
  DMSansBold16: TextStyle;
  DMSansBold18: TextStyle;
  DMSansBold20: TextStyle;
  DMSansBold24: TextStyle;
  DMSansBold30: TextStyle;
  DMSansBold36: TextStyle;
  DMSansBold64: TextStyle;
}

export const typography: Typography = {
  //DMSans
  DMSansRegular11: {
    fontSize: moderateScale(11),
    fontFamily: fonts.DMSansRegular,
    lineHeight: moderateScale(15),
    color: colors.black,
  },
  DMSansRegular12: {
    fontSize: moderateScale(12),
    fontFamily: fonts.DMSansRegular,
    lineHeight: moderateScale(16),
    color: colors.black,
  },
  DMSansRegular13: {
    fontSize: moderateScale(13),
    fontFamily: fonts.DMSansRegular,
    lineHeight: moderateScale(18),
    color: colors.black,
  },
  DMSansRegular14: {
    fontSize: moderateScale(14),
    fontFamily: fonts.DMSansRegular,
    lineHeight: moderateScale(20),
    color: colors.black,
  },
  DMSansRegular16: {
    fontSize: moderateScale(16),
    fontFamily: fonts.DMSansRegular,
    lineHeight: moderateScale(22),
    color: colors.black,
  },
  DMSansRegular18: {
    fontSize: moderateScale(18),
    fontFamily: fonts.DMSansRegular,
    lineHeight: moderateScale(24),
    color: colors.black,
  },
  DMSansRegular20: {
    fontSize: moderateScale(20),
    fontFamily: fonts.DMSansRegular,
    lineHeight: moderateScale(26),
    color: colors.black,
  },
  DMSansRegular22: {
    fontSize: moderateScale(22),
    fontFamily: fonts.DMSansRegular,
    lineHeight: moderateScale(28),
    color: colors.black,
  },

  DMSansMedium8: {
    fontSize: moderateScale(8),
    fontFamily: fonts.DMSansMedium,
    lineHeight: moderateScale(10),
    color: colors.black,
  },
  DMSansMedium10: {
    fontSize: moderateScale(10),
    fontFamily: fonts.DMSansMedium,
    lineHeight: moderateScale(12),
    color: colors.black,
  },
  DMSansMedium12: {
    fontSize: moderateScale(12),
    fontFamily: fonts.DMSansMedium,
    lineHeight: moderateScale(16),
    color: colors.black,
  },
  DMSansMedium14: {
    fontSize: moderateScale(14),
    fontFamily: fonts.DMSansMedium,
    lineHeight: moderateScale(18),
    color: colors.black,
  },
  DMSansMedium16: {
    fontSize: moderateScale(16),
    fontFamily: fonts.DMSansMedium,
    lineHeight: moderateScale(20),
    color: colors.black,
  },
  DMSansMedium19: {
    fontSize: moderateScale(19),
    fontFamily: fonts.DMSansMedium,
    lineHeight: moderateScale(24),
    color: colors.black,
  },

  DMSansSemiBold10: {
    fontSize: moderateScale(10),
    fontFamily: fonts.DMSansSemiBold,
    lineHeight: moderateScale(14),
    color: colors.black,
  },
  DMSansSemiBold12: {
    fontSize: moderateScale(12),
    fontFamily: fonts.DMSansSemiBold,
    lineHeight: moderateScale(16),
    color: colors.black,
  },
  DMSansSemiBold14: {
    fontSize: moderateScale(14),
    fontFamily: fonts.DMSansSemiBold,
    lineHeight: moderateScale(20),
    color: colors.black,
  },
  DMSansSemiBold16: {
    fontSize: moderateScale(16),
    fontFamily: fonts.DMSansSemiBold,
    lineHeight: moderateScale(22),
    color: colors.black,
  },
  DMSansSemiBold18: {
    fontSize: moderateScale(18),
    fontFamily: fonts.DMSansSemiBold,
    lineHeight: moderateScale(24),
    color: colors.black,
  },
  DMSansSemiBold20: {
    fontSize: moderateScale(16),
    fontFamily: fonts.DMSansSemiBold,
    lineHeight: moderateScale(28),
    color: colors.black,
  },

  DMSansBold13: {
    fontSize: moderateScale(13),
    fontFamily: fonts.DMSansBold,
    lineHeight: moderateScale(18),
    color: colors.black,
  },
  DMSansBold14: {
    fontSize: moderateScale(14),
    fontFamily: fonts.DMSansBold,
    lineHeight: moderateScale(20),
    color: colors.black,
  },
  DMSansBold16: {
    fontSize: moderateScale(16),
    fontFamily: fonts.DMSansBold,
    lineHeight: moderateScale(24),
    color: colors.black,
  },
  DMSansBold18: {
    fontSize: moderateScale(18),
    fontFamily: fonts.DMSansBold,
    lineHeight: moderateScale(26),
    color: colors.black,
  },
  DMSansBold20: {
    fontSize: moderateScale(20),
    fontFamily: fonts.DMSansBold,
    lineHeight: moderateScale(28),
    color: colors.black,
  },
  DMSansBold24: {
    fontSize: moderateScale(24),
    fontFamily: fonts.DMSansBold,
    lineHeight: moderateScale(32),
    color: colors.black,
  },
  DMSansBold30: {
    fontSize: moderateScale(30),
    fontFamily: fonts.DMSansBold,
    lineHeight: moderateScale(40),
    color: colors.black,
  },
  DMSansBold36: {
    fontSize: moderateScale(36),
    fontFamily: fonts.DMSansBold,
    lineHeight: moderateScale(46),
    color: colors.black,
  },
  DMSansBold64: {
    fontSize: moderateScale(64),
    fontFamily: fonts.DMSansBold,
    lineHeight: moderateScale(74),
    color: colors.black,
  },
};
