import AdminSidebar from "../../components/admincomponents/AdminSidebar";
import EventForm from "../../components/admincomponents/EventForm";

export default function EditEvent() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Event Updated (Frontend only)");
  };

  return (
    <div className="admin-container">
      <AdminSidebar />
      <main className="admin-main">
        <h1>Edit Event</h1>
        <EventForm onSubmit={handleSubmit} />
      </main>
    </div>
  );
}
