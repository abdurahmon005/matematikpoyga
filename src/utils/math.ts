
export type Difficulty = 'easy' | 'medium' | 'hard' | 'expert';

export type Operation = '+' | '−' | '×' | '÷';

export type Question = {
  expression: string;
  answer: number;
  options: number[];
  operation: Operation;
};

type Config = {
  min: number;
  max: number;
  operations: Operation[];
  twoStepChance: number;
};

export const DIFFICULTIES: Record<Difficulty, Config> = {
  easy: {
    min: 1,
    max: 20,
    operations: ['+', '−'],
    twoStepChance: 0,
  },
  medium: {
    min: 2,
    max: 50,
    operations: ['+', '−', '×', '÷'],
    twoStepChance: 0,
  },
  hard: {
    min: 10,
    max: 100,
    operations: ['+', '−', '×', '÷'],
    twoStepChance: 0.2,
  },
  expert: {
    min: 10,
    max: 200,
    operations: ['+', '−', '×', '÷'],
    twoStepChance: 0.45,
  },
};

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  easy: 'Oson',
  medium: 'O‘rta',
  hard: 'Qiyin',
  expert: 'Ekspert',
};

export const DIFFICULTY_DESCRIPTIONS: Record<Difficulty, string> = {
  easy: 'Qo‘shish va ayirish · 1–20',
  medium: '4 amal · kichik va o‘rta sonlar',
  hard: '4 amal · katta sonlar va ifodalar',
  expert: 'Murakkab va ko‘p amalli misollar',
};

const randomInt = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const shuffled = <T,>(items: T[]): T[] =>
  [...items].sort(() => Math.random() - 0.5);

function operandsFor(
  operation: Operation,
  min: number,
  max: number
) {
  if (operation === '÷') {
    const divisor = randomInt(2, 12);
    const quotient = randomInt(
      2,
      Math.max(3, Math.min(20, Math.floor(max / divisor)))
    );

    return {
      a: divisor * quotient,
      b: divisor,
    };
  }

  if (operation === '×') {
    const upper = Math.max(
      5,
      Math.min(12, Math.floor(Math.sqrt(max * 2)))
    );

    return {
      a: randomInt(2, upper),
      b: randomInt(2, upper),
    };
  }

  return {
    a: randomInt(min, max),
    b: randomInt(min, max),
  };
}

function calculate(
  a: number,
  operation: Operation,
  b: number
) {
  switch (operation) {
    case '+':
      return a + b;
    case '−':
      return a - b;
    case '×':
      return a * b;
    case '÷':
      return a / b;
  }
}

function makeDistractors(answer: number) {
  const choices = new Set<number>([answer]);

  const spread = Math.max(
    4,
    Math.ceil(Math.abs(answer) * 0.18)
  );

  let attempts = 0;

  while (choices.size < 3 && attempts < 100) {
    attempts++;

    const offset = randomInt(1, spread);

    const candidate =
      answer + (Math.random() < 0.5 ? offset : -offset);

    if (candidate >= 0 && candidate !== answer) {
      choices.add(candidate);
    }
  }

  let fallback = 1;

  while (choices.size < 3) {
    if (!choices.has(answer + fallback)) {
      choices.add(answer + fallback);
    }

    fallback++;
  }

  return shuffled([...choices]);
}

export function makeQuestion(
  difficulty: Difficulty,
  forcedOperation?: Operation
): Question {
  const config = DIFFICULTIES[difficulty];

  const operation =
    forcedOperation ??
    config.operations[
      randomInt(0, config.operations.length - 1)
    ];

  let { a, b } = operandsFor(
    operation,
    config.min,
    config.max
  );

  if (operation === '−' && a < b) {
    [a, b] = [b, a];
  }

  let answer = calculate(a, operation, b);

  let expression = `${a} ${operation} ${b}`;

  if (
    config.twoStepChance > 0 &&
    Math.random() < config.twoStepChance
  ) {
    const secondOperation: Operation =
      Math.random() < 0.5 ? '+' : '−';

    const c = randomInt(
      2,
      difficulty === 'expert' ? 30 : 15
    );

    const nextAnswer = calculate(
      answer,
      secondOperation,
      c
    );

    if (nextAnswer >= 0) {
      expression = `(${expression}) ${secondOperation} ${c}`;
      answer = nextAnswer;
    }
  }

  return {
    expression,
    answer,
    options: makeDistractors(answer),
    operation,
  };
}

export function makeQuestionSet(
  difficulty: Difficulty,
  total = 20
): Question[] {
  const operations = DIFFICULTIES[difficulty].operations;

  const sequence: Operation[] = [];

  while (sequence.length < total) {
    sequence.push(...shuffled(operations));
  }

  return sequence
    .slice(0, total)
    .map(operation => makeQuestion(difficulty, operation));
}
