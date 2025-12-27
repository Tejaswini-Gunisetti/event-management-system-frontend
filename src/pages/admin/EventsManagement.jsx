import AdminSidebar from "../../components/admincomponents/AdminSidebar";
import EventTable from "../../components/admincomponents/EventTable";

export default function EventsManagement() {
  return (
    <div className="admin-container">
      <AdminSidebar />
      <main className="admin-main">
        <h1>Manage Events</h1>
        <EventTable />
      </main>
    </div>
  );
}
