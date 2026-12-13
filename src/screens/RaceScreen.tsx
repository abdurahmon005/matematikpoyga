
import React, {
  useEffect,
  useRef,
  useState,
} from 'react';

import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Alert,
  Animated,
} from 'react-native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { RootStackParamList } from '../types/navigation';
import Screen from '../components/Screen';
import Road from '../components/Road';

import {
  makeQuestionSet,
  DIFFICULTY_LABELS,
  Difficulty,
} from '../utils/math';

import { useGame } from '../context/GameContext';
import { CARS } from '../data/cars';
import { C } from '../theme/colors';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'Race'
>;

const TOTAL_QUESTIONS = 20;
const STEP = 100 / TOTAL_QUESTIONS;
const ANIMATION_DURATION = 450;
const ANSWER_DELAY = 1500;

export default function RaceScreen({
  navigation,
  route,
}: Props) {
  const { difficulty } = route.params;
  const { award, selected } = useGame();

  // Savollar
  const [questions] = useState(() =>
    makeQuestionSet(difficulty, TOTAL_QUESTIONS)
  );

  const [correct, setCorrect] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [locked, setLocked] = useState(false);

  const [selectedAnswer, setSelectedAnswer] =
    useState<number | null>(null);

  const question = questions[
    Math.min(answered, TOTAL_QUESTIONS - 1)
  ];

  // Mashinalar harakati
  const [playerProgress, setPlayerProgress] = useState(0);
  const [opponentProgress, setOpponentProgress] = useState(0);

  const playerAnimation = useRef(
    new Animated.Value(0)
  ).current;

  const opponentAnimation = useRef(
    new Animated.Value(0)
  ).current;

  // O'yin holati
  const started = useRef(Date.now());
  const done = useRef(false);

  const timeoutRef = useRef<
    ReturnType<typeof setTimeout> | null
  >(null);

  // Vaqt hisoblagichi
  useEffect(() => {
    const timer = setInterval(() => {
      if (!done.current) {
        const elapsed = Math.floor(
          (Date.now() - started.current) / 1000
        );

        setSeconds(elapsed);
      }
    }, 1000);

    return () => {
      clearInterval(timer);

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  // O'yinchi mashinasini harakatlantirish
  const movePlayer = () => {
    const next = Math.min(
      playerProgress + STEP,
      100
    );

    setPlayerProgress(next);

    Animated.timing(playerAnimation, {
      toValue: next,
      duration: ANIMATION_DURATION,
      useNativeDriver: false,
    }).start();
  };

  // Raqib mashinasini harakatlantirish
  const moveOpponent = () => {
    const next = Math.min(
      opponentProgress + STEP,
      100
    );

    setOpponentProgress(next);

    Animated.timing(opponentAnimation, {
      toValue: next,
      duration: ANIMATION_DURATION,
      useNativeDriver: false,
    }).start();
  };

  // Javobni tekshirish
  const handleAnswer = (value: number) => {
    if (locked || done.current) {
      return;
    }

    // Javob tanlandi
    setLocked(true);
    setSelectedAnswer(value);

    const isCorrect = value === question.answer;

    const nextCorrect =
      correct + (isCorrect ? 1 : 0);

    const nextAnswered = answered + 1;

    setCorrect(nextCorrect);

    // Mashinalar harakati
    if (isCorrect) {
      movePlayer();
    } else {
      moveOpponent();
    }

    // Oxirgi savol
    if (nextAnswered >= TOTAL_QUESTIONS) {
      done.current = true;

      const earned =
        nextCorrect * 10 +
        (nextCorrect === TOTAL_QUESTIONS ? 20 : 0);

      const elapsed = Math.floor(
        (Date.now() - started.current) / 1000
      );

      award(earned);

      // Javob 1,5 soniya ko'rsatiladi
      timeoutRef.current = setTimeout(() => {
        navigation.replace('Result', {
          correct: nextCorrect,
          total: TOTAL_QUESTIONS,
          seconds: elapsed,
          earned,
          difficulty,
        });
      }, ANSWER_DELAY);

      return;
    }

    // 1,5 soniyadan keyin yangi savol
    timeoutRef.current = setTimeout(() => {
      setAnswered(nextAnswered);
      setSelectedAnswer(null);
      setLocked(false);
    }, ANSWER_DELAY);
  };

  // Poygadan chiqish
  const handleBack = () => {
    Alert.alert(
      'Poygadan chiqish',
      'Natija saqlanmaydi.',
      [
        {
          text: 'Qolish',
          style: 'cancel',
        },
        {
          text: 'Chiqish',
          onPress: () =>
            navigation.navigate('Levels'),
        },
      ]
    );
  };

  // Tanlangan avtomobil
  const selectedCar =
    CARS.find(car => car.id === selected) || CARS[0];

  return (
    <Screen title="Poyga" back={handleBack}>

      {/* Statistika */}
      <View style={styles.stats}>
        <Text style={styles.stat}>
          Savol {Math.min(answered + 1, TOTAL_QUESTIONS)}
          /{TOTAL_QUESTIONS}
        </Text>

        <Text style={styles.stat}>
          ⏱ {seconds}s
        </Text>

        <Text style={styles.stat}>
          ✓ {correct}
        </Text>
      </View>

      {/* Qiyinlik darajasi */}
      <Text style={styles.difficulty}>
        Daraja: {DIFFICULTY_LABELS[difficulty as Difficulty]}
      </Text>

      {/* Poyga yo'li */}
      <Road
        color={selectedCar.color}
        progress={playerProgress}
        opponentProgress={opponentProgress}
      />

      {/* Mashinalar progressi */}
      <View style={styles.progressPanel}>
        <Text style={styles.progressText}>
          🚗 Siz: {Math.round(playerProgress)}%
        </Text>

        <Text style={styles.progressText}>
          🏎️ Raqib: {Math.round(opponentProgress)}%
        </Text>
      </View>

      {/* Matematik savollar */}
      <View style={styles.panel}>

        <Text style={styles.finish}>
          Marra! 🏁
        </Text>

        <Text style={styles.caption}>
          To‘g‘ri javobni top va tezlash!
        </Text>

        <Text style={styles.question}>
          {question.expression} = ?
        </Text>

        {/* Javob variantlari */}
        <View style={styles.options}>
          {question.options.map((option, index) => {
            const isCorrect =
              option === question.answer;

            const isWrongSelected =
              locked &&
              selectedAnswer === option &&
              !isCorrect;

            return (
              <Pressable
                key={`${answered}-${index}`}
                disabled={locked}
                onPress={() => handleAnswer(option)}
                style={[
                  styles.option,

                  locked &&
                    isCorrect &&
                    styles.correctOption,

                  isWrongSelected &&
                    styles.wrongOption,
                ]}
              >
                <Text style={styles.optionText}>
                  {option}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Javob natijasi */}
        {locked && (
          <Text
            style={[
              styles.feedback,
              selectedAnswer === question.answer
                ? styles.correctFeedback
                : styles.wrongFeedback,
            ]}
          >
            {selectedAnswer === question.answer
              ? 'To‘g‘ri javob! 🚀'
              : `Noto‘g‘ri! Javob: ${question.answer}`}
          </Text>
        )}

      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },

  stat: {
    fontWeight: '800',
    color: C.navy,
    fontSize: 15,
  },

  difficulty: {
    textAlign: 'center',
    color: C.muted,
    fontWeight: '700',
    marginBottom: 8,
  },

  progressPanel: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 12,
    paddingHorizontal: 5,
  },

  progressText: {
    fontSize: 13,
    fontWeight: '700',
    color: C.navy,
  },

  panel: {
    backgroundColor: 'white',
    borderRadius: 18,
    padding: 18,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: C.green,
  },

  finish: {
    fontSize: 23,
    fontWeight: '900',
    color: C.navy,
  },

  caption: {
    color: C.muted,
    marginTop: 5,
    textAlign: 'center',
  },

  question: {
    fontSize: 30,
    fontWeight: '900',
    color: C.navy,
    marginVertical: 17,
    textAlign: 'center',
  },

  options: {
    flexDirection: 'row',
    gap: 8,
    width: '100%',
  },

  option: {
    flex: 1,
    backgroundColor: '#E8EDF2',
    borderRadius: 11,
    paddingVertical: 15,
    alignItems: 'center',
  },

  correctOption: {
    backgroundColor: '#2EB872',
  },

  wrongOption: {
    backgroundColor: '#E74C3C',
  },

  optionText: {
    color: '#263238',
    fontSize: 20,
    fontWeight: '900',
  },

  feedback: {
    marginTop: 14,
    fontSize: 16,
    fontWeight: '800',
  },

  correctFeedback: {
    color: '#2EB872',
  },

  wrongFeedback: {
    color: '#E74C3C',
  },
});
