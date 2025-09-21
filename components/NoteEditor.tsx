import React from 'react';
import type { Translations } from '../types';

interface NoteEditorProps {
  topic: string;
  onTopicChange: (value: string) => void;
  notes: string;
  onNotesChange: (value: string) => void;
  onGenerateQuiz: () => void;
  isLoading: boolean;
  t: Translations;
}

const QuizIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
    </svg>
);


const NoteEditor: React.FC<NoteEditorProps> = ({
  topic,
  onTopicChange,
  notes,
  onNotesChange,
  onGenerateQuiz,
  isLoading,
  t,
}) => {
  return (
    <section>
      <h2 className="text-xl font-semibold text-slate-200 mb-4">{t.focusTopic}</h2>
      <p className="text-slate-400 mb-4">
        {t.focusTopicDescription}
      </p>
      
      <div className="mb-4">
          <label htmlFor="topic-input" className="block text-sm font-medium text-slate-300 mb-1">
              {t.topicLabel}
          </label>
          <input
            id="topic-input"
            type="text"
            value={topic}
            onChange={(e) => onTopicChange(e.target.value)}
            placeholder={t.topicPlaceholder}
            className="w-full p-3 bg-slate-800 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 transition text-slate-200 placeholder-slate-500"
            disabled={isLoading}
          />
      </div>

      <div>
        <label htmlFor="notes-textarea" className="block text-sm font-medium text-slate-300 mb-1">
          {t.notesLabel}
        </label>
        <div className="bg-slate-800 rounded-lg p-1 border border-slate-600 focus-within:ring-2 focus-within:ring-sky-500 transition">
            <textarea
              id="notes-textarea"
              value={notes}
              onChange={(e) => onNotesChange(e.target.value)}
              placeholder={t.notesPlaceholder}
              className="w-full h-64 p-3 bg-transparent border-none rounded-md focus:outline-none resize-y text-slate-200 placeholder-slate-500"
              disabled={isLoading}
            />
        </div>
      </div>

      <div className="mt-6 flex flex-col sm:flex-row items-center justify-start gap-4">
        <button
          onClick={onGenerateQuiz}
          disabled={isLoading || !notes.trim() || !topic.trim()}
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 font-semibold text-white bg-indigo-600 rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-200"
        >
          <QuizIcon className="w-5 h-5" />
          {t.generateQuiz}
        </button>
      </div>
    </section>
  );
};

export default NoteEditor;
