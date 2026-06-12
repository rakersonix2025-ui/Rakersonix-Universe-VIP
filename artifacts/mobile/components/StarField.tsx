import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, View } from "react-native";

type Star = {
  x: number;
  y: number;
  size: number;
  opacity: Animated.Value;
  delay: number;
};

const STAR_COUNT = 60;

function createStar(): Star {
  return {
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 0.5,
    opacity: new Animated.Value(Math.random()),
    delay: Math.random() * 3000,
  };
}

export default function StarField({ style }: { style?: object }) {
  const stars = useRef<Star[]>(
    Array.from({ length: STAR_COUNT }, createStar)
  ).current;

  useEffect(() => {
    stars.forEach((star) => {
      const animate = () => {
        Animated.sequence([
          Animated.timing(star.opacity, {
            toValue: 0.1,
            duration: 1500 + Math.random() * 2000,
            delay: star.delay,
            useNativeDriver: true,
          }),
          Animated.timing(star.opacity, {
            toValue: 0.9,
            duration: 1500 + Math.random() * 2000,
            useNativeDriver: true,
          }),
        ]).start(animate);
      };
      animate();
    });
  }, [stars]);

  return (
    <View style={[StyleSheet.absoluteFill, style]} pointerEvents="none">
      {stars.map((star, i) => (
        <Animated.View
          key={i}
          style={[
            styles.star,
            {
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: star.size,
              height: star.size,
              borderRadius: star.size / 2,
              opacity: star.opacity,
            },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  star: {
    position: "absolute",
    backgroundColor: "#ffffff",
  },
});
