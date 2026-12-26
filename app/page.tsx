'use client';

import { useState } from 'react';

const metrics = [
  { label: 'Monthly Recurring Revenue', value: '$48,290', change: '+12.4%' },
  { label: 'Active Workspaces', value: '1,284', change: '+8.1%' },
  { label: 'Visual Checks / Day', value: '19,420', change: '+24.0%' },
];

export default function HomePage() {
  const [workspaceName, setWorkspaceName] = useState('Acme Web');
  const [branch, setBranch] = useState('main');
  const [saved, setSaved] = useState(false);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Overview Dashboard</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Next.js App Router visual regression coverage powered by Get Snappy.
          </p>
        </div>
        <div
          data-testid="live-clock"
          suppressHydrationWarning
          className="rounded-md border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
        >
          Synced: {new Date().toISOString()}
        </div>
      </div>

      <section className="grid gap-4 sm:grid-cols-3">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
          >
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {metric.label}
            </p>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="text-2xl font-semibold">{metric.value}</span>
              <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                {metric.change}
              </span>
            </div>
          </div>
        ))}
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-lg font-semibold">Project Settings</h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Live input values are serialized before Get Snappy renders the snapshot.
        </p>

        <form
          className="mt-4 grid gap-4 sm:grid-cols-2"
          onSubmit={(event) => {
            event.preventDefault();
            setSaved(true);
          }}
        >
          <label className="block text-sm font-medium">
            Workspace name
            <input
              type="text"
              value={workspaceName}
              onChange={(event) => {
                setWorkspaceName(event.target.value);
                setSaved(false);
              }}
              className="mt-1 block w-full appearance-none border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            />
          </label>

          <label className="block text-sm font-medium">
            Auto-approve branch
            <input
              type="text"
              value={branch}
              onChange={(event) => {
                setBranch(event.target.value);
                setSaved(false);
              }}
              className="mt-1 block w-full appearance-none border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            />
          </label>

          <div className="flex items-center gap-4 sm:col-span-2">
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500"
            >
              Save settings
            </button>
            {saved && (
              <span role="status" className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
                Settings saved for {workspaceName} ({branch})
              </span>
            )}
          </div>
        </form>
      </section>
    </div>
  );
}
