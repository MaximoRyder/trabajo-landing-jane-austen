export type Question = {
  id: number;
  type: 'multiple-choice' | 'relation' | 'fill-in-the-blank' | 'true-false' | 'multiple-select';
  question: string;
  options?: string[];
  relationOptions?: {
    items: { id: string, text: string }[];
    matches: string[];
  };
  correctAnswer: string | string[] | Record<string, string> | boolean;
  helpText?: string;
};

export const questions: Question[] = [
  {
    id: 1,
    type: 'multiple-choice',
    question: '¿En qué año nació Jane Austen?',
    options: ['1775', '1813', '1801', '1789'],
    correctAnswer: '1775',
  },
  {
    id: 2,
    type: 'relation',
    question: 'Une cada título con su autora:',
    helpText: 'Ayuda a diferenciar autores y reforzar reconocimiento literario.',
    relationOptions: {
      items: [
        { id: 'book1', text: 'Orgullo y prejuicio' },
        { id: 'book2', text: 'Sentido y sensibilidad' },
        { id: 'book3', text: 'Hamlet' },
      ],
      matches: ['Jane Austen', 'William Shakespeare', 'Charles Dickens'],
    },
    correctAnswer: {
      book1: 'Jane Austen',
      book2: 'Jane Austen',
      book3: 'William Shakespeare',
    },
  },
  {
    id: 3,
    type: 'fill-in-the-blank',
    question: 'La historia gira en torno a la familia ______, que tiene cinco hijas.',
    correctAnswer: 'Bennet',
  },
  {
    id: 4,
    type: 'multiple-choice',
    question: '¿Qué preocupa más a la señora Bennet?',
    options: [
      'Que sus hijas estudien',
      'Que sus hijas se casen bien',
      'Que su esposo consiga un nuevo trabajo',
    ],
    correctAnswer: 'Que sus hijas se casen bien',
  },
  {
    id: 5,
    type: 'true-false',
    question: 'En el primer baile, Elizabeth siente simpatía inmediata por Mr. Darcy.',
    options: ['Verdadero', 'Falso'],
    correctAnswer: false,
  },
  {
    id: 6,
    type: 'multiple-choice',
    question: '¿Por qué Elizabeth Bennet juzga mal a Darcy al principio?',
    options: [
      'Por rumores',
      'Por su orgullo y actitud distante',
      'Porque no le gusta cómo baila',
    ],
    correctAnswer: 'Por su orgullo y actitud distante',
  },
  {
    id: 7,
    type: 'multiple-choice',
    question: '¿Qué aprende Mr. Darcy a lo largo de la historia?',
    options: [
      'A valorar el dinero',
      'A dejar de lado su orgullo y reconocer el valor de Elizabeth',
      'A ignorar las diferencias sociales',
    ],
    correctAnswer: 'A dejar de lado su orgullo y reconocer el valor de Elizabeth',
  },
  {
    id: 8,
    type: 'fill-in-the-blank',
    question: 'Jane Austen usa el romance para criticar las _______ sociales de su época.',
    correctAnswer: 'diferencias',
  },
  {
    id: 9,
    type: 'multiple-select',
    question: '¿Qué parejas terminan juntas al final?',
    options: ['Elizabeth y Darcy', 'Jane y Bingley', 'Lydia y Wickham (no feliz)'],
    correctAnswer: ['Elizabeth y Darcy', 'Jane y Bingley'],
    helpText: 'Selecciona todas las que consideres correctas.',
  },
  {
    id: 10,
    type: 'multiple-choice',
    question: '¿Quién dijo esta frase? "Mi buen concepto de una mujer, una vez perdido, está perdido para siempre."',
    options: ['Mr. Darcy', 'Elizabeth Bennet', 'Mr. Bingley', 'Lady Catherine de Bourgh'],
    correctAnswer: 'Mr. Darcy',
  },
];
