import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { View, useWindowDimensions } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts, ShareTechMono_400Regular } from '@expo-google-fonts/share-tech-mono';
import { VT323_400Regular } from '@expo-google-fonts/vt323';

import { TICKER_PALETTE } from './src/theme';
import PortraitScreen from './src/screens/PortraitScreen';
import LandscapeScreen from './src/screens/LandscapeScreen';

export default function App() {
  const [fontsLoaded] = useFonts({ ShareTechMono_400Regular, VT323_400Regular });
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;

  const [text, setText] = useState('Hello!!! :)');
  const [colorIdx, setColorIdx] = useState(5);
  const [speed] = useState(200);

  const color = TICKER_PALETTE[colorIdx];
  const cycleColor = () => setColorIdx(i => (i + 1) % TICKER_PALETTE.length);

  if (!fontsLoaded) {
    return <View style={{ flex: 1, backgroundColor: '#050505' }} />;
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="light" hidden />
      {isLandscape ? (
        <LandscapeScreen
          text={text}
          color={color}
          speed={speed}
          width={width}
          height={height}
          onTapCycle={cycleColor}
        />
      ) : (
        <PortraitScreen
          text={text}
          onChange={setText}
          color={color}
          palette={TICKER_PALETTE}
          onTapCycle={cycleColor}
        />
      )}
    </SafeAreaProvider>
  );
}
