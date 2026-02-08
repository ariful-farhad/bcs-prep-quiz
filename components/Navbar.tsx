import Link from 'next/link';

export default function Navbar() {
  // In a real app, you'd check your auth state here
  const isLoggedIn = false;

  return (
    <nav className="flex items-center justify-between px-8 py-5 max-w-7xl mx-auto">
      <Link
        href="/"
        className="text-2xl font-black tracking-tighter text-blue-600"
      >
        QUIZLY
      </Link>

      <div className="flex items-center gap-6 font-medium text-gray-600">
        {isLoggedIn ? (
          <>
            <Link href="/dashboard" className="hover:text-blue-600 transition">
              Dashboard
            </Link>
            <button className="bg-gray-100 text-gray-900 px-5 py-2 rounded-lg hover:bg-gray-200 transition">
              Sign Out
            </button>
          </>
        ) : (
          <>
            <Link href="/signin" className="hover:text-blue-600 transition">
              Login
            </Link>
            <Link
              href="/signup"
              className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition shadow-md shadow-blue-200"
            >
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
