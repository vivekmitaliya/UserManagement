import React, { useMemo, ReactNode } from 'react';
import { StatusBar, View, StyleSheet, StatusBarStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../utils/colors';

interface SafeAreaContainerProps {
  children: ReactNode;
  backgroundColor?: string;
  barStyle?: StatusBarStyle;
}

const SafeAreaContainer: React.FC<SafeAreaContainerProps> = ({
  children,
  backgroundColor = colors.white,
  barStyle = 'dark-content',
}) => {
  const safeAreaBackground = useMemo(
    () => ({ backgroundColor }),
    [backgroundColor],
  );

  return (
    <View style={styles.container}>
      <SafeAreaView
        style={[styles.topSafeArea, safeAreaBackground]}
        edges={['top']}
      />
      <StatusBar
        backgroundColor={backgroundColor}
        barStyle={barStyle}
        hidden={false}
      />
      <View style={styles.content}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topSafeArea: {
    // Optional: add height or custom styling here
  },
  content: {
    flex: 1,
    backgroundColor: colors.white,
    elevation: -5,
  },
});

export default SafeAreaContainer;
