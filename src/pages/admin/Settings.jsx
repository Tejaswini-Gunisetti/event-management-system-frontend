import AdminSidebar from "../../components/admincomponents/AdminSidebar";

export default function Settings() {
  return (
    <div className="admin-container">
      <AdminSidebar />

      <main className="admin-main">
        <h1>Settings</h1>

        <div className="settings-card">
          <h3>Admin Profile</h3>

          <label>
            Admin Email
            <input type="email" placeholder="admin@eventhub.com" />
          </label>

          <label>
            Change Password
            <input type="password" placeholder="New password" />
          </label>

          <button>Save Changes</button>
        </div>
      </main>
    </div>
  );
}
