import { string } from "react-jss/lib/ast";

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface Translations {
  appTitle: string;
  madeBy: string;
  focusTopic: string;
  focusTopicDescription: string;
  topicLabel: string;
  topicPlaceholder: string;
  notesLabel: string;
  notesPlaceholder: string;
  generateQuiz: string;
  craftingQuiz: string;
  errorTitle: string;
  errorOccurred: string;
  quizTime: string;
  correctAnswer: string;
  explanation: string;
  yourScore: string;
  tryAgain: string;
  checkAnswers: string;
  languageEnglish: string;
  languageFrench: string;
  languageArabic: string;
  exitQuiz: string;
  back: string;
  newQuiz: string;
}