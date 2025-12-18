import express from "express";
import { bookAppointment, getAppointments } from "../controller/appointment.controller.js";

const router = express.Router();

// Define routes
router.post("/appointmentform", bookAppointment); // POST to book
router.get("/appointmentget", getAppointments);   // GET to fetch

export default router;
