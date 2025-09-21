import React from 'react';
import type { QuizQuestion, Translations } from '../types';
import QuizView from './QuizView';
import Spinner from './Spinner';

interface OutputDisplayProps {
  isLoading: boolean;
  error: string | null;
  outputContent: QuizQuestion[] | null;
  onExitQuiz: () => void;
  onNewQuiz: () => void;
  t: Translations;
}

const OutputDisplay: React.FC<OutputDisplayProps> = ({
  isLoading,
  error,
  outputContent,
  onExitQuiz,
  onNewQuiz,
  t,
}) => {
  if (isLoading) {
    return (
      <div className="mt-8 flex flex-col items-center justify-center bg-slate-900 p-8 rounded-2xl shadow-lg border border-slate-700 min-h-[200px]">
        <Spinner />
        <p className="mt-4 text-slate-300 text-lg">{t.craftingQuiz}</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mt-8 bg-red-900/50 border border-red-500 text-red-300 p-6 rounded-lg">
        <h3 className="font-bold mb-2">{t.errorTitle}</h3>
        <p>{error}</p>
      </div>
    );
  }

  if (!outputContent) {
    return null;
  }

  return (
    <div className="mt-8 bg-slate-900 p-6 md:p-8 rounded-2xl shadow-lg border border-slate-700">
      <h2 className="text-2xl font-bold text-slate-100 mb-6 border-b border-slate-700 pb-4">
        {t.quizTime}
      </h2>
      {Array.isArray(outputContent) && outputContent.length > 0 && (
        <QuizView questions={outputContent} onExitQuiz={onExitQuiz} onNewQuiz={onNewQuiz} t={t} />
      )}
    </div>
  );
};

export default OutputDisplay;