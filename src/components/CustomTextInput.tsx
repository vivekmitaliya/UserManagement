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
import { CloseEyeIcon, EmailIcon, OpenEyeIcon } from '../assets/icons';
import { horizontalScale, verticalScale } from '../utils/responsiveSize';
import { colors } from '../utils/colors';
import { typography } from '../utils/typography';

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
  // search?: boolean;
  startIcon?: any;
  numberOfLines?: number;
  // clear?: boolean;
  editable?: boolean;
  labelStyle?: any;
  onSubmitEditing?: () => void;
  // handleClearText?: () => void;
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
  // search,
  startIcon,
  // clear,
  labelStyle,
  editable,
  onSubmitEditing,
  // handleClearText,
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
            { color: colors.lightgrayBlue },
            labelStyle,
          ]}
        />
      )}

      <View style={[styles.inputView, textInputStyle]}>
        {/* {search && (
          <SearchInputIcon
            height={horizontalScale(16.2)}
            width={horizontalScale(16.2)}
          />
        )} */}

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
              <OpenEyeIcon
                height={horizontalScale(16)}
                width={horizontalScale(16)}
              />
            ) : (
              <CloseEyeIcon
                height={horizontalScale(16)}
                width={horizontalScale(16)}
              />
            )}
          </TouchableOpacity>
        )}

        {email && (
          <EmailIcon height={horizontalScale(16)} width={horizontalScale(16)} />
        )}

        {/* {clear && (
          <TouchableOpacity
            activeOpacity={0.6}
            onPress={handleClearText}
            style={styles.clearBtnView}
          >
            <CloseIcon
              height={horizontalScale(10)}
              width={horizontalScale(10)}
              color={colors.black}
            />
          </TouchableOpacity>
        )} */}
      </View>
    </View>
  );
};

export default CustomTextInput;

const styles = StyleSheet.create({
  inputView: {
    backgroundColor: colors.lightGray,
    height: verticalScale(46),
    width: '100%',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: horizontalScale(14),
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
