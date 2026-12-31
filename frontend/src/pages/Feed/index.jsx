import ActivityCard from "../../components/ActivityCard.jsx";

const starterActivities = [
  {
    title: "Coffee & a little yap",
    tag: "Coffee",
    description: "Meet a few new people over a relaxed coffee and conversation.",
    location: "The neighborhood cafe",
    time: "This weekend",
  },
  {
    title: "Thrift store treasure hunt",
    tag: "Thrifting",
    description: "Browse the racks together and see who finds the best piece.",
    location: "Downtown",
    time: "Saturday afternoon",
  },
  {
    title: "Easy evening run",
    tag: "Run Club",
    description: "A no-pressure group run with a beginner-friendly pace.",
    location: "City park",
    time: "Sunday morning",
  },
];

export default function Feed() {
  return (
    <section>
      <p className="text-sm font-semibold uppercase tracking-widest text-violet-700">
        Meet through the things you love
      </p>
      <h1 className="mt-3 max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
        Your next good plan starts here.
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-slate-600">
        Find low-pressure local hangouts, meet your kind of people, and make
        something fun happen IRL.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {starterActivities.map((activity) => (
          <ActivityCard key={activity.title} activity={activity} />
        ))}
      </div>
    </section>
  );
}
