import React, { useRef, useEffect } from 'react';
import { Animated } from 'react-native';

export default function Rotate({ visible, children }) {
  const rotateZ = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(rotateZ, {
      toValue: visible ?1 : 0,
      duration: 150,
      useNativeDriver: true,
    }).start();
  }, [visible,rotateZ]);

  const rotation = rotateZ.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  return (
    <Animated.View
      style={[
        {
          transform: [{ rotateZ: rotation }],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
}