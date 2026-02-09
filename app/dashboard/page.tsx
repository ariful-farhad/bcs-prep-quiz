'use client';
import React from 'react';

import {
  Trophy,
  Target,
  Flame,
  Clock,
  ChevronRight,
  TrendingUp,
  Play,
} from 'lucide-react';
import Link from 'next/link';

export default function Dashboard() {
  // Mock Data - In a real app, this comes from your database
  const userStats = {
    name: 'Afridi',
    totalQuizzes: 42,
    avgScore: 78,
    streak: 5,
    lastSubject: 'Bangladesh Affairs',
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      <main className="max-w-7xl mx-auto px-8 py-12 relative">
        {/* Artistic Background Glows */}
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-10" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px] -z-10" />

        {/* Header Section */}
        <header className="mb-12">
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-2">
            Welcome back,{' '}
            <span className="text-primary italic">{userStats.name}!</span>
          </h1>
          <p className="text-muted-foreground text-lg">
            You&apos;re in the top 5% of candidates this week. Keep the
            momentum!
          </p>
        </header>

        {/* Top Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <StatCard
            icon={<Trophy className="text-primary" />}
            label="Tests Completed"
            value={userStats.totalQuizzes.toString()}
          />
          <StatCard
            icon={<Target className="text-primary" />}
            label="Average Accuracy"
            value={`${userStats.avgScore}%`}
          />
          <StatCard
            icon={<Flame className="text-orange-500" />}
            label="Day Streak"
            value={userStats.streak.toString()}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Action Card */}
          <div className="lg:col-span-2 group relative overflow-hidden rounded-[2.5rem] border border-border bg-card p-10 hover:border-primary/50 transition-all">
            <div className="relative z-10">
              <span className="text-xs font-black uppercase tracking-[0.2em] text-primary mb-4 block">
                Current Progress
              </span>
              <h2 className="text-3xl md:text-4xl font-black mb-6 leading-tight">
                Continue your <br />
                {userStats.lastSubject} drill.
              </h2>
              <Link href="/subjects">
                <button className="bg-primary text-primary-foreground px-8 py-4 rounded-2xl font-black flex items-center gap-3 hover:scale-105 transition-transform">
                  Resume Quiz <Play fill="currentColor" size={18} />
                </button>
              </Link>
            </div>
            {/* Artistic Vector/Icon Background */}
            <TrendingUp
              size={200}
              className="absolute bottom-[-40px] right-[-20px] text-foreground/[0.03] -rotate-12 pointer-events-none"
            />
          </div>

          {/* Quick Links / Recent Activity */}
          <div className="space-y-6">
            <h3 className="text-xl font-black px-2">Quick Actions</h3>
            <div className="space-y-3">
              <QuickLink
                href="/subjects"
                title="Browse All Subjects"
                icon={<Clock size={18} />}
              />
              <QuickLink
                href="/leaderboard"
                title="View Leaderboard"
                icon={<Trophy size={18} />}
              />
              <QuickLink
                href="/profile"
                title="Account Settings"
                icon={<ChevronRight size={18} />}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="p-8 rounded-[2rem] border border-border bg-card/50 backdrop-blur-sm hover:translate-y-[-4px] transition-all">
      <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center mb-6">
        {icon}
      </div>
      <div className="text-3xl font-black tracking-tight mb-1">{value}</div>
      <div className="text-sm font-bold text-muted-foreground uppercase tracking-widest">
        {label}
      </div>
    </div>
  );
}

function QuickLink({
  href,
  title,
  icon,
}: {
  href: string;
  title: string;
  icon: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="flex items-center justify-between p-5 rounded-2xl border border-border bg-card hover:bg-secondary hover:border-primary/30 transition-all group"
    >
      <div className="flex items-center gap-4">
        <div className="text-primary group-hover:scale-110 transition-transform">
          {icon}
        </div>
        <span className="font-bold">{title}</span>
      </div>
      <ChevronRight
        size={18}
        className="text-muted-foreground group-hover:translate-x-1 transition-transform"
      />
    </Link>
  );
}
