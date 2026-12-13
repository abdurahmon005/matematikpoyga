
import { Difficulty } from '../utils/math';

export type RootStackParamList = {
  Home: undefined;
  Levels: undefined;

  Race: {
    difficulty: Difficulty;
  };

  Result: {
    correct: number;
    total: number;
    seconds: number;
    earned: number;
    difficulty: Difficulty;
  };

  Garage: undefined;
  Parents: undefined;
  Premium: undefined;
};
