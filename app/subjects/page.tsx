import React from 'react';
import {
  Book,
  Languages,
  Globe,
  Map,
  FlaskConical,
  Cpu,
  Calculator,
  Brain,
  Scale,
  Landmark,
  ChevronRight,
} from 'lucide-react';
import Link from 'next/link';

const bcsSubjects = [
  {
    name: 'Bengali Language & Literature',
    marks: 35,
    icon: Book,
    color: 'bg-rose-50',
    slug: 'bengali-literature',
  },
  {
    name: 'English Language & Literature',
    marks: 35,
    icon: Languages,
    color: 'bg-blue-50',
    slug: 'english-literature',
  },
  {
    name: 'Bangladesh Affairs',
    marks: 30,
    icon: Landmark,
    color: 'bg-emerald-50',
    slug: 'bangladesh-affairs',
  },
  {
    name: 'International Affairs',
    marks: 20,
    icon: Globe,
    color: 'bg-purple-50',
    slug: 'international-affairs',
  },
  {
    name: 'Geography & Environment',
    marks: 10,
    icon: Map,
    color: 'bg-amber-50',
    slug: 'geography-environment',
  },
  {
    name: 'General Science',
    marks: 15,
    icon: FlaskConical,
    color: 'bg-cyan-50',
    slug: 'general-science',
  },
  {
    name: 'Computer & IT',
    marks: 15,
    icon: Cpu,
    color: 'bg-indigo-50',
    slug: 'computer-it',
  },
  {
    name: 'Mathematical Reasoning',
    marks: 15,
    icon: Calculator,
    color: 'bg-orange-50',
    slug: 'math-reasoning',
  },
  {
    name: 'Mental Ability',
    marks: 15,
    icon: Brain,
    color: 'bg-pink-50',
    slug: 'mental-ability',
  },
  {
    name: 'Ethics & Good Governance',
    marks: 10,
    icon: Scale,
    color: 'bg-slate-50',
    slug: 'ethics-governance',
  },
];

export default function SubjectsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      <main className="relative max-w-7xl mx-auto px-8 py-16">
        {/* Artistic background blur */}
        <div className="absolute top-20 right-[-10%] w-96 h-96 bg-primary/10 rounded-full blur-[120px] -z-10" />

        <header className="mb-16">
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-4">
            Pick your <span className="text-primary italic">Battleground.</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-xl">
            10 Subjects. 200 Marks. One Goal. Select a category to begin your
            specialized practice session.
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {bcsSubjects.map((subject, index) => (
            /* FIX: Link to the slug instead of the ID */
            <Link key={subject.slug} href={`/quiz/${subject.slug}`}>
              <div
                className={`group relative p-8 rounded-[2rem] border border-border bg-card/50 backdrop-blur-sm hover:border-primary transition-all duration-500 cursor-pointer overflow-hidden animate-in fade-in slide-in-from-bottom-5`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="relative z-10">
                  <div
                    className={`w-14 h-14 rounded-2xl ${subject.color} flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform duration-500`}
                  >
                    {React.createElement(subject.icon, { size: 28 })}
                  </div>

                  <h3 className="text-2xl font-black leading-tight mb-2 group-hover:text-primary transition-colors">
                    {subject.name}
                  </h3>

                  <div className="flex items-center gap-2 text-muted-foreground font-bold text-sm uppercase tracking-widest">
                    <span>{subject.marks} Marks</span>
                    <ChevronRight
                      size={14}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </div>
                </div>

                <span className="absolute bottom-[-20px] right-[-10px] text-9xl font-black text-foreground/[0.03] pointer-events-none group-hover:text-primary/5 transition-colors uppercase">
                  {subject.marks}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
