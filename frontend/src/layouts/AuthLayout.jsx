import { Outlet } from 'react-router-dom'

export function AuthLayout() {
  return (
    <div className="relative min-h-svh overflow-hidden bg-slate-50 font-sans dark:bg-slate-950">
      <div
        className="pointer-events-none absolute inset-0 opacity-60 dark:opacity-40"
        aria-hidden
      >
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-brand-500/30 blur-3xl dark:bg-brand-500/20" />
        <div className="absolute bottom-0 right-0 h-[28rem] w-[28rem] rounded-full bg-indigo-500/25 blur-3xl dark:bg-indigo-500/15" />
      </div>
      <div className="relative flex min-h-svh items-center justify-center px-4 py-10 sm:px-6">
        <div className="w-full max-w-md">
          <div className="mb-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600 text-lg font-bold text-white shadow-lg shadow-brand-500/25">
              TM
            </div>
            <h1 className="mt-4 text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Task Management
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Organize work, track progress, ship faster.
            </p>
          </div>
          <Outlet />
        </div>
      </div>
    </div>
  )
}
