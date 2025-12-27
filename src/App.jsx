import Navbar from "./components/Navbar";
import Footer from "./components/Footer.jsx";
import { Routes, Route, useLocation } from "react-router-dom";

import Events from "./pages/Events.jsx";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import About from "./pages/About.jsx";
import SignIn from "./pages/Signin.jsx";
import SignUp from "./pages/SignUp.jsx";
import EventDetails from "./pages/EventDetails.jsx";
import EventRegister from "./pages/EventRegister.jsx";

/* ✅ ADMIN PAGES */
import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import EventsManagement from "./pages/admin/EventsManagement.jsx";
import CreateEvent from "./pages/admin/CreateEvent.jsx";
import EditEvent from "./pages/admin/EditEvent.jsx";
import Registrations from "./pages/admin/Registrations.jsx";
import Settings from "./pages/admin/Settings.jsx";

function App() {
  const location = useLocation();

  // ✅ Hide Navbar & Footer on admin routes
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <>
      {!isAdminRoute && <Navbar />}

      {/* padding-top to avoid navbar overlap */}
      <div className={!isAdminRoute ? "pt-16" : ""}>
        <Routes>
          {/* USER ROUTES */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/events" element={<Events />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/events/:id" element={<EventDetails />} />
          <Route path="/events/:id/register" element={<EventRegister />} />

          {/* ✅ ADMIN ROUTES */}
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/events" element={<EventsManagement />} />
          <Route path="/admin/create-event" element={<CreateEvent />} />
          <Route path="/admin/edit-event/:id" element={<EditEvent />} />
          <Route path="/admin/registrations" element={<Registrations />} />
          <Route path="/admin/settings" element={<Settings />} />
        </Routes>
      </div>

      {!isAdminRoute && <Footer />}
    </>
  );
}

export default App;
