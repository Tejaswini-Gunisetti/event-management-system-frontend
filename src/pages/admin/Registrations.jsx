import AdminSidebar from "../../components/admincomponents/AdminSidebar";
import RegistrationTable from "../../components/admincomponents/RegistrationTable";

export default function Registrations() {
  return (
    <div className="admin-container">
      <AdminSidebar />
      <main className="admin-main">
        <h1>Registrations</h1>
        <RegistrationTable />
      </main>
    </div>
  );
}
