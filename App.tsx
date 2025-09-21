import React, { useState, useCallback, useEffect } from 'react';
import Header from './components/Header';
import NoteEditor from './components/NoteEditor';
import OutputDisplay from './components/OutputDisplay';
import { generateQuiz } from './services/geminiService';
import type { QuizQuestion, Translations } from './types';
import { translations } from './translations';

export type Language = 'en' | 'fr' | 'ar';

const App: React.FC = () => {
  const [topic, setTopic] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [outputContent, setOutputContent] = useState<QuizQuestion[] | null>(null);
  const [language, setLanguage] = useState<Language>('en');

  const t: Translations = translations[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);


  const handleGenerateQuiz = useCallback(async () => {
    if (!notes.trim() || !topic.trim() || isLoading) return;
    setIsLoading(true);
    setError(null);
    setOutputContent(null);
    try {
      const quiz = await generateQuiz(topic, notes, language);
      setOutputContent(quiz);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : t.errorOccurred;
      setError(errorMessage);
      setOutputContent(null);
    } finally {
      setIsLoading(false);
    }
  }, [topic, notes, isLoading, language, t.errorOccurred]);

  const handleExitQuiz = useCallback(() => {
    setOutputContent(null);
  }, []);

  const handleNewQuiz = useCallback(() => {
    setOutputContent(null);
    setTopic('');
    setNotes('');
  }, []);

  return (
    <div className="min-h-screen bg-black font-sans text-slate-200">
      <Header 
        language={language} 
        setLanguage={setLanguage}
        t={t}
      />
      <main className="max-w-4xl mx-auto p-4 md:p-8">
        <div className="bg-slate-900 p-6 md:p-8 rounded-2xl shadow-lg border border-slate-700">
          <NoteEditor
            topic={topic}
            onTopicChange={setTopic}
            notes={notes}
            onNotesChange={setNotes}
            onGenerateQuiz={handleGenerateQuiz}
            isLoading={isLoading}
            t={t}
          />
        </div>
        
        <OutputDisplay
          isLoading={isLoading}
          error={error}
          outputContent={outputContent}
          onExitQuiz={handleExitQuiz}
          onNewQuiz={handleNewQuiz}
          t={t}
        />
      </main>
      <footer className="text-center p-4 text-slate-500 text-sm">
        <p>{t.madeBy}</p>
      </footer>
    </div>
  );
};

export default App;