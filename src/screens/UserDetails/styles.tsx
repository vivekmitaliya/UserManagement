import { StyleSheet } from "react-native";
import { colors } from "../../utils/colors";
import { horizontalScale, verticalScale } from "../../utils/responsiveSize";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  mainView: {
    flex: 1,
    paddingVertical: verticalScale(16),
    gap: verticalScale(24),
  },
  header: {
    paddingVertical: verticalScale(16),
    paddingHorizontal: horizontalScale(16),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderBottomWidth: 1,
    borderColor: colors.lightCharcoalGray,
  },
  backBtnView: {
    position: "absolute",
    left: horizontalScale(16),
    width: horizontalScale(24),
    height: horizontalScale(24),
    alignItems: "center",
    justifyContent: "center",
  },
  userNameView: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: horizontalScale(16),
    gap: horizontalScale(10),
  },
  userImg: {
    width: horizontalScale(68),
    height: horizontalScale(68),
    borderRadius: 68,
    borderWidth: 1,
    borderColor: colors.lightCharcoalGray,
  },
  userDetailsView: {
    paddingHorizontal: horizontalScale(16),
    gap: verticalScale(8),
  },
  title: {
    borderBottomWidth: 1,
    borderColor: colors.gray,
    marginBottom: verticalScale(8),
  },
});
