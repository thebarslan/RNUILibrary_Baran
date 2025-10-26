import UIList from 'screens/UIList';
import { StatusBar } from 'react-native';

import './global.css';
import { ThemeProvider } from 'ui/Theme/ThemeContext';
import { ToasterProvider } from 'ui/Toaster/ToasterContext';
import { useTheme } from 'ui/Theme/useTheme';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

function AppContent() {
  const { isDark, theme } = useTheme();
  return (
    <>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.colors.card}
        translucent={false}
      />
      <SafeAreaView
        style={{ flex: 1, backgroundColor: theme.colors.background }}
        edges={['top', 'left', 'right']}>
        <UIList />
      </SafeAreaView>
    </>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider initialMode="auto">
        <ToasterProvider>
          <AppContent />
        </ToasterProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
