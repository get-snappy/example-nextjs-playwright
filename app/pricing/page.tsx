const tiers = [
  {
    name: 'Starter',
    price: '$29',
    description: 'For small teams adding visual regression to their first app.',
    features: ['5,000 snapshots / month', 'Unlimited seats', 'GitHub PR checks'],
  },
  {
    name: 'Growth',
    price: '$99',
    description: 'For product teams shipping across desktop, mobile, and dark mode.',
    features: ['25,000 snapshots / month', 'Unlimited seats', 'Parallel CI shards'],
    featured: true,
  },
];

export default function PricingPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Simple, Predictable Pricing</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Every plan includes unlimited seats and flat snapshot pricing.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {tiers.map((tier) => (
          <div
            key={tier.name}
            className={[
              'rounded-xl border p-6',
              tier.featured
                ? 'border-indigo-500 bg-indigo-50/40 dark:bg-indigo-950/30'
                : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900',
            ].join(' ')}
          >
            <div className="flex items-baseline justify-between">
              <h2 className="text-lg font-semibold">{tier.name}</h2>
              <span className="text-2xl font-bold">
                {tier.price}
                <span className="text-sm font-normal text-slate-500">/mo</span>
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{tier.description}</p>
            <ul className="mt-4 space-y-2 text-sm">
              {tier.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2">
                  <span className="inline-block size-1.5 rounded-full bg-indigo-500" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
