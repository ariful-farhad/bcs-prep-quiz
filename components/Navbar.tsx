import Link from 'next/link';

export default function Navbar() {
  const isLoggedIn = true; // Set to true to see the Dashboard button

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl">
      <div className="flex items-center justify-between px-8 py-4 max-w-7xl mx-auto">
        <Link href="/" className="group flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg rotate-12 group-hover:rotate-0 transition-transform duration-300 flex items-center justify-center text-white font-black">
            Q
          </div>
          <span className="text-2xl font-black tracking-tighter text-foreground">
            QUIZLY
          </span>
        </Link>

        <div className="flex items-center gap-4 md:gap-8 font-semibold text-muted-foreground">
          {isLoggedIn && (
            <Link
              href="/dashboard"
              className="text-foreground hover:text-primary transition-colors"
            >
              Dashboard
            </Link>
          )}

          <div className="h-4 w-[1px] bg-border mx-2 hidden md:block" />

          {isLoggedIn ? (
            <button className="text-sm font-bold text-muted-foreground hover:text-destructive transition-colors">
              Sign Out
            </button>
          ) : (
            <>
              <Link
                href="/signin"
                className="hover:text-primary transition-colors"
              >
                Login
              </Link>
              <Link
                href="/signup"
                className="bg-primary text-primary-foreground px-6 py-2.5 rounded-full hover:shadow-[0_0_20px_rgba(247,99,130,0.4)] transition-all"
              >
                Join Now
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
