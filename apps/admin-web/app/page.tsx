const queues = [
  { name: 'Restaurant approvals', value: 12 },
  { name: 'Refund reviews', value: 7 },
  { name: 'Delivery escalations', value: 4 },
];

export default function AdminDashboard() {
  return (
    <main className="workspace">
      <header className="header">
        <div>
          <p>Admin</p>
          <h1>Platform control</h1>
        </div>
        <button>Review queue</button>
      </header>

      <section className="summary" aria-label="Platform metrics">
        <article>
          <span>Orders today</span>
          <strong>8,492</strong>
        </article>
        <article>
          <span>Active restaurants</span>
          <strong>1,284</strong>
        </article>
        <article>
          <span>Online partners</span>
          <strong>642</strong>
        </article>
        <article>
          <span>Incidents</span>
          <strong>3</strong>
        </article>
      </section>

      <section className="columns">
        <div className="panel">
          <h2>Operations queue</h2>
          {queues.map((queue) => (
            <div className="queue" key={queue.name}>
              <span>{queue.name}</span>
              <strong>{queue.value}</strong>
            </div>
          ))}
        </div>
        <div className="panel">
          <h2>Launch checklist</h2>
          <ul>
            <li>Connect payment provider</li>
            <li>Configure restaurant onboarding</li>
            <li>Set delivery zones</li>
            <li>Enable support workflows</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
