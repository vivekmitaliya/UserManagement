import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import SafeAreaContainer from '../../components/SafeAreaContainer';
import CommonText from '../../components/CommonText';
import styles from './styles';
import CustomTextInput from '../../components/CustomTextInput';
import { useState } from 'react';
import { strings } from '../../utils/strings';
import { typography } from '../../utils/typography';
import CustomButton from '../../components/CustomButton';
import { colors } from '../../utils/colors';
import Toast from 'react-native-toast-message';
import { validateEmail } from '../../utils/helper';
import { useDispatch } from 'react-redux';
import { callOnPost } from '../../config/Axios';
import { LOGIN } from '../../config/Axios/apis';

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const dispatch = useDispatch();

  const handleSignup = async () => {
    if (email == "") {
      Toast.show({
        type: strings.error,
        text1: strings.emailRequired,
      });
    } else if (email.includes("@") && !validateEmail(email)) {
      Toast.show({
        type: strings.error,
        text1: strings.validEmail,
      });
    } else if (password == "") {
      Toast.show({
        type: strings.error,
        text1: strings.passwordRequired,
      });
    } else if (password.length < 6) {
      Toast.show({
        type: strings.error,
        text1: strings.validPassword,
      });
    } else {
      Keyboard.dismiss();

      try {
        const payload = JSON.stringify({
          username: email,
          password: password,
        });

        const response = await dispatch(callOnPost(LOGIN, payload));

        console.log('response===>', response);


      } catch (error) {
        console.log('Sign up error==>', error);
        Toast.show({
          type: strings.error,
          text1: error?.message,
        });
      } finally {
        setEmail("");
        setPassword("");
      }
    }
  }

  return (
    <SafeAreaContainer>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
          <View style={styles.mainView}>
            <CommonText message={strings.signUp} textStyle={[typography.DMSansBold30]} />

            <CustomTextInput
              label={strings.email}
              placeholder={strings.emailPlaceholder}
              placeholderTextColor={colors.lightCharcoalGray}
              value={email}
              onChangeText={setEmail}
              email
              labelStyle={[typography.DMSansSemiBold16]}
              textInputStyle={[styles.emailInput, {
                borderColor: emailFocused ? colors.darkSkyBlue : colors.veryLightGray
              }]}
              onFocus={() => setEmailFocused(true)}
              onBlur={() => setEmailFocused(false)}
            />

            <CustomTextInput
              label={strings.password}
              placeholder={strings.passwordPlaceholder}
              placeholderTextColor={colors.lightCharcoalGray}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              labelStyle={[typography.DMSansSemiBold16]}
              textInputStyle={[styles.emailInput, {
                borderColor: passwordFocused ? colors.darkSkyBlue : colors.veryLightGray
              }]}
              onFocus={() => setPasswordFocused(true)}
              onBlur={() => setPasswordFocused(false)}
            />

            <CustomButton
              title={strings.signUp}
              titleStyle={[typography.DMSansSemiBold14, { color: colors.white }]}
              buttonStyle={[styles.signUpBtn, { backgroundColor: (email == "" || password == "") ? colors.gray : colors.royalBlue }]}
              onPress={handleSignup}
              disabled={email == "" || password == ""}
            />
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaContainer>
  );
};

export default LoginScreen;
