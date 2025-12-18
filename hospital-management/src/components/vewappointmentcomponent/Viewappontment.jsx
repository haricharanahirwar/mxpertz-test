import { useEffect, useState } from "react";
import axios from "axios";

function Viewappointment() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    getAppointments();
  }, []);

  const getAppointments = async () => {
    try {
      const res = await axios.get("http://localhost:3001/appointment/appointmentget");
      if (res.data.success) {
        setAppointments(res.data.appointments);
      }
    } catch (error) {
      console.error("Error fetching appointments:", error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ textAlign: "center" }}>All Appointments</h2>

      {appointments.length === 0 ? (
        <p style={{ textAlign: "center" }}>No appointments found</p>
      ) : (
        appointments.map((app) => (
          <div
            key={app._id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              borderRadius: "8px",
              margin: "15px auto",
              maxWidth: "600px",
              backgroundColor: "#f9f9f9",
            }}
          >
            <p><b>Name:</b> {app.name}</p>
            <p><b>Email:</b> {app.email}</p>
            <p><b>Mobile:</b> {app.mobile}</p>
            <p><b>Address:</b> {app.address}</p>
            <p><b>City:</b> {app.city}</p>
            <p><b>Doctor:</b> {app.doctor}</p>
            <p><b>Date:</b> {app.date}</p>
            <p><b>Time:</b> {app.time}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default Viewappointment;
