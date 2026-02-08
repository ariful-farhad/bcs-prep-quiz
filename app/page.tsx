import { Zap, Shield, BarChart3, Globe } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-white selection:bg-blue-100">
      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-8 pt-20 pb-32 text-center">
        <h1 className="text-6xl md:text-8xl font-black text-gray-900 tracking-tight mb-8">
          Master any subject <br />
          <span className="text-blue-600">through play.</span>
        </h1>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-12 leading-relaxed">
          The simplest way to create, share, and play quizzes. Perfect for
          students, teachers, and lifelong learners.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            href="/signup"
            className="bg-gray-900 text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-black transition-all"
          >
            Get Started for Free
          </Link>
          <Link
            href="/demo"
            className="bg-white border border-gray-200 text-gray-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-gray-50 transition-all"
          >
            View Live Demo
          </Link>
        </div>

        {/* Feature Grid */}
        <div className="mt-32 grid grid-cols-1 md:grid-cols-4 gap-12 text-left">
          <Feature
            icon={<Zap className="text-yellow-500" />}
            title="Lightning Fast"
            desc="Create a 20-question quiz in under 60 seconds."
          />
          <Feature
            icon={<Shield className="text-blue-500" />}
            title="Secure Data"
            desc="Your progress and results are always encrypted."
          />
          <Feature
            icon={<BarChart3 className="text-green-500" />}
            title="Detailed Analytics"
            desc="Identify your weak spots with visual heatmaps."
          />
          <Feature
            icon={<Globe className="text-purple-500" />}
            title="Global Reach"
            desc="Compete with players from over 120 countries."
          />
        </div>
      </main>

      <footer className="border-t border-gray-100 py-10 text-center text-gray-400 text-sm">
        &copy; {new Date().getFullYear()} Quizly Inc. All rights reserved.
      </footer>
    </div>
  );
}

function Feature({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div>
      <div className="mb-4">{icon}</div>
      <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}
