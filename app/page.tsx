import { Zap, Shield, BarChart3, ChevronRight, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      <main className="relative max-w-7xl mx-auto px-8 pt-24 pb-32">
        {/* Background Artistic Elements */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px] -z-10" />
        <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-primary/5 rounded-full blur-[100px] -z-10" />

        <div className="relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-bold mb-6 animate-in fade-in slide-in-from-bottom-3">
            <Sparkles size={14} />
            THE FUTURE OF LEARNING
          </div>

          <h1 className="text-6xl md:text-[7rem] font-black leading-[0.9] tracking-tighter mb-10">
            Learn <br />
            <span className="text-primary relative italic">
              Faster.
              <svg
                className="absolute -bottom-2 left-0 w-full h-3 text-primary/20"
                viewBox="0 0 100 10"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 5 Q 25 0 50 5 T 100 5"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="transparent"
                />
              </svg>
            </span>
            <br />
            Play Better.
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
            <p className="text-xl text-muted-foreground max-w-md leading-relaxed">
              Ditch the boring textbooks. Quizly transforms complex subjects
              into addictive challenges. Designed for the bold and the curious.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 lg:justify-end">
              <Link
                href="/signup"
                className="bg-primary text-primary-foreground px-10 py-5 rounded-2xl font-black text-xl hover:scale-105 transition-all shadow-2xl shadow-primary/30 flex items-center justify-center gap-3"
              >
                Start Playing <ChevronRight size={24} strokeWidth={3} />
              </Link>
            </div>
          </div>
        </div>

        {/* Feature Grid with Artistic Cards */}
        <div className="mt-40 grid grid-cols-1 md:grid-cols-3 gap-6">
          <ArtisticCard
            icon={<Zap size={32} />}
            title="Instant Creation"
            desc="AI-powered generation that builds quizzes from your notes in seconds."
            delay="delay-0"
          />
          <ArtisticCard
            icon={<Shield size={32} />}
            title="Private Vault"
            desc="Your data is yours. Secure, encrypted, and never shared with third parties."
            delay="delay-150"
          />
          <ArtisticCard
            icon={<BarChart3 size={32} />}
            title="Visual Growth"
            desc="Watch your knowledge expand with our beautiful progress heatmaps."
            delay="delay-300"
          />
        </div>
      </main>
    </div>
  );
}

function ArtisticCard({
  icon,
  title,
  desc,
  delay,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  delay: string;
}) {
  return (
    <div
      className={`group p-10 rounded-[2.5rem] border border-border bg-card/50 backdrop-blur-sm hover:bg-primary hover:border-primary transition-all duration-500 animate-in fade-in zoom-in-95 ${delay}`}
    >
      <div className="mb-8 text-primary group-hover:text-primary-foreground transition-colors duration-500">
        {icon}
      </div>
      <h3 className="font-black text-2xl mb-4 group-hover:text-primary-foreground transition-colors duration-500">
        {title}
      </h3>
      <p className="text-muted-foreground leading-relaxed group-hover:text-primary-foreground/80 transition-colors duration-500">
        {desc}
      </p>
    </div>
  );
}
