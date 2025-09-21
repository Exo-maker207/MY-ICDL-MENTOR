import React, { useState } from 'react';
import type { QuizQuestion, Translations } from '../types';

interface QuizViewProps {
  questions: QuizQuestion[];
  onExitQuiz: () => void;
  onNewQuiz: () => void;
  t: Translations;
}

const QuizView: React.FC<QuizViewProps> = ({ questions, onExitQuiz, onNewQuiz, t }) => {
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  const [showResults, setShowResults] = useState(false);

  const handleAnswerSelect = (questionIndex: number, option: string) => {
    if (showResults) return;
    setUserAnswers((prev) => ({
      ...prev,
      [questionIndex]: option,
    }));
  };
  
  const calculateScore = () => {
    return questions.reduce((score, question, index) => {
        return userAnswers[index] === question.correctAnswer ? score + 1 : score;
    }, 0);
  }

  const getOptionClass = (questionIndex: number, option: string) => {
    if (!showResults) {
      return userAnswers[questionIndex] === option
        ? 'bg-sky-800 border-sky-500 ring-2 ring-sky-500'
        : 'bg-slate-800 border-slate-600 hover:bg-slate-700';
    }

    const isCorrect = option === questions[questionIndex].correctAnswer;
    const isSelected = userAnswers[questionIndex] === option;

    if (isCorrect) {
      return 'bg-green-900/50 border-green-500 text-green-300 font-semibold';
    }
    if (isSelected && !isCorrect) {
      return 'bg-red-900/50 border-red-500 text-red-300 font-semibold';
    }
    return 'bg-slate-800/50 border-slate-700 text-slate-400';
  };

  return (
    <div className="space-y-8">
      {questions.map((q, index) => (
        <div key={index} className="border-b border-slate-700 pb-6">
          <p className="font-semibold text-lg text-slate-100 mb-4">{`${index + 1}. ${q.question}`}</p>
          <div className="space-y-3">
            {q.options.map((option, optIndex) => (
              <button
                key={optIndex}
                onClick={() => handleAnswerSelect(index, option)}
                disabled={showResults}
                className={`w-full text-left p-4 border rounded-lg transition-all duration-200 flex items-center gap-4 ${getOptionClass(index, option)}`}
              >
                <div className="w-6 h-6 rounded-full border-2 flex-shrink-0 flex items-center justify-center font-bold text-sm">
                    {String.fromCharCode(65 + optIndex)}
                </div>
                <span>{option}</span>
              </button>
            ))}
          </div>
          {showResults && (
            <div className="mt-4 p-4 bg-slate-800 rounded-lg text-slate-300">
                <p><span className="font-bold">{t.correctAnswer}:</span> {q.correctAnswer}</p>
                {q.explanation && <p className="mt-2 text-sm"><span className="font-semibold">{t.explanation}:</span> {q.explanation}</p>}
            </div>
          )}
        </div>
      ))}
      <div className="pt-6">
        {showResults ? (
            <div className="text-center w-full">
                <p className="text-2xl font-bold text-slate-100 mb-6">{t.yourScore}: {calculateScore()} / {questions.length}</p>
                <div className="flex flex-wrap items-center justify-center gap-4">
                    <button onClick={() => {setShowResults(false); setUserAnswers({});}} className="px-6 py-2 font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors">
                        {t.tryAgain}
                    </button>
                     <button onClick={onNewQuiz} className="px-6 py-2 font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors">
                        {t.newQuiz}
                    </button>
                    <button onClick={onExitQuiz} className="px-6 py-2 font-semibold text-slate-200 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
                        {t.back}
                    </button>
                </div>
            </div>
        ) : (
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button onClick={onExitQuiz} className="px-8 py-3 w-full sm:w-auto font-semibold text-slate-200 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
                    {t.exitQuiz}
                </button>
                <button onClick={() => setShowResults(true)} className="px-8 py-3 w-full sm:w-auto font-semibold text-white bg-green-600 rounded-lg shadow-md hover:bg-green-700 transition-colors disabled:bg-slate-600" disabled={Object.keys(userAnswers).length !== questions.length}>
                    {t.checkAnswers}
                </button>
            </div>
        )}
      </div>
    </div>
  );
};

export default QuizView;