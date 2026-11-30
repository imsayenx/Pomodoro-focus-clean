import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ContainerProvider } from './src/di/ContainerProvider';
import { PomodoroScreen } from './src/presentation/screens/PomodoroScreen';

export default function App() {
  return (
    <SafeAreaProvider>
      <ContainerProvider>
        <PomodoroScreen />
      </ContainerProvider>
    </SafeAreaProvider>
  );
}
