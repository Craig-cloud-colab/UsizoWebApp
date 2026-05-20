export default function ProfileView() {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-semibold">Profile</h2>
      <div className="rounded-2xl border border-slate-700 bg-slate-800 p-4">
        <p className="text-xs uppercase tracking-wide text-teal-300">Account</p>
        <p className="mt-2 text-sm text-slate-200">Name: Demo User</p>
        <p className="text-sm text-slate-200">Plan: Standard</p>
      </div>
      <button className="w-full rounded-xl bg-teal-600 px-4 py-3 text-sm font-semibold text-white hover:bg-teal-500">
        Manage Settings
      </button>
    </section>
  )
}
