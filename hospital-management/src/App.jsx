import { Route, Routes } from "react-router-dom";
import "./App.css";

import Navbar from "./components/nabarcomponent/Navbar";
import Register from "./components/registercomponent/Register";
import Home from "./components/homecomponent/Home";
import Login from "./components/logincomponent/Login";

import Logout from "./components/logoutcomponent/Logout";
import Viewappointment from "./components/vewappointmentcomponent/Viewappontment";
import BookAppointment from "./components/availebaldoctors/BookAppointment";

function App() {
  return (
    <>
      {/* Navbar shows on all pages */}
      <Navbar />

      <Routes>
        {/* Home page */}
        <Route path="/" element={<Home />} />
        <Route path="/appointment" element={<BookAppointment />}></Route>

       
        
        {/* Register page */}
        <Route path="/register" element={<Register />} />

        {/* Login page */}
        <Route path="/login" element={<Login />} />
        <Route path="/logout" element={<Logout />}></Route>

       
        {/* History page */}
        <Route path="/viewappointment" element={<Viewappointment/>}></Route>

        {/* Optional – 404 Page Not Found */}
        <Route
          path="*"
          element={
            <h2 style={{ padding: "2rem", textAlign: "center" }}>
              404 - Page Not Found
            </h2>
          }
        />
      </Routes>
    </>
  );
}

export default App;
