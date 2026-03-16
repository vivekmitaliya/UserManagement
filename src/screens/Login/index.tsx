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
// import Icon from 'react-native-vector-icons/Fontisto';
// import MaterialDesignIcons from 'react-native-vector-icons/MaterialDesignIcons';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const LoginScreen = () => {
  return (
    <SafeAreaContainer>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
          <View style={styles.mainView}>
            <CommonText message="Login" />
            <Icon name="email" size={30} color="#900" />
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaContainer>
  );
};

export default LoginScreen;
