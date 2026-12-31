export default function ActivityCard({ activity }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-sm font-medium text-violet-700">{activity.tag}</p>
      <h3 className="mt-2 text-lg font-semibold">{activity.title}</h3>
      <p className="mt-2 text-sm text-slate-600">{activity.description}</p>
      <p className="mt-4 text-sm text-slate-500">
        {activity.location} · {activity.time}
      </p>
    </article>
  );
}
