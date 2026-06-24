"use client";

import { useState } from "react";
import { useSession, signIn, signOut } from "next-auth/react";
import ListingForm from "./components/ListingForm";
import OutputCards from "./components/OutputCards";

export default function Home() {
  const { data: session, status } = useSession();
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showSignInBanner, setShowSignInBanner] = useState(false);

  const isSignedIn = !!session;

  const handleResult = (data) => {
    setResult(data);
    if (data?.output) {
      setTimeout(() => {
        document.getElementById("output-section")?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-orange-500 to-amber-400 flex items-center justify-center shadow">
              <span className="text-white text-sm font-black">L</span>
            </div>
            <span className="font-black text-xl tracking-tight text-gray-900">
              ListCraft<span className="text-orange-500">.</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            {status === "loading" ? (
              <div className="h-8 w-24 bg-gray-100 rounded-lg animate-pulse" />
            ) : isSignedIn ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  {session.user.image && (
                    <img
                      src={session.user.image}
                      alt={session.user.name}
                      className="w-8 h-8 rounded-full border-2 border-orange-200"
                    />
                  )}
                  <div className="hidden sm:block">
                    <p className="text-xs font-semibold text-gray-900 leading-none">{session.user.name}</p>
                    <span className={`text-xs font-bold ${session.user.plan === "pro" ? "text-orange-500" : "text-gray-400"}`}>
                      {session.user.plan === "pro" ? "⚡ Pro" : "Free"}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => signOut()}
                  className="text-xs text-gray-500 hover:text-gray-700 px-3 py-1.5 rounded-lg hover:bg-gray-100 transition"
                >
                  Sign out
                </button>
              </div>
            ) : (
              <button
                onClick={() => signIn("google")}
                className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 shadow-sm transition"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                Sign in with Google
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-3xl mx-auto px-4 pt-16 pb-10 text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-orange-100 border border-orange-200 px-4 py-1.5 text-xs font-bold text-orange-700 mb-5">
          <span>✨</span> AI-Powered Amazon Listing Generator
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-gray-900 leading-tight mb-4">
          Turn Product Details Into{" "}
          <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
            Page-1 Listings
          </span>
        </h1>
        <p className="text-lg text-gray-500 max-w-xl mx-auto">
          Enter your product info and get an SEO-optimized title, 5 bullet points, description, and backend keywords in seconds.
        </p>

        {!isSignedIn && (
          <div className="mt-6 inline-flex items-center gap-2 text-sm text-gray-500">
            <span className="font-semibold text-gray-700">Free tier:</span>
            5 listings/month &nbsp;•&nbsp; No credit card required
          </div>
        )}
      </section>

      {/* Sign-in Banner */}
      {showSignInBanner && (
        <div className="max-w-3xl mx-auto px-4 mb-4">
          <div className="flex items-center justify-between bg-orange-50 border border-orange-200 rounded-2xl px-5 py-4">
            <div className="flex items-center gap-3">
              <span className="text-2xl">👋</span>
              <div>
                <p className="font-bold text-gray-900 text-sm">Sign in to generate your listing</p>
                <p className="text-gray-500 text-xs">Free tier — 5 listings/month, no card needed</p>
              </div>
            </div>
            <button
              onClick={() => signIn("google")}
              className="flex-shrink-0 flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 shadow-sm transition"
            >
              Sign in
            </button>
          </div>
        </div>
      )}

      {/* Main content */}
      <main className="max-w-3xl mx-auto px-4 pb-20 space-y-6">
        {/* Form Card */}
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-100 to-amber-100 flex items-center justify-center text-lg">
              📦
            </div>
            <div>
              <h2 className="font-bold text-gray-900">Product Details</h2>
              <p className="text-xs text-gray-400">Fill in the fields to generate your listing</p>
            </div>
          </div>

          <ListingForm
            onResult={handleResult}
            isLoading={isLoading}
            setIsLoading={setIsLoading}
            isSignedIn={isSignedIn}
            onSignInRequired={() => setShowSignInBanner(true)}
          />
        </div>

        {/* Error / Upgrade Banner */}
        {result?.error && (
          <div className={`rounded-2xl p-5 border ${result.upgradeRequired ? "bg-amber-50 border-amber-200" : "bg-red-50 border-red-200"}`}>
            <div className="flex items-start gap-3">
              <span className="text-xl">{result.upgradeRequired ? "🚀" : "⚠️"}</span>
              <div>
                <p className={`font-bold text-sm ${result.upgradeRequired ? "text-amber-800" : "text-red-800"}`}>
                  {result.upgradeRequired ? "Upgrade to Pro" : "Something went wrong"}
                </p>
                <p className={`text-sm mt-0.5 ${result.upgradeRequired ? "text-amber-700" : "text-red-700"}`}>
                  {result.error}
                </p>
                {result.upgradeRequired && (
                  <a
                    href="#upgrade"
                    className="mt-3 inline-block rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-4 py-2 text-white text-sm font-bold hover:from-orange-600 hover:to-amber-600 transition"
                  >
                    Upgrade to Pro →
                  </a>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Output Section */}
        {result?.output && (
          <div id="output-section" className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-gray-200" />
              <span className="flex items-center gap-1.5 text-sm font-bold text-gray-500">
                <span className="text-green-500">✓</span> Listing Generated
              </span>
              <div className="h-px flex-1 bg-gray-200" />
            </div>
            <OutputCards output={result.output} />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-8 text-center">
        <p className="text-sm text-gray-400">
          Made with ❤️ by ListCraft &nbsp;•&nbsp; AI-powered Amazon listing generator
        </p>
      </footer>
    </div>
  );
}
