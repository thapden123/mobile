import React, { useEffect, useRef } from 'react';
import { View, Animated } from 'react-native';

export default function Candle({ width = 40, height = 80 }) {
  const flicker = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const runFlicker = () => {
      Animated.sequence([
        Animated.timing(flicker, { toValue: 1.08, duration: 120, useNativeDriver: true }),
        Animated.timing(flicker, { toValue: 0.90, duration: 100, useNativeDriver: true }),
        Animated.timing(flicker, { toValue: 1.04, duration: 130, useNativeDriver: true }),
        Animated.timing(flicker, { toValue: 0.93, duration: 90,  useNativeDriver: true }),
      ]).start(() => runFlicker());
    };

    runFlicker();
  }, []);

  const flameW = width * 0.5;
  const flameH = width * 0.75;

  const scaleY = flicker.interpolate({ inputRange: [0.9, 1.08], outputRange: [0.92, 1.12] });
  const scaleX = flicker.interpolate({ inputRange: [0.9, 1.08], outputRange: [1.08, 0.94] });

  return (
    <View style={{ alignItems: 'center' }}>
      <View style={{ height: flameH + width * 0.8, alignItems: 'center', justifyContent: 'flex-end' }}>
        <Animated.View style={{ transform: [{ scaleX }, { scaleY }], alignItems: 'center' }}>
          <View style={{
            width: flameW,
            height: flameH,
            backgroundColor: '#FFA726',
            borderTopLeftRadius: flameW * 0.5,
            borderTopRightRadius: flameW * 0.5,
            borderBottomLeftRadius: flameW * 0.35,
            borderBottomRightRadius: flameW * 0.35,
            alignItems: 'center',
            justifyContent: 'flex-end',
            shadowColor: '#FF6F00',
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 0.9,
            shadowRadius: 10,
            elevation: 8,
          }}>
            <View style={{
              position: 'absolute',
              bottom: flameH * 0.1,
              width: flameW * 0.45,
              height: flameH * 0.55,
              borderRadius: flameW * 0.25,
              backgroundColor: '#FFF9C4',
            }} />
          </View>
        </Animated.View>
      </View>

      <View style={{
        width: Math.max(2, width * 0.055),
        height: 8,
        backgroundColor: '#4E342E',
        marginTop: -2,
        borderRadius: 2,
      }} />

      <View style={{
        width,
        height,
        backgroundColor: '#FFF8E1',
        borderRadius: width * 0.08,
        marginTop: -2,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 1, height: 3 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 3,
      }}>
        <View style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 5, backgroundColor: '#FFE0B2', borderRadius: width * 0.08 }} />
        <View style={{ position: 'absolute', top: 0, left: width * 0.12, width: width * 0.2, height: height * 0.25, backgroundColor: '#FFE0B2', borderBottomLeftRadius: 10, borderBottomRightRadius: 10, opacity: 0.8 }} />
        <View style={{ position: 'absolute', top: 0, right: width * 0.2, width: width * 0.14, height: height * 0.14, backgroundColor: '#FFE0B2', borderBottomLeftRadius: 8, borderBottomRightRadius: 8, opacity: 0.8 }} />
        <View style={{ position: 'absolute', top: height * 0.08, left: width * 0.18, width: width * 0.1, height: height * 0.6, backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: 4 }} />
      </View>
    </View>
  );
}