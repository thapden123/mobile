import React, { useEffect, useRef, useMemo } from 'react';
import { View, Animated } from 'react-native';
import { getStyles } from './Candle.styles';

export default function Candle({ width = 40, height = 80 }) {
  const flicker = useRef(new Animated.Value(1)).current;
  const styles = useMemo(() => getStyles(width, height), [width, height]);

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

  const scaleY = flicker.interpolate({ inputRange: [0.9, 1.08], outputRange: [0.92, 1.12] });
  const scaleX = flicker.interpolate({ inputRange: [0.9, 1.08], outputRange: [1.08, 0.94] });

  return (
    <View style={styles.container}>
      <View style={styles.flameWrapper}>
        <Animated.View style={[styles.flameScaleWrapper, { transform: [{ scaleX }, { scaleY }] }]}>
          <View style={styles.flameOuter}>
            <View style={styles.flameInner} />
          </View>
        </Animated.View>
      </View>

      <View style={styles.wick} />

      <View style={styles.body}>
        <View style={styles.waxTop} />
        <View style={styles.drip1} />
        <View style={styles.drip2} />
        <View style={styles.highlight} />
      </View>
    </View>
  );
}
