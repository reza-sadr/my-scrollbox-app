import { useRef } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MONO } from '../theme';
import { withAlpha } from '../utils';

export default function PortraitScreen({ text, onChange, color, palette, onTapCycle }) {
  const inputRef = useRef(null);

  return (
    <Pressable
      onPress={() => {
        Keyboard.dismiss();
        onTapCycle();
      }}
      style={{ flex: 1, backgroundColor: '#050505' }}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          {/* top status row */}
          <View style={{
            paddingTop: 24, paddingHorizontal: 28,
            flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
          }}>
            <Text style={{
              fontFamily: MONO, fontSize: 13, letterSpacing: 3.5, color: '#fff',
            }}>● READY</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              {palette.map((c) => {
                const active = c === color;
                return (
                  <View key={c} style={{
                    width: 8, height: 8, borderRadius: 4, marginLeft: 4,
                    backgroundColor: active ? c : 'transparent',
                    borderWidth: 1,
                    borderColor: active ? c : withAlpha(c, '55'),
                    shadowColor: c,
                    shadowOpacity: active ? 0.9 : 0,
                    shadowRadius: 6,
                    shadowOffset: { width: 0, height: 0 },
                  }} />
                );
              })}
            </View>
          </View>

          {/* center column */}
          <View style={{
            flex: 1, alignItems: 'center', justifyContent: 'center',
            paddingHorizontal: 28,
          }}>
            {/* SCROLLBOX header */}
            <View style={{ marginBottom: 32, alignItems: 'center' }}>
              <Text style={{
                fontFamily: MONO, fontSize: 28, letterSpacing: 1.2,
                color, textShadowColor: color, textShadowRadius: 12,
                textShadowOffset: { width: 0, height: 0 },
              }}>MY SCROLLBOX</Text>
              <Text style={{
                fontFamily: MONO, fontSize: 12, letterSpacing: 5,
                color: '#fff', marginTop: 10, paddingLeft: 5,
              }}>BROADCAST YOUR MESSAGE</Text>
            </View>

            {/* the textbox */}
            <Pressable
              onPress={() => inputRef.current?.focus()}
              style={{
                width: '100%',
                borderWidth: 1,
                borderColor: withAlpha(color, '44'),
                borderRadius: 4,
                backgroundColor: '#0a0a0a',
                padding: 16,
                paddingTop: 18,
                paddingBottom: 18,
              }}
            >
              {/* corner brackets */}
              {[[0, 0], [1, 0], [0, 1], [1, 1]].map(([x, y]) => (
                <View key={`${x}-${y}`} style={{
                  position: 'absolute',
                  ...(x ? { right: -1 } : { left: -1 }),
                  ...(y ? { bottom: -1 } : { top: -1 }),
                  width: 10, height: 10,
                  borderTopWidth: y ? 0 : 2,
                  borderBottomWidth: y ? 2 : 0,
                  borderLeftWidth: x ? 0 : 2,
                  borderRightWidth: x ? 2 : 0,
                  borderColor: color,
                }} />
              ))}

              <Text style={{
                fontFamily: MONO, fontSize: 11, letterSpacing: 3,
                color: '#fff', marginBottom: 8,
              }}>MESSAGE →</Text>

              <TextInput
                ref={inputRef}
                value={text}
                onChangeText={onChange}
                multiline
                placeholder="TYPE SOMETHING..."
                placeholderTextColor="#333"
                autoCapitalize="characters"
                autoCorrect={false}
                style={{
                  fontFamily: MONO, fontSize: 20, fontWeight: '700',
                  letterSpacing: 0.8, color, padding: 0,
                  textShadowColor: color, textShadowRadius: 6,
                  textShadowOffset: { width: 0, height: 0 },
                  minHeight: 78, textAlignVertical: 'top',
                }}
              />

              <View style={{
                flexDirection: 'row', justifyContent: 'space-between',
                marginTop: 10,
              }}>
                <Text style={{
                  fontFamily: MONO, fontSize: 11, letterSpacing: 2.4, color: '#fff',
                }}>{text.length} CHR</Text>
                <Text style={{
                  fontFamily: MONO, fontSize: 11, letterSpacing: 2.4,
                  color: withAlpha(color, '88'),
                }}>▮</Text>
              </View>
            </Pressable>

            {/* rotation hint */}
            <View style={{
              marginTop: 44, flexDirection: 'row', alignItems: 'center',
              paddingHorizontal: 16, paddingVertical: 10,
              borderWidth: 1, borderStyle: 'dashed', borderColor: '#333', borderRadius: 4,
            }}>
              <Text style={{
                fontFamily: MONO, fontSize: 16, color: '#fff', marginRight: 14,
              }}>↻</Text>
              <Text style={{
                fontFamily: MONO, fontSize: 12, letterSpacing: 2.4, color: '#fff',
              }}>ROTATE TO BROADCAST</Text>
            </View>
          </View>

          {/* bottom hint */}
          <View style={{ paddingBottom: 24, alignItems: 'center' }}>
            <Text style={{
              fontFamily: MONO, fontSize: 11, letterSpacing: 3.5, color: '#fff',
            }}>TAP ANYWHERE · CHANGE COLOR</Text>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Pressable>
  );
}
