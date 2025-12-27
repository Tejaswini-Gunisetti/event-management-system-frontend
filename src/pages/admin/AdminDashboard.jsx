import AdminSidebar from "../../components/admincomponents/AdminSidebar";

export default function AdminDashboard() {
  // SAME LOGIC AS YOUR EVENTS PAGE (STATIC FOR NOW)
  const totalEvents = 3;
  const featuredEvents = 3;

  const totalSlots = 120 + 200 + 80;      // 400
  const filledSlots = 78 + 195 + 60;      // 333
  const availableSlots = totalSlots - filledSlots;

  return (
    <div className="admin-container">
      <AdminSidebar />

      <main className="admin-main">
        <h1>Admin Dashboard</h1>
        <p className="dashboard-subtitle">
          Overview of events and registrations
        </p>

        <div className="stats">
          <div className="card">
            <h3>Total Events</h3>
            <p>{totalEvents}</p>
          </div>

          <div className="card">
            <h3>Featured Events</h3>
            <p>{featuredEvents}</p>
          </div>

          <div className="card">
            <h3>Total Slots</h3>
            <p>{totalSlots}</p>
          </div>

          <div className="card">
            <h3>Filled Slots</h3>
            <p>{filledSlots}</p>
          </div>

          <div className="card">
            <h3>Available Slots</h3>
            <p>{availableSlots}</p>
          </div>
        </div>
      </main>
    </div>
  );
}
