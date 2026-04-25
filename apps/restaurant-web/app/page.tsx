const orders = [
  { id: 'ORD-1042', customer: 'Aarav Mehta', status: 'Preparing', total: '₹842' },
  { id: 'ORD-1043', customer: 'Nisha Rao', status: 'Ready', total: '₹416' },
  { id: 'ORD-1044', customer: 'Kabir Shah', status: 'Accepted', total: '₹1,120' },
];

export default function RestaurantDashboard() {
  return (
    <main className="shell">
      <aside className="sidebar">
        <strong>Restaurant</strong>
        <nav>
          <a href="#">Orders</a>
          <a href="#">Menu</a>
          <a href="#">Payouts</a>
          <a href="#">Settings</a>
        </nav>
      </aside>
      <section className="content">
        <header className="topbar">
          <div>
            <p className="eyebrow">Today</p>
            <h1>Kitchen operations</h1>
          </div>
          <button>Accepting orders</button>
        </header>

        <section className="metrics" aria-label="Restaurant metrics">
          <article>
            <span>Live orders</span>
            <strong>18</strong>
          </article>
          <article>
            <span>Avg prep time</span>
            <strong>22m</strong>
          </article>
          <article>
            <span>Revenue</span>
            <strong>₹48.2k</strong>
          </article>
        </section>

        <section className="panel">
          <div className="panelHeader">
            <h2>Active orders</h2>
            <span>Auto-refresh ready</span>
          </div>
          <div className="table">
            {orders.map((order) => (
              <div className="row" key={order.id}>
                <strong>{order.id}</strong>
                <span>{order.customer}</span>
                <span>{order.status}</span>
                <span>{order.total}</span>
              </div>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
