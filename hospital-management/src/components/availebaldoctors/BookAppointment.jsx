import { useState } from "react";
import axios from "axios";
import {__bookAppointmentUrl } from "../../API_URL.jsx"; // Make sure this is: "http://localhost:3001/api/appointments"

function BookAppointment() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    address: "",
    city: "",
    date: "",
    time: "",
    doctor: "",
    gender: ""
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post( __bookAppointmentUrl, formData);
      if (res.data.success) {
        setMessage("Appointment booked successfully!");
        setFormData({
          name: "",
          email: "",
          mobile: "",
          address: "",
          city: "",
          date: "",
          time: "",
          doctor: "",
          gender: ""
        });
      } else {
        setMessage("Failed to book appointment.");
      }
    } catch (err) {
      console.error(err);
      setMessage("Failed to book appointment.");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <h2 style={styles.title}>Book Appointment</h2>
        {message && <p style={styles.message}>{message}</p>}
        <form onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} style={styles.input} required />
          <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} style={styles.input} required />
          <input type="text" name="mobile" placeholder="Mobile" value={formData.mobile} onChange={handleChange} style={styles.input} required />
          <textarea name="address" placeholder="Address" value={formData.address} onChange={handleChange} style={styles.input} rows={3} required />
          <input type="text" name="city" placeholder="City" value={formData.city} onChange={handleChange} style={styles.input} required />
          <input type="date" name="date" value={formData.date} onChange={handleChange} style={styles.input} required />
          <input type="time" name="time" value={formData.time} onChange={handleChange} style={styles.input} required />

          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "5px" }}>Select Doctor:</label>
            <select name="doctor" value={formData.doctor} onChange={handleChange} style={styles.input} required>
              <option value="">-- Select Doctor --</option>
              <option value="Dr. Smith">Dr. Smith - Cardiology</option>
              <option value="Dr. Johnson">Dr. Johnson - Neurology</option>
              <option value="Dr. Lee">Dr. Lee - Orthopedics</option>
              <option value="Dr. Patel">Dr. Patel - Pediatrics</option>
              <option value="Dr. Kumar">Dr. Kumar - General Medicine</option>
            </select>
          </div>

          <div style={{ marginBottom: "15px" }}>
            Gender: &nbsp;
            <label>
              <input type="radio" name="gender" value="male" checked={formData.gender === "male"} onChange={handleChange} /> Male
            </label> &nbsp;
            <label>
              <input type="radio" name="gender" value="female" checked={formData.gender === "female"} onChange={handleChange} /> Female
            </label>
          </div>

          <button type="submit" style={styles.button}>Book Appointment</button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#121212",
    padding: "1rem"
  },
  box: {
    width: "50%",
    maxWidth: "600px",
    backgroundColor: "#1f1f1f",
    padding: "2rem",
    borderRadius: "15px",
    color: "#fff"
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
  },
  message: {
    textAlign: "center",
    color: "lightgreen",
    marginBottom: "15px"
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#2c2c2c",
    color: "#fff"
  },
  button: {
    width: "40%",
    display: "block",
    margin: "0 auto",
    padding: "10px",
    backgroundColor: "#34699A",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontWeight: "bold"
  }
};

export default BookAppointment;
