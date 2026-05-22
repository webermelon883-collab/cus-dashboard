const leads = [
  { name: "Sofia Patel", company: "Orbit Labs", value: "$18,400", status: "Contacted" },
  { name: "Ethan Ross", company: "Nova Metrics", value: "$12,800", status: "Proposal" },
  { name: "Maya Green", company: "Horizon Retail", value: "$24,300", status: "Qualified" },
  { name: "Aria Kim", company: "Summit AI", value: "$9,700", status: "Demo" }
];

export default function LeadsTable() {
  return (
    <div className="table-scroll">
      <table className="data-table">
        <thead>
          <tr>
            <th>Lead</th>
            <th>Company</th>
            <th>Value</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <tr key={lead.name}>
              <td>{lead.name}</td>
              <td>{lead.company}</td>
              <td>{lead.value}</td>
              <td>{lead.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
