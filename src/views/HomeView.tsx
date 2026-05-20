export default function HomeView() {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-semibold">Welcome</h2>
      <p className="text-sm text-slate-300">
        This screen is your app-style home feed. Replace cards below with your real data.
      </p>
      <div className="space-y-3">
        <article className="rounded-2xl border border-slate-700 bg-slate-800 p-4">
          <p className="text-xs uppercase tracking-wide text-teal-300">Today</p>
          <p className="mt-1 text-base font-medium">3 new claims updates</p>
        </article>
        <article className="rounded-2xl border border-slate-700 bg-slate-800 p-4">
          <p className="text-xs uppercase tracking-wide text-teal-300">Reminder</p>
          <p className="mt-1 text-base font-medium">Submit required documents by Friday</p>
        </article>
      </div>
    </section>
  )
}
