'use client';

import React, { useState } from 'react';

import { ArrowLeft, Eye } from 'lucide-react';
import Link from 'next/link';

interface Question {
  q: string;
  options: string[];
  correct: number;
}

interface SubjectData {
  title: string;
  questions: Question[];
}

export default function QuizClient({ subject }: { subject: SubjectData }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [showReview, setShowReview] = useState(false);

  const handleSelect = (index: number) => {
    if (selected !== null) return;
    setSelected(index);
    setUserAnswers([...userAnswers, index]);
    if (index === subject.questions[currentIdx].correct) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx < subject.questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setSelected(null);
    } else {
      setIsFinished(true);
    }
  };

  if (isFinished) {
    const percentage = Math.round((score / subject.questions.length) * 100);
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center p-8 text-center max-w-4xl mx-auto">
        {!showReview ? (
          <div className="animate-in fade-in zoom-in duration-500">
            <h2 className="text-7xl font-black italic mb-4">
              {percentage}%{' '}
              <span className="text-primary NOT-italic">Score</span>
            </h2>
            <p className="text-2xl font-bold text-muted-foreground mb-10">
              {subject.title}: {score}/{subject.questions.length}
            </p>
            <div className="flex gap-4 justify-center">
              <Link
                href="/dashboard"
                className="bg-foreground text-background px-8 py-4 rounded-2xl font-black"
              >
                Dashboard
              </Link>
              <button
                onClick={() => setShowReview(true)}
                className="border border-border px-8 py-4 rounded-2xl font-black flex items-center gap-2"
              >
                <Eye size={18} /> Review
              </button>
            </div>
          </div>
        ) : (
          <div className="w-full text-left space-y-6">
            <button
              onClick={() => setShowReview(false)}
              className="text-primary font-bold flex items-center gap-2 mb-4"
            >
              <ArrowLeft size={18} /> Back
            </button>
            {subject.questions.map((q, i) => (
              <div
                key={i}
                className="p-6 rounded-3xl border border-border bg-card"
              >
                <p className="text-xs font-black text-primary mb-2">Q{i + 1}</p>
                <h3 className="text-lg font-bold mb-4">{q.q}</h3>
                {/* Options Review Logic Here */}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <main className="max-w-4xl mx-auto px-8 py-12">
      <h1 className="text-3xl font-black italic text-primary mb-8">
        {subject.title}
      </h1>
      <div className="w-full h-1.5 bg-secondary rounded-full mb-12 overflow-hidden">
        <div
          className="h-full bg-primary transition-all duration-700"
          style={{
            width: `${((currentIdx + 1) / subject.questions.length) * 100}%`,
          }}
        />
      </div>
      <h2 className="text-4xl font-black mb-10">
        {subject.questions[currentIdx]?.q}
      </h2>
      <div className="grid gap-4">
        {subject.questions[currentIdx]?.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => handleSelect(i)}
            className={`p-6 rounded-3xl border-2 text-left font-bold transition-all
              ${selected === i ? 'border-primary bg-primary/5' : 'border-border'}`}
          >
            {opt}
          </button>
        ))}
      </div>
      <button
        onClick={handleNext}
        disabled={selected === null}
        className="w-full mt-10 py-6 bg-foreground text-background rounded-full font-black text-xl disabled:opacity-50"
      >
        Next Question
      </button>
    </main>
  );
}
