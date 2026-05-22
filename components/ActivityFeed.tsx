const activities = [
  { title: "Call with Sofia", description: "Discussed contract terms and next steps.", time: "12m ago" },
  { title: "Proposal sent", description: "Proposal shared with Ethan for review.", time: "40m ago" },
  { title: "New lead added", description: "Maya Green joined the pipeline.", time: "1h ago" },
  { title: "Demo scheduled", description: "Aria Kim demo booked for Friday.", time: "2h ago" }
];

export default function ActivityFeed() {
  return (
    <div className="feed-list">
      {activities.map((item) => (
        <article key={item.title} className="feed-card">
          <div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
          <span className="feed-time">{item.time}</span>
        </article>
      ))}
    </div>
  );
}
