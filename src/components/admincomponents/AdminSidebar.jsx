import "./admin.css";
import { NavLink } from "react-router-dom";

export default function AdminSidebar() {
  return (
    <aside className="admin-sidebar">
      <h2>EventHub Admin</h2>
      <nav>
        <NavLink to="/admin/dashboard">Dashboard</NavLink><br />
        <NavLink to="/admin/events">Events</NavLink><br />
        <NavLink to="/admin/registrations">Registrations</NavLink><br />
        <NavLink to="/admin/settings">Settings</NavLink>
      </nav>
    </aside>
  );
}
