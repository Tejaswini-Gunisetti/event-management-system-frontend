export default function EventForm({ onSubmit }) {
  return (
    <form className="event-form" onSubmit={onSubmit}>
      <input type="text" placeholder="Event Name" required />
      <input type="date" required />
      <input type="text" placeholder="Location" required />
      <textarea placeholder="Description"></textarea>
      <button type="submit">Save</button>
    </form>
  );
}
