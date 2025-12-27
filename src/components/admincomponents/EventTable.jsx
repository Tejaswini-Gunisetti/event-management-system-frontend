export default function EventTable() {
  return (
    <table className="admin-table">
      <thead>
        <tr>
          <th>Event</th>
          <th>Date</th>
          <th>Location</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Music Fest</td>
          <td>25 Aug 2025</td>
          <td>Hyderabad</td>
          <td>
            <button>Edit</button>
            <button className="danger">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>
  );
}
