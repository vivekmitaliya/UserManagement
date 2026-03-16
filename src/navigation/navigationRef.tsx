import { createNavigationContainerRef } from '@react-navigation/native';
import { RootStackParamList } from './RootStackParamList';

export const navigationRef = createNavigationContainerRef<RootStackParamList>();

export function navigate(name: string, params?: any) {
  if (navigationRef.isReady()) {
    navigationRef.navigate(name, params);
  }
}

export function resetTo(name: string) {
  if (navigationRef.isReady()) {
    navigationRef.reset({
      index: 0,
      routes: [{ name }],
    });
  }
}
