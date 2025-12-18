// controller/appointment.controller.js
import AppointmentModel from "../models/appointment.model.js";

// Controller to book an appointment
export const bookAppointment = async (req, res) => {
  try {
    const { name, email, mobile, address, city, date, time, doctor, gender } = req.body;

    // Validate all required fields
    if (!name || !email || !mobile || !address || !city || !date || !time || !doctor || !gender) {
      return res.status(400).json({ success: false, message: "All fields are required!" });
    }

    // Create new appointment
    const newAppointment = new AppointmentModel({
      name,
      email,
      mobile,
      address,
      city,
      date,
      time,
      doctor,
      gender,
    });

    await newAppointment.save();

    res.status(200).json({ success: true, message: "Appointment booked successfully!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Failed to book appointment." });
  }
};

// Controller to get all appointments
export const getAppointments = async (req, res) => {
  try {
    const appointments = await AppointmentModel.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, appointments });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Failed to fetch appointments." });
  }
};
