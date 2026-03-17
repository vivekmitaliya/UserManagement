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
    paddingTop: verticalScale(16),
    paddingHorizontal: horizontalScale(16),
    gap: verticalScale(24),
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: horizontalScale(12),
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: horizontalScale(10),
  },
  addUserBtn: {
    paddingVertical: verticalScale(10),
    paddingHorizontal: horizontalScale(14),
    borderRadius: 10,
  },
  logoutBtn: {
    paddingVertical: verticalScale(10),
    paddingHorizontal: horizontalScale(14),
    borderRadius: 10,
    backgroundColor: colors.gray,
  },

  //user list
  userListItem: {
    flexDirection: "row",
    paddingHorizontal: horizontalScale(16),
    paddingVertical: verticalScale(8),
    borderWidth: 1,
    borderRadius: 8,
    gap: horizontalScale(8),
    alignItems: "center",
    borderColor: colors.veryLightGray,
    marginBottom: verticalScale(16),
  },
  userImg: {
    width: horizontalScale(46),
    height: horizontalScale(46),
    borderRadius: 46,
    borderWidth: 1,
    borderColor: colors.lightCharcoalGray,
  },
  userInfoCol: {
    flex: 1,
    gap: verticalScale(4),
  },
  editBtn: {
    paddingHorizontal: horizontalScale(10),
    paddingVertical: verticalScale(8),
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.veryLightGray,
  },
});
