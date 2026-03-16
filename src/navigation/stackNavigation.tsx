import { NavigationContainer } from '@react-navigation/native';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { navigationRef } from './navigationRef';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './RootStackParamList';
import { useSelector } from 'react-redux';
import LoginScreen from '../screens/Login';
import HomeScreen from '../screens/Home';

const StackNavigator = () => {
  const RootStack = createNativeStackNavigator<RootStackParamList>();
  const insets = useSafeAreaInsets();
  const { accessToken } = useSelector((state: any) => state?.user);

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom }]}>
      <NavigationContainer ref={navigationRef}>
        <RootStack.Navigator
          screenOptions={{ headerShown: false }}
          initialRouteName={accessToken !== '' ? 'HomeScreen' : 'LoginScreen'}
        >
          <RootStack.Screen name="LoginScreen" component={LoginScreen} />
          <RootStack.Screen name="HomeScreen" component={HomeScreen} />
        </RootStack.Navigator>
      </NavigationContainer>
    </View>
  );
};

export default StackNavigator;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
