'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { loginAction } from '@/lib/actions';
import { ShieldCheck, User, Lock, Loader2 } from 'lucide-react';

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full flex items-center justify-center py-3 px-4 rounded-xl font-semibold bg-brand-maroon hover:bg-brand-maroon-light active:bg-brand-maroon-dark text-white border border-brand-maroon-light transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed group"
    >
      {pending ? (
        <Loader2 className="h-5 w-5 animate-spin mr-2" />
      ) : (
        <ShieldCheck className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform" />
      )}
      Masuk ke Dashboard
    </button>
  );
}

export default function LoginPage() {
  const [state, formAction] = useFormState(loginAction, null);

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-dark px-4 relative overflow-hidden">
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-brand-maroon/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-brand-gold/10 blur-[120px] pointer-events-none" />

      <div className="w-full max-w-md bg-brand-card/80 backdrop-blur-xl border border-brand-border/60 p-8 rounded-3xl shadow-2xl relative z-10">
        <div className="flex flex-col items-center mb-8">
          <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-brand-maroon to-brand-maroon-dark border border-brand-gold/30 flex items-center justify-center mb-4 shadow-lg shadow-brand-maroon/25">
            <ShieldCheck className="h-9 w-9 text-brand-gold" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white mb-2">
            Songket<span className="text-brand-gold">AI</span>
          </h1>
          <p className="text-sm text-neutral-400">Admin Control Panel</p>
        </div>

        <form action={formAction} className="space-y-6">
          {state?.error && (
            <div className="p-4 rounded-xl bg-red-950/40 border border-red-800/50 text-red-400 text-sm text-center font-medium">
              {state.error}
            </div>
          )}

          <div className="space-y-2">
            <label className="text-xs font-semibold text-neutral-300 uppercase tracking-wider block">
              Username
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-neutral-500">
                <User className="h-5 w-5" />
              </span>
              <input
                type="text"
                name="username"
                required
                placeholder="Masukkan username"
                className="w-full pl-11 pr-4 py-3 bg-brand-dark/50 border border-brand-border rounded-xl focus:border-brand-gold focus:outline-none text-white placeholder-neutral-500 transition"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-neutral-300 uppercase tracking-wider block">
              Password
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-neutral-500">
                <Lock className="h-5 w-5" />
              </span>
              <input
                type="password"
                name="password"
                required
                placeholder="••••••••"
                className="w-full pl-11 pr-4 py-3 bg-brand-dark/50 border border-brand-border rounded-xl focus:border-brand-gold focus:outline-none text-white placeholder-neutral-500 transition"
              />
            </div>
          </div>

          <SubmitButton />
        </form>
      </div>
    </div>
  );
}
