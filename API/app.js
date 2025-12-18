import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';

import UserRouter from './routes/user.router.js';
import AppointmentRouter from './routes/appointment.router.js';

const app = express();

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors());

// Routes
app.use("/user", UserRouter);
app.use("/appointment", AppointmentRouter); // prefix /appointment

// Start server
app.listen(3001, () => {
  console.log("Server running at http://localhost:3001");
});
