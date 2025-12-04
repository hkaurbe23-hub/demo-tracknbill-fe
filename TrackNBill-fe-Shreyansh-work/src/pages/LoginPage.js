import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/Card';
import { Button } from '../components/Button';
import { GoogleIcon, LoaderIcon } from '../components/Icons';
import Brand from '../components/Brand';

const API_BASE_URL = process.env.REACT_APP_BACKEND_URL||'http://localhost:4000';

export default function LoginPage({ onLoginSuccess, navigate }) {
  const [isLoading, setIsLoading] = useState(false);

  const handleAuthWithGoogle = () => {
    // Full-page redirect to backend OAuth endpoint
    setIsLoading(true);
    window.location.href = `${API_BASE_URL}/auth/google`;
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-indigo-50 via-sky-50 to-cyan-50 dark:from-[#0b1020] dark:via-[#0b1020] dark:to-[#0b1020]">
      {/* Pattern layer */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.04] dark:opacity-20
        [background-image:radial-gradient(#000_0.5px,transparent_0.5px)]
        [background-size:16px_16px]" />
      {/* Accent glows */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-indigo-300/25 blur-3xl dark:bg-indigo-500/10" />
      <div className="pointer-events-none absolute -bottom-28 -right-28 h-[28rem] w-[28rem] rounded-full bg-cyan-300/25 blur-3xl dark:bg-cyan-500/10" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center p-4">
        <div className="mb-8">
          <Brand />
        </div>

        <Card className="w-full max-w-lg border-transparent/0 bg-white/70 shadow-2xl shadow-indigo-200/40 ring-1 ring-black/5 backdrop-blur-[10px]
          dark:bg-white/5 dark:ring-white/10 dark:shadow-none">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-extrabold text-gray-900 dark:text-white">Welcome to TrackNBill</CardTitle>
            <CardDescription className="mt-1 text-base text-gray-600 dark:text-gray-300">
              Sign in to continue to the dashboard.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <div className="space-y-5">
              <Button
                className="group h-12 w-full bg-white px-4 text-gray-900 shadow-md shadow-gray-300/60 ring-1 ring-gray-200
                  hover:shadow-lg hover:shadow-gray-300/80 focus-visible:ring-2 focus-visible:ring-indigo-300 focus-visible:ring-offset-2
                  active:scale-[0.98]
                  dark:bg-white/10 dark:text-white dark:ring-white/10 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.06)]
                  dark:hover:bg-white/15 dark:focus-visible:ring-indigo-400 dark:focus-visible:ring-offset-[#0b1020]"
                onClick={handleAuthWithGoogle}
                disabled={isLoading}
                aria-label="Continue with Google"
              >
                {isLoading ? (
                  <LoaderIcon className="h-5 w-5 text-gray-700 dark:text-white" />
                ) : (
                  <GoogleIcon />
                )}
                <span className="text-[15px]">Continue with Google</span>
              </Button>

              <div className="flex items-center gap-3">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-300 to-transparent dark:via-white/20" />
                <span className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">Secure sign in</span>
                <span className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-300 to-transparent dark:via-white/20" />
              </div>

              <ul className="text-sm text-gray-700 dark:text-gray-300">
                <li>— No passwords to remember</li>
                <li>— Enterprise‑grade security</li>
                <li>— One‑click sign out anytime</li>
              </ul>
            </div>

            <p className="mt-6 text-center text-xs text-gray-500 dark:text-gray-400">
              By continuing, consent to our Terms and Privacy Policy.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
