
import React from 'react';

import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { RootStackParamList } from '../types/navigation';
import Screen from '../components/Screen';

import {
  Difficulty,
  DIFFICULTY_LABELS,
  DIFFICULTY_DESCRIPTIONS,
} from '../utils/math';

import { C } from '../theme/colors';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'Levels'
>;

const LEVELS: {
  id: Difficulty;
  emoji: string;
  color: string;
}[] = [
  {
    id: 'easy',
    emoji: '🌱',
    color: '#2EB872',
  },
  {
    id: 'medium',
    emoji: '🔥',
    color: '#3498DB',
  },
  {
    id: 'hard',
    emoji: '⚡',
    color: '#F39C12',
  },
  {
    id: 'expert',
    emoji: '👑',
    color: '#9B59B6',
  },
];

export default function LevelScreen({
  navigation,
}: Props) {
  const startRace = (difficulty: Difficulty) => {
    navigation.navigate('Race', {
      difficulty,
    });
  };

  return (
    <Screen
      title="Qiyinlik darajasi"
      back={() => navigation.goBack()}
    >
      <Text style={styles.heading}>
        O‘z darajangni tanla 🏁
      </Text>

      <Text style={styles.subtitle}>
        Har bir poygada 20 ta matematik savol bo‘ladi.
      </Text>

      <View style={styles.grid}>
        {LEVELS.map(level => (
          <Pressable
            key={level.id}
            style={[
              styles.card,
              {
                borderColor: level.color,
              },
            ]}
            onPress={() => startRace(level.id)}
          >
            <Text style={styles.emoji}>
              {level.emoji}
            </Text>

            <Text
              style={[
                styles.levelName,
                {
                  color: level.color,
                },
              ]}
            >
              {DIFFICULTY_LABELS[level.id]}
            </Text>

            <Text style={styles.description}>
              {DIFFICULTY_DESCRIPTIONS[level.id]}
            </Text>

            <View
              style={[
                styles.startButton,
                {
                  backgroundColor: level.color,
                },
              ]}
            >
              <Text style={styles.startText}>
                Boshlash →
              </Text>
            </View>
          </Pressable>
        ))}
      </View>

      <View style={styles.info}>
        <Text style={styles.infoText}>
          🏆 Har bir to‘g‘ri javob uchun 10 ta yulduz
        </Text>

        <Text style={styles.infoText}>
          🚗 To‘g‘ri javob bersang, mashinang tezlashadi
        </Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  heading: {
    textAlign: 'center',
    fontSize: 22,
    fontWeight: '900',
    color: C.navy,
    marginTop: 8,
  },

  subtitle: {
    textAlign: 'center',
    color: C.muted,
    marginTop: 8,
    marginBottom: 20,
  },

  grid: {
    gap: 14,
  },

  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    borderWidth: 2,
    alignItems: 'center',
  },

  emoji: {
    fontSize: 32,
  },

  levelName: {
    fontSize: 22,
    fontWeight: '900',
    marginTop: 5,
  },

  description: {
    color: C.muted,
    fontSize: 13,
    textAlign: 'center',
    marginTop: 5,
  },

  startButton: {
    marginTop: 12,
    paddingVertical: 11,
    paddingHorizontal: 25,
    borderRadius: 10,
  },

  startText: {
    color: 'white',
    fontWeight: '900',
  },

  info: {
    backgroundColor: C.navy,
    padding: 16,
    borderRadius: 14,
    marginTop: 20,
    gap: 10,
  },

  infoText: {
    color: 'white',
    fontSize: 13,
    fontWeight: '700',
  },
});
