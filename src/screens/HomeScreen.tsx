
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';

import Car from '../components/Car';
import GameButton from '../components/GameButton';

type Props = NativeStackScreenProps<any>;

export default function HomeScreen({ navigation }: Props) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Matematik poyga</Text>

      <Text style={styles.subtitle}>
        Misollarni tez yech — mashinang marraga yetsin!
      </Text>

      <View style={styles.scene}>
        <Text style={styles.bubble}>7 × 8</Text>

        <Text style={[styles.bubble, styles.rightBubble]}>
          56 ✓
        </Text>

        <View style={styles.hill} />

        <View style={styles.car}>
          <Car scale={1.5} />
        </View>

        <View style={styles.road} />
      </View>

      <View style={styles.buttons}>
        <GameButton
          title="▶ O‘ynash"
          onPress={() => navigation.navigate('Levels')}
        />

        <View style={styles.buttonRow}>
          <View style={styles.buttonItem}>
            <GameButton
              secondary
              title="Garaj"
              onPress={() => navigation.navigate('Garage')}
            />
          </View>

          <View style={styles.buttonItem}>
            <GameButton
              secondary
              title="Ota-onalar"
              onPress={() => navigation.navigate('Parents')}
            />
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#FFF7E8',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 34,
    fontWeight: '900',
    color: '#172C50',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: '#58647A',
    textAlign: 'center',
    marginTop: 12,
  },
  scene: {
    width: '100%',
    height: 260,
    marginTop: 30,
    backgroundColor: '#DDF3FF',
    borderRadius: 24,
    overflow: 'hidden',
    padding: 20,
  },
  bubble: {
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 16,
    fontSize: 22,
    fontWeight: 'bold',
    color: '#172C50',
    alignSelf: 'flex-start',
  },
  rightBubble: {
    alignSelf: 'flex-end',
  },
  hill: {
    position: 'absolute',
    bottom: 35,
    left: -20,
    width: 400,
    height: 90,
    backgroundColor: '#94D79B',
    borderRadius: 100,
  },
  car: {
    position: 'absolute',
    bottom: 22,
    alignSelf: 'center',
    zIndex: 2,
  },
  road: {
    position: 'absolute',
    bottom: 0,
    width: '120%',
    height: 35,
    backgroundColor: '#424A5C',
  },
  buttons: {
    width: '100%',
    gap: 12,
    marginTop: 24,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 10,
  },
  buttonItem: {
    flex: 1,
  },
});
