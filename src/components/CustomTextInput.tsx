import {
  KeyboardTypeOptions,
  Platform,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import CommonText from './CommonText';
import { useState } from 'react';
import { horizontalScale, verticalScale } from '../utils/responsiveSize';
import { colors } from '../utils/colors';
import { typography } from '../utils/typography';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

interface CustomButtonProps {
  onPress?: () => void;
  label?: string;
  ref?: any;
  value?: string;
  onChangeText?: any;
  placeholder?: string;
  placeholderTextColor?: string;
  maxLength?: number;
  keyboardType?: KeyboardTypeOptions;
  secureTextEntry?: boolean;
  multiline?: any;
  email?: boolean;
  textInputStyle?: any;
  textInputStyleCommon?: any;
  onBlur?: any;
  onFocus?: any;
  startIcon?: any;
  numberOfLines?: number;
  editable?: boolean;
  labelStyle?: any;
  onSubmitEditing?: () => void;
}

const CustomTextInput: React.FC<CustomButtonProps> = ({
  label,
  ref,
  value,
  onChangeText,
  placeholder,
  placeholderTextColor,
  secureTextEntry,
  maxLength,
  keyboardType,
  multiline,
  textInputStyle,
  email,
  textInputStyleCommon,
  onBlur,
  onFocus,
  numberOfLines,
  startIcon,
  labelStyle,
  editable,
  onSubmitEditing,
  ...props
}) => {
  const [isSecure, setIsSecure] = useState(secureTextEntry);

  return (
    <View>
      {label && (
        <CommonText
          message={label}
          textStyle={[
            typography.DMSansMedium12,
            { color: colors.black },
            labelStyle,
          ]}
        />
      )}

      <View style={[styles.inputView, textInputStyle]}>
        {startIcon && (
          <View
            style={{
              alignSelf: multiline && 'baseline',
              paddingTop: multiline && verticalScale(12),
            }}
          >
            {startIcon}
          </View>
        )}

        <TextInput
          ref={ref}
          value={value}
          onChangeText={onChangeText}
          style={[
            typography.DMSansRegular12,
            styles.textInput,
            textInputStyleCommon,
            {
              paddingBottom: Platform.OS == 'android' && verticalScale(12),
            },
          ]}
          placeholder={placeholder}
          placeholderTextColor={placeholderTextColor || colors.gray}
          secureTextEntry={isSecure}
          allowFontScaling={false}
          {...props}
          maxLength={maxLength}
          keyboardType={keyboardType}
          multiline={multiline}
          onFocus={onFocus}
          textAlignVertical={multiline ? 'top' : 'auto'}
          onBlur={onBlur}
          numberOfLines={numberOfLines}
          editable={editable}
          onSubmitEditing={onSubmitEditing}
        />

        {secureTextEntry && (
          <TouchableOpacity
            style={styles.iconContainer}
            onPress={() => setIsSecure(!isSecure)}
          >
            {isSecure ? (
              <Icon name="eye" size={24} color={colors.black} />
            ) : (
              <Icon name="eye-off" size={24} color={colors.black} />
            )}
          </TouchableOpacity>
        )}

        {email && (
          <Icon name="email" size={24} color={colors.black} />
        )}
      </View>
    </View>
  );
};

export default CustomTextInput;

const styles = StyleSheet.create({
  inputView: {
    backgroundColor: colors.white,
    height: verticalScale(46),
    width: '100%',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: horizontalScale(14),
    borderWidth:1,
    borderColor: colors.veryLightGray,
  },
  textInput: {
    flex: 1,
    height: verticalScale(46),
  },
  iconContainer: {
    height: '100%',
    width: '15%',
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  clearBtnView: {
    width: horizontalScale(24),
    height: horizontalScale(24),
    alignItems: 'center',
    justifyContent: 'center',
  },
});
