import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DemoProjects from "./component/DemoProjects";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import Provider from "./component/UseContext";
import AboutUs from "./component/Aboutus";
import AdminDashboard from "./pages/Admin_Dashboard"
import PrivacyPolicy from "./component/Policy";

function App() {
  return (
    <Provider>
      <Router>
        <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/demoprojects" element={<DemoProjects />} />
        <Route path="/aboutus" element={<AboutUs/>}/>
        <Route path="/admin147570" element={<AdminDashboard/>}/>
        <Route path="/policy" element={<PrivacyPolicy/>}/>
      </Routes>
    </Router>
  </Provider>
  );
}

export default App;
