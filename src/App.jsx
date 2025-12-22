import Navbar from "./components/Navbar";
import { Routes, Route } from "react-router-dom";
import Events from './pages/Events.jsx'
import Home from "./pages/Home";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Footer from "./components/Footer.jsx";
import About from "./pages/About.jsx";
import SignIn from "./pages/Signin.jsx";
import SignUp from "./pages/SignUp.jsx";
import EventDetails from "./pages/EventDetails.jsx";
import EventRegister from "./pages/EventRegister.jsx";

function App() {
  return (
    <>
      <Navbar />

      {/* padding-top to avoid navbar overlap */}
      <div className="pt-16">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/events" element={<Events />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/events/:id" element={<EventDetails />} />
          <Route path="/events/:id/register" element={<EventRegister />} />
        </Routes>
      </div>
      
      <Footer/>
    </>
  );
}

export default App;
