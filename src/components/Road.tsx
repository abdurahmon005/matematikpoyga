
import React, { useEffect, useRef } from 'react';

import {
  Animated,
  StyleSheet,
  View,
} from 'react-native';

import Car from './Car';

// Komponent parametrlari
type RoadProps = {
  color: string;
  progress: number;
  opponentProgress: number;
};

// Yo'l o'lchamlari
const ROAD_HEIGHT = 260;
const CAR_HEIGHT = 65;

const START_BOTTOM = 10;
const MAX_TRAVEL = ROAD_HEIGHT - CAR_HEIGHT - 20;

export default function Road({
  color,
  progress,
  opponentProgress,
}: RoadProps) {

  // Yo'l chiziqlari animatsiyasi
  const roadOffset = useRef(
    new Animated.Value(0)
  ).current;

  // O'yinchi animatsiyasi
  const playerPosition = useRef(
    new Animated.Value(0)
  ).current;

  // Raqib animatsiyasi
  const opponentPosition = useRef(
    new Animated.Value(0)
  ).current;

  // Yo'l chiziqlarini harakatlantirish
  useEffect(() => {
    const animation = Animated.loop(
      Animated.timing(roadOffset, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      })
    );

    animation.start();

    return () => {
      animation.stop();
    };
  }, [roadOffset]);

  // O'yinchi harakati
  useEffect(() => {
    Animated.timing(playerPosition, {
      toValue: Math.min(Math.max(progress, 0), 100),
      duration: 450,
      useNativeDriver: true,
    }).start();
  }, [progress, playerPosition]);

  // Raqib harakati
  useEffect(() => {
    Animated.timing(opponentPosition, {
      toValue: Math.min(Math.max(opponentProgress, 0), 100),
      duration: 450,
      useNativeDriver: true,
    }).start();
  }, [opponentProgress, opponentPosition]);

  // Progressni pikselga aylantirish
  const playerTranslateY = playerPosition.interpolate({
    inputRange: [0, 100],
    outputRange: [0, -MAX_TRAVEL],
    extrapolate: 'clamp',
  });

  const opponentTranslateY = opponentPosition.interpolate({
    inputRange: [0, 100],
    outputRange: [0, -MAX_TRAVEL],
    extrapolate: 'clamp',
  });

  // Yo'l chiziqlari harakati
  const dashTranslateY = roadOffset.interpolate({
    inputRange: [0, 1],
    outputRange: [-52, 0],
  });

  return (
    <View style={styles.road}>

      {/* Yo'l chegaralari */}
      <View style={styles.lane} />

      {/* Harakatlanuvchi yo'l chiziqlari */}
      <Animated.View
        style={[
          styles.dashes,
          {
            transform: [
              { translateY: dashTranslateY },
            ],
          },
        ]}
      >
        {Array.from({ length: 8 }, (_, index) => (
          <View
            key={index}
            style={styles.dash}
          />
        ))}
      </Animated.View>

      {/* Raqib mashinasi */}
      <Animated.View
        style={[
          styles.enemy,
          {
            transform: [
              { translateY: opponentTranslateY },
            ],
          },
        ]}
      >
        <Car
          color="#49A8C4"
          scale={0.65}
        />
      </Animated.View>

      {/* O'yinchi mashinasi */}
      <Animated.View
        style={[
          styles.player,
          {
            transform: [
              { translateY: playerTranslateY },
            ],
          },
        ]}
      >
        <Car
          color={color}
          scale={0.9}
        />
      </Animated.View>

    </View>
  );
}

const styles = StyleSheet.create({

  road: {
    height: ROAD_HEIGHT,
    backgroundColor: '#35415D',
    borderRadius: 17,
    overflow: 'hidden',
    marginVertical: 14,
  },

  lane: {
    position: 'absolute',
    left: 12,
    right: 12,
    top: 0,
    bottom: 0,
    borderLeftWidth: 4,
    borderRightWidth: 4,
    borderColor: '#F4E1AC',
  },

  dashes: {
    position: 'absolute',
    left: '49%',
    top: -25,
  },

  dash: {
    width: 5,
    height: 29,
    backgroundColor: 'white',
    marginBottom: 23,
    borderRadius: 3,
  },

  player: {
    position: 'absolute',
    bottom: START_BOTTOM,
    left: '12%',
    zIndex: 2,
  },

  enemy: {
    position: 'absolute',
    bottom: START_BOTTOM,
    right: '12%',
    zIndex: 2,
  },

});
