import React from 'react';
import { StyleProp, Text, TextStyle } from 'react-native';
import { typography } from '../utils/typography';

interface CommonTextProps {
  message: string;
  textStyle?: StyleProp<TextStyle>;
  numberOfLines?: number;
  onPress?: () => void;
  disabled?: boolean;
}

const CommonText: React.FC<CommonTextProps> = ({
  message,
  textStyle,
  numberOfLines,
  onPress,
  disabled,
  ...props
}) => {
  return (
    <Text
      style={[typography.DMSansMedium12, textStyle]}
      numberOfLines={numberOfLines}
      allowFontScaling={false}
      onPress={onPress}
      disabled={disabled}
      {...props}
    >
      {message}
    </Text>
  );
};

export default CommonText;
