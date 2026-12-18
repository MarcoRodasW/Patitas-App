import { useCallback, useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, type GestureResponderEvent, Platform, StyleSheet, useAnimatedValue } from 'react-native';

// Large enough to cover the whole button from any touch point
const BUBBLE_SIZE = 400;

// The pressable needs overflow: 'hidden' to clip the bubbles, and pointerEvents="box-only"
// to keep the touch location relative to itself, even when pressing its children
export function useBubbles(color = 'white') {
  const [bubbles, setBubbles] = useState<{ id: number; x: number; y: number }[]>([]);
  const nextBubbleId = useRef(0);
  const [reduceMotion, setReduceMotion] = useState(true);

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setReduceMotion);
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion);
    return () => subscription.remove();
  }, []);

  const removeBubble = useCallback((id: number) => {
    setBubbles(current => current.filter(bubble => bubble.id !== id));
  }, []);

  const addBubble = useCallback(({ nativeEvent }: GestureResponderEvent) => {
    if (reduceMotion) return;
    const bubble = { id: nextBubbleId.current++, x: nativeEvent.locationX, y: nativeEvent.locationY };
    setBubbles(current => [...current, bubble]);
  }, [reduceMotion]);

  return {
    addBubble, reduceMotion,
    bubbles: bubbles.map(bubble => (
      <Bubble key={bubble.id} {...bubble} color={color} onDone={removeBubble} />
    )),
  };
}

function Bubble({ id, x, y, color, onDone }: { id: number; x: number; y: number; color: string; onDone: (id: number) => void }) {
  const progress = useAnimatedValue(0);

  useEffect(() => {
    const animation = Animated.timing(progress, {
      toValue: 1,
      duration: 500,
      easing: Easing.out(Easing.quad),
      useNativeDriver: Platform.OS !== 'web',
    });
    animation.start(({ finished }) => {
      if (finished) onDone(id);
    });
    return () => animation.stop();
  }, [progress, id, onDone]);

  return (
    <Animated.View
      style={[
        styles.bubble,
        {
          backgroundColor: color,
          left: x - BUBBLE_SIZE / 2,
          top: y - BUBBLE_SIZE / 2,
          opacity: progress.interpolate({ inputRange: [0, 1], outputRange: [0.25, 0] }),
          transform: [{ scale: progress }],
        },
      ]}
    />
  )
}

const styles = StyleSheet.create({
  bubble: {
    position: 'absolute',
    width: BUBBLE_SIZE,
    height: BUBBLE_SIZE,
    borderRadius: BUBBLE_SIZE / 2,
  },
})
