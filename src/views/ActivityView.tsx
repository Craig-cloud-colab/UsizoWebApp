const activity = [
  'Claim #2041 moved to review',
  'Policy profile updated successfully',
  'Support ticket #88 resolved',
]

export default function ActivityView() {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-semibold">Recent Activity</h2>
      <ul className="space-y-2">
        {activity.map((item) => (
          <li key={item} className="rounded-xl border border-slate-700 bg-slate-800 p-3 text-sm">
            {item}
          </li>
        ))}
      </ul>
    </section>
  )
}
