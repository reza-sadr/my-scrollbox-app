import { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { LED } from '../theme';

export default function LandscapeScreen({ text, color, speed, width, height, onTapCycle }) {
  const displayText = ' ' + (text.replace(/\s+/g, ' ').trim() || 'TYPE A MESSAGE ON THE OTHER SIDE →');
  const fontSize = Math.floor(height);

  const [textWidth, setTextWidth] = useState(0);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let raf;
    let last = 0;
    const tick = (ts) => {
      if (!last) last = ts;
      const dt = (ts - last) / 1000;
      last = ts;
      setOffset(prev => {
        let next = prev + dt * speed;
        if (textWidth > 0) {
          const max = textWidth + width;
          if (next > max) next -= max;
          else if (next < 0) next += max;
        }
        return next;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [speed, textWidth, width]);

  return (
    <Pressable
      onPress={onTapCycle}
      style={{ flex: 1, backgroundColor: '#030303', overflow: 'hidden' }}
    >
      {/* scrolling text */}
      <View style={{
        position: 'absolute', top: 0, bottom: 0, left: 0,
        width: 100000,
        flexDirection: 'row', alignItems: 'center',
        transform: [{ translateX: width - offset }],
      }}>
        <Text
          onLayout={(e) => setTextWidth(e.nativeEvent.layout.width)}
          style={{
            fontFamily: LED, fontSize, color,
            letterSpacing: fontSize * 0.1,
            textShadowColor: color,
            textShadowRadius: Math.max(8, fontSize * 0.16),
            textShadowOffset: { width: 0, height: 0 },
            includeFontPadding: false,
            lineHeight: fontSize,
          }}
        >{displayText}</Text>
      </View>
    </Pressable>
  );
}
