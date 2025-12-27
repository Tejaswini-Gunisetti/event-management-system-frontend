import AdminSidebar from "../../components/admincomponents/AdminSidebar";
import EventForm from "../../components/admincomponents/EventForm";

export default function CreateEvent() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Event Created (Frontend only)");
  };

  return (
    <div className="admin-container">
      <AdminSidebar />
      <main className="admin-main">
        <h1>Create Event</h1>
        <EventForm onSubmit={handleSubmit} />
      </main>
    </div>
  );
}
