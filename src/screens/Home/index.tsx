import { View } from 'react-native';
import SafeAreaContainer from '../../components/SafeAreaContainer';
import CommonText from '../../components/CommonText';

const HomeScreen = () => {
  return (
    <SafeAreaContainer>
      <View>
        <CommonText message="Login" />
      </View>
    </SafeAreaContainer>
  );
};

export default HomeScreen;
