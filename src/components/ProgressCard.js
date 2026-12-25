import React, { useEffect, useRef } from 'react';

import {
  View,
  Text,
  StyleSheet,
  Animated,
} from 'react-native';

import Svg, { Circle } from 'react-native-svg';
import { C } from '../theme';

export default function ProgressCard({ stats }) {
  const percent = stats.total
    ? Math.round(stats.completed / stats.total * 100)
    : 0;

  const circumference = 2 * Math.PI * 40;

  const animation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animation, {
      toValue: percent,
      duration: 650,
      useNativeDriver: false,
    }).start();
  }, [percent, animation]);

  const progressWidth = animation.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.card}>
      <View style={styles.decor1} />
      <View style={styles.decor2} />

      <Text style={styles.label}>✦ BẢNG ĐIỀU KHIỂN CÁ NHÂN</Text>

      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>
            Kiến tạo{'\n'}thành công.
          </Text>

          <Text style={styles.description}>
            {stats.completed}/{stats.total} nhiệm vụ hoàn thành
          </Text>
        </View>

        <View style={styles.ring}>
          <Svg width={100} height={100} viewBox="0 0 100 100">
            <Circle
              cx="50"
              cy="50"
              r="40"
              stroke="#B29863"
              strokeWidth="7"
              fill="none"
            />

            {percent > 0 && (
              <Circle
                cx="50"
                cy="50"
                r="40"
                stroke="#21180C"
                strokeWidth="7"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={[
                  circumference * percent / 100,
                  circumference
                ]}
                rotation="-90"
                origin="50,50"
              />
            )}
          </Svg>

          <Text style={styles.percent}>{percent}%</Text>
        </View>
      </View>

      <View style={styles.track}>
        <Animated.View
          style={[styles.fill, { width: progressWidth }]}
        />
      </View>

      <Text style={styles.quote}>
        Kỷ luật hôm nay. Thành công ngày mai.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: C.gold,
    padding: 22,
    borderRadius: 25,
    overflow: 'hidden',
    marginVertical: 20,
  },
  decor1: {
    position: 'absolute',
    width: 210,
    height: 210,
    borderRadius: 105,
    borderWidth: 1,
    borderColor: '#EAD4A4',
    right: -60,
    top: -60,
  },
  decor2: {
    position: 'absolute',
    width: 170,
    height: 170,
    borderRadius: 85,
    borderWidth: 1,
    borderColor: '#EAD4A4',
    right: -40,
    top: -40,
  },
  label: {
    color: C.goldDark,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginVertical: 15,
  },
  title: {
    fontSize: 29,
    fontWeight: '900',
    lineHeight: 35,
    color: '#21180C',
  },
  description: {
    color: C.goldDark,
    fontSize: 12,
    marginTop: 9,
    lineHeight: 18,
  },
  ring: {
    width: 100,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  percent: {
    position: 'absolute',
    color: '#21180C',
    fontSize: 23,
    fontWeight: '900',
  },
  track: {
    height: 6,
    borderRadius: 6,
    backgroundColor: '#B29863',
    overflow: 'hidden',
  },
  fill: {
    height: 6,
    backgroundColor: '#21180C',
    borderRadius: 6,
  },
  quote: {
    color: C.goldDark,
    fontSize: 11,
    marginTop: 14,
    fontStyle: 'italic',
  },
});