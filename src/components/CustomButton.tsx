import React from "react";
import { StyleSheet, TouchableOpacity } from "react-native";
import CommonText from "./CommonText";
import { horizontalScale, verticalScale } from "../utils/responsiveSize";
import { colors } from "../utils/colors";

interface CustomButtonProps {
  onPress?: () => void;
  title: string;
  buttonStyle?: any;
  titleStyle?: any;
  disabled?: any;
  startIcon?: any;
  endIcon?: any;
  activeOpacity?: number;
}

const CustomButton: React.FC<CustomButtonProps> = ({
  onPress,
  title,
  buttonStyle,
  titleStyle,
  disabled,
  startIcon,
  endIcon,
  activeOpacity,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={activeOpacity || 0.6}
      onPress={onPress}
      style={[styles.buttonView, buttonStyle]}
      disabled={disabled}
    >
      {startIcon && startIcon}
      <CommonText message={title} textStyle={titleStyle} />
      {endIcon && endIcon}
    </TouchableOpacity>
  );
};

export default CustomButton;

const styles = StyleSheet.create({
  buttonView: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: horizontalScale(18),
    paddingVertical: verticalScale(10),
    borderRadius: 8,
    backgroundColor: colors.royalBlue,
  },
});
